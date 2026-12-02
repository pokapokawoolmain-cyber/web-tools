"use client";
// ============================================================
// 購入前診断のUI（§3 / CEO Product Direction）
//
// 判定は lib/pro/diagnosis.ts の deterministic ルール。
// この画面は入力を集めるだけで、判定ロジックを持たない。
//
// UXの狙い:
//   「審査されている」ではなく
//   「自分の業務がこの商品に合うか、自分で確認している」と感じられること。
//   C判定でも拒絶された印象を与えない。
//
// 所要時間を実測する（Chief Override ④）。
// 「30秒」等の表記は、この実測値が出るまで使わない。
// ============================================================
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import {
  QUESTIONS,
  describeSuggestedOptions,
  diagnose,
  isComplete,
  type DiagnosisAnswers,
} from "@/lib/pro/diagnosis";
import { PRO_BASE_PATH, STANDARD_PRICE_JPY } from "@/lib/pro/product";
import { trackProDiagnosisComplete, trackProDiagnosisStart } from "@/lib/analytics/track";
import type { SalesGate } from "@/lib/pro/capacity";
import {
  Container,
  Panel,
  PRIMARY_BUTTON,
  QUIET_BUTTON,
  SECONDARY_BUTTON,
  SURFACE,
  TEXT,
} from "./ui";

/** 診断の回答を購入手続きへ引き継ぐためのキー。 */
export const ANSWERS_STORAGE_KEY = "pro:csv_monthly:diagnosis_answers";

export function DiagnosisView({ gate }: { gate: SalesGate }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<DiagnosisAnswers>({});
  const [showResult, setShowResult] = useState(false);

  // 実測用。マウント時刻ではなく「1問目を見た時刻」を起点にする。
  const startedAt = useRef<number>(0);
  const startFired = useRef(false);
  const completeFired = useRef(false);

  useEffect(() => {
    if (startFired.current) return;
    startFired.current = true;
    startedAt.current = performance.now();
    trackProDiagnosisStart();
  }, []);

  const question = QUESTIONS[index];
  const complete = isComplete(answers);
  const result = useMemo(() => (complete ? diagnose(answers) : null), [answers, complete]);

  useEffect(() => {
    if (!showResult || !result || completeFired.current) return;
    completeFired.current = true;
    trackProDiagnosisComplete({
      status: result.status,
      elapsedMs: Math.round(performance.now() - startedAt.current),
      purchaseEnabled: gate.purchaseEnabled,
    });
  }, [showResult, result, gate.purchaseEnabled]);

  const select = (value: string) => {
    if (question.multi) {
      const current = Array.isArray(answers[question.id]) ? (answers[question.id] as string[]) : [];
      const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
      setAnswers({ ...answers, [question.id]: next });
      return;
    }

    const next = { ...answers, [question.id]: value };
    setAnswers(next);
    // 単一選択は選んだ時点で次へ進む（操作回数を減らす）。
    if (index < QUESTIONS.length - 1) {
      setIndex(index + 1);
    } else if (isComplete(next)) {
      setShowResult(true);
    }
  };

  const selectedValues = Array.isArray(answers[question?.id])
    ? (answers[question.id] as string[])
    : answers[question?.id]
      ? [answers[question.id] as string]
      : [];

  if (showResult && result) {
    return <ResultView result={result} answers={answers} gate={gate} onBack={() => setShowResult(false)} />;
  }

  return (
    <div className="bg-white">
      <Container className="py-10 sm:py-14">
        {/* 進捗 */}
        <div className="mb-9">
          <div className="mb-2.5 flex items-center justify-between">
            <p className={`text-[13px] ${TEXT.muted}`}>
              <span className="tabular-nums font-medium">{index + 1}</span>
              <span className={TEXT.meta}> / {QUESTIONS.length} 問</span>
            </p>
            <Link
              href={PRO_BASE_PATH}
              className={`text-[13px] ${TEXT.muted} hover:text-slate-900 hover:underline`}
            >
              商品ページへ戻る
            </Link>
          </div>
          <div
            className="h-1 w-full overflow-hidden rounded-full bg-slate-200"
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={QUESTIONS.length}
            aria-valuenow={index + 1}
            aria-label="診断の進捗"
          >
            <div
              className="h-full bg-blue-700 transition-all duration-300"
              style={{ width: `${((index + 1) / QUESTIONS.length) * 100}%` }}
            />
          </div>
        </div>

        <h1
          className={`text-[21px] sm:text-[24px] font-semibold leading-[1.55] tracking-tight ${TEXT.heading} mb-7`}
        >
          {question.question}
        </h1>

        {question.multi && (
          <p className={`-mt-4 mb-6 text-[13.5px] ${TEXT.muted}`}>
            あてはまるものをすべてお選びください。
          </p>
        )}

        <div className="space-y-2.5">
          {question.choices.map((choice) => {
            const active = selectedValues.includes(choice.value);
            return (
              <button
                key={choice.value}
                type="button"
                onClick={() => select(choice.value)}
                aria-pressed={active}
                className={`w-full rounded-lg border px-4 py-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 ${
                  active
                    ? "border-blue-700 bg-blue-50"
                    : `${SURFACE.border} bg-white hover:border-slate-400 hover:bg-slate-50`
                }`}
              >
                <span className="flex items-start gap-3.5">
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded border-2 ${
                      active ? "border-blue-700 bg-blue-700" : "border-slate-300 bg-white"
                    }`}
                  >
                    {active && <Check className="h-3 w-3 text-white" strokeWidth={3} />}
                  </span>
                  <span>
                    <span className={`block text-[15px] leading-[1.6] ${TEXT.heading}`}>
                      {choice.label}
                    </span>
                    {choice.hint && (
                      <span className={`mt-1 block text-[13px] leading-[1.7] ${TEXT.muted}`}>
                        {choice.hint}
                      </span>
                    )}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className={`mt-9 flex items-center justify-between gap-4 border-t ${SURFACE.border} pt-6`}>
          <button
            type="button"
            onClick={() => setIndex(Math.max(0, index - 1))}
            disabled={index === 0}
            className={QUIET_BUTTON}
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            前の質問
          </button>

          {/* 複数選択の設問は「次へ」で明示的に進める。 */}
          {question.multi && (
            <button
              type="button"
              onClick={() => {
                if (index < QUESTIONS.length - 1) setIndex(index + 1);
                else if (complete) setShowResult(true);
              }}
              disabled={selectedValues.length === 0}
              className={SECONDARY_BUTTON}
            >
              次の質問へ
            </button>
          )}

          {/* 最終問で回答済みなら結果へ。 */}
          {!question.multi && index === QUESTIONS.length - 1 && complete && (
            <button type="button" onClick={() => setShowResult(true)} className={SECONDARY_BUTTON}>
              結果を見る
            </button>
          )}
        </div>
      </Container>
    </div>
  );
}

function ResultView({
  result,
  answers,
  gate,
  onBack,
}: {
  result: NonNullable<ReturnType<typeof diagnose>>;
  answers: DiagnosisAnswers;
  gate: SalesGate;
  onBack: () => void;
}) {
  // 購入手続きへ回答を引き継ぐ。
  // サーバー側でも同じ回答から判定し直すため、ここは受け渡しにすぎない。
  useEffect(() => {
    if (result.status !== "A") return;
    try {
      sessionStorage.setItem(ANSWERS_STORAGE_KEY, JSON.stringify(answers));
    } catch {
      // プライベートブラウズ等で保存できなくても診断結果の表示は妨げない。
    }
  }, [result.status, answers]);

  const optionNotes = describeSuggestedOptions(result.suggestedOptionIds);

  // 判定ごとの見出し。色で煽らず、事実を短く伝える。
  const label = {
    A: "対応できます",
    B: "一部、追加の確認が必要です",
    C: "この商品では対応できません",
  }[result.status];

  return (
    <div className="bg-white">
      <Container className="py-10 sm:py-14">
        <p className={`text-[13px] ${TEXT.muted} mb-3`}>診断の結果</p>

        <h1
          className={`text-[24px] sm:text-[27px] font-semibold leading-[1.45] tracking-tight ${TEXT.heading} mb-4`}
        >
          {label}
        </h1>

        <p className={`text-[15.5px] leading-[1.9] ${TEXT.body} mb-8`}>{result.headline}</p>

        {/* A判定: 金額を曖昧にしない */}
        {result.status === "A" && result.priceJpy !== null && (
          <div className={`rounded-xl border ${SURFACE.border} p-5 mb-8`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <span className={`text-[14.5px] ${TEXT.muted}`}>お見積り金額</span>
              <span>
                <span className={`text-[26px] font-semibold tabular-nums ${TEXT.heading}`}>
                  {result.priceJpy.toLocaleString("ja-JP")}
                </span>
                <span className={`text-[15px] font-medium ${TEXT.heading} ml-1`}>円</span>
                <span className={`text-[13px] ${TEXT.muted} ml-2`}>税込</span>
              </span>
            </div>
            <p className={`mt-2.5 border-t ${SURFACE.border} pt-3 text-[13.5px] ${TEXT.muted}`}>
              この金額以外に、月額費用や追加費用はかかりません。
            </p>
          </div>
        )}

        {/* 判定の理由 */}
        {result.reasons.length > 0 && (
          <section className="mb-8">
            <h2 className={`text-[14.5px] font-semibold ${TEXT.heading} mb-3`}>
              {result.status === "A" ? "ご確認いただきたい点" : "そのように判定した理由"}
            </h2>
            <ul className={`divide-y divide-slate-200 border-y ${SURFACE.border}`}>
              {result.reasons.map((r) => (
                <li
                  key={r.questionId + r.message}
                  className={`py-3.5 text-[14px] leading-[1.85] ${TEXT.body}`}
                >
                  {r.message}
                </li>
              ))}
            </ul>
          </section>
        )}

        {optionNotes.length > 0 && (
          <Panel tone="subtle" className="mb-8">
            <h2 className={`text-[14px] font-semibold ${TEXT.heading} mb-2.5`}>
              追加のご対応について
            </h2>
            <ul className="space-y-2">
              {optionNotes.map((n) => (
                <li key={n} className={`text-[13.5px] leading-[1.8] ${TEXT.muted}`}>
                  {n}
                </li>
              ))}
            </ul>
          </Panel>
        )}

        {/* 次のアクション */}
        {result.status === "A" ? (
          gate.purchaseEnabled ? (
            <div>
              <Link href={`${PRO_BASE_PATH}/checkout`} className={`${PRIMARY_BUTTON} w-full sm:w-auto`}>
                {STANDARD_PRICE_JPY.toLocaleString("ja-JP")}円でお申し込みへ進む
              </Link>
              <p className={`mt-3 text-[13px] ${TEXT.muted}`}>
                次の画面で内容と金額をもう一度ご確認いただけます。この時点ではまだ確定しません。
              </p>
            </div>
          ) : (
            // status=A だが purchaseEnabled=false のケース（§3）。
            // 「対応できるが、いまは受け付けられない」を正しく伝える。
            <Panel>
              <p className={`text-[14.5px] leading-[1.85] ${TEXT.body}`}>{gate.message}</p>
              <p className={`mt-3 text-[13.5px] leading-[1.8] ${TEXT.muted}`}>
                対応可能な内容であることは確認できています。受付を再開しましたら、
                商品ページからお申し込みいただけます。
              </p>
            </Panel>
          )
        ) : (
          <Panel>
            <p className={`text-[14.5px] leading-[1.85] ${TEXT.body}`}>
              {result.status === "B"
                ? "上記の点について準備が整い次第、対応できるようになります。現時点では標準の範囲でのお申し込みはお受けしていません。"
                : "無理にお受けして、ご期待に沿えない結果になることを避けるための判定です。対象の業務であれば、同じ診断で「対応できます」と表示されます。"}
            </p>
            <p className={`mt-3 text-[13.5px] leading-[1.8] ${TEXT.muted}`}>
              回答を変えて、もう一度お試しいただくこともできます。
            </p>
          </Panel>
        )}

        <div className={`mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t ${SURFACE.border} pt-6`}>
          <button type="button" onClick={onBack} className={QUIET_BUTTON}>
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            回答をやり直す
          </button>
          <Link
            href={PRO_BASE_PATH}
            className={`text-[14px] ${TEXT.muted} self-center hover:text-slate-900 hover:underline`}
          >
            商品ページへ戻る
          </Link>
        </div>
      </Container>
    </div>
  );
}
