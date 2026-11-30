"use client";
// ============================================================
// 購入手続き（§4 / CEO Product Direction）
//
// この画面は決済プロバイダを知らない。
// /api/pro/checkout が返した redirectUrl へ送るだけ。
// Stripe を有効化しても、この画面は1行も変わらない。
//
// UXの狙い:
//   支払う直前に「商品・価格・含まれるもの・次に行うこと」を必ず再確認できる。
//   急かさない。カウントダウンや限定表示は置かない。
// ============================================================
import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Loader2 } from "lucide-react";
import {
  BUG_WARRANTY_DAYS,
  DELIVERY_BUSINESS_DAYS,
  PRO_BASE_PATH,
  STANDARD_PRICE_JPY,
  standardIncludes,
} from "@/lib/pro/product";
import { trackProCheckoutStart } from "@/lib/analytics/track";
import { TERMS_PATH, TOKUSHOHO_PATH } from "@/lib/pro/commerce";
import type { DiagnosisAnswers } from "@/lib/pro/diagnosis";
import { ANSWERS_STORAGE_KEY } from "./DiagnosisView";
import { Container, PRIMARY_BUTTON, PrimaryLink, SURFACE, TEXT, TestModeNotice } from "./ui";

const NEXT_STEPS = [
  "お申し込み後、専用のご注文ページが発行されます",
  "そこで、作成するツールの内容をご記入いただきます（10分程度）",
  "ご記入内容から仕様を組み立て、画面でご確認いただきます",
  "お客様が同意されたあとに、制作を開始します",
];

export function CheckoutView({ testMode }: { testMode: boolean }) {
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [answers, setAnswers] = useState<DiagnosisAnswers | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 診断結果を引き継ぐ。無い場合は診断からやり直していただく。
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(ANSWERS_STORAGE_KEY);
      if (raw) setAnswers(JSON.parse(raw) as DiagnosisAnswers);
    } catch {
      setAnswers(null);
    }
    setLoaded(true);
    trackProCheckoutStart(STANDARD_PRICE_JPY);
  }, []);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const response = await fetch("/api/pro/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, answers }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.message ?? "お手続きを開始できませんでした。");
        setSubmitting(false);
        return;
      }
      // 決済画面（本番はプロバイダ、テストでは完了画面）へ。
      window.location.href = data.redirectUrl;
    } catch {
      setError("通信に失敗しました。時間をおいてもう一度お試しください。");
      setSubmitting(false);
    }
  };

  // sessionStorage を読む前に「診断してください」を出すと一瞬ちらつくため、
  // 読み終わるまでは何も判断しない。
  if (!loaded) {
    return (
      <Container className="py-16">
        <p className={`text-[14px] ${TEXT.muted}`}>読み込んでいます…</p>
      </Container>
    );
  }

  if (answers === null) {
    return (
      <div className="bg-white">
        <Container className="py-12 sm:py-16">
          <h1 className={`text-[22px] font-semibold tracking-tight ${TEXT.heading} mb-4`}>
            先に診断をお願いします
          </h1>
          <p className={`text-[15px] leading-[1.9] ${TEXT.body} mb-8`}>
            対応できる内容かどうかを確認してからのお申し込みになります。
            8つの質問にお答えいただくと、その場で結果が出ます。
          </p>
          <PrimaryLink href={`${PRO_BASE_PATH}/diagnosis`}>診断へ進む</PrimaryLink>
        </Container>
      </div>
    );
  }

  const canSubmit = agreed && email.trim() !== "" && !submitting;

  return (
    <div className="bg-white">
      <Container className="py-10 sm:py-14">
        <nav aria-label="パンくずリスト" className={`mb-8 text-[13px] ${TEXT.meta}`}>
          <ol className="flex items-center gap-1.5">
            <li>
              <Link href={PRO_BASE_PATH} className="hover:text-slate-700 hover:underline">
                月次締めオートパック
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className={TEXT.body}>お申し込み</li>
          </ol>
        </nav>

        <h1 className={`text-[24px] font-semibold tracking-tight ${TEXT.heading} mb-8`}>
          お申し込み内容のご確認
        </h1>

        {testMode && <TestModeNotice className="mb-8" />}

        {/* 商品と価格 */}
        <section className={`rounded-xl border ${SURFACE.border} overflow-hidden mb-6`}>
          <div className="p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
              <div>
                <h2 className={`text-[15.5px] font-semibold ${TEXT.heading}`}>
                  EC / CSV 月次締めオートパック
                </h2>
                <p className={`text-[13.5px] ${TEXT.muted} mt-1`}>Standard（1業務・1入力定義）</p>
              </div>
              <div className="text-right">
                <span className={`text-[26px] font-semibold tabular-nums ${TEXT.heading}`}>
                  {STANDARD_PRICE_JPY.toLocaleString("ja-JP")}
                </span>
                <span className={`text-[15px] font-medium ${TEXT.heading} ml-1`}>円</span>
                <p className={`text-[12.5px] ${TEXT.muted} mt-0.5`}>税込・一括</p>
              </div>
            </div>
          </div>

          <div className={`border-t ${SURFACE.border} ${SURFACE.subtle} p-5 sm:p-6`}>
            <h3 className={`text-[13px] font-medium ${TEXT.muted} mb-3`}>お支払いに含まれるもの</h3>
            <ul className="space-y-2">
              {standardIncludes().map((item) => (
                <li key={item} className={`flex gap-2.5 text-[13.5px] leading-[1.8] ${TEXT.body}`}>
                  <Check
                    aria-hidden="true"
                    className="mt-[5px] h-[13px] w-[13px] shrink-0 text-slate-500"
                    strokeWidth={2.5}
                  />
                  {item}
                </li>
              ))}
            </ul>
            <dl className={`mt-4 border-t ${SURFACE.border} pt-4 space-y-1.5`}>
              <div className="flex justify-between gap-4">
                <dt className={`text-[13px] ${TEXT.muted}`}>納期の目安</dt>
                <dd className={`text-[13.5px] font-medium ${TEXT.heading}`}>
                  ご確認後 {DELIVERY_BUSINESS_DAYS.min}〜{DELIVERY_BUSINESS_DAYS.max}営業日
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className={`text-[13px] ${TEXT.muted}`}>納品後の保証</dt>
                <dd className={`text-[13.5px] font-medium ${TEXT.heading}`}>
                  {BUG_WARRANTY_DAYS}日間のバグ修正
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className={`text-[13px] ${TEXT.muted}`}>打ち合わせ</dt>
                <dd className={`text-[13.5px] font-medium ${TEXT.heading}`}>不要</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* お支払い後の流れ */}
        <section className={`rounded-xl border ${SURFACE.border} p-5 sm:p-6 mb-8`}>
          <h2 className={`text-[14.5px] font-semibold ${TEXT.heading} mb-3`}>
            お支払いのあとに行っていただくこと
          </h2>
          <ol className="space-y-2.5">
            {NEXT_STEPS.map((step, i) => (
              <li key={step} className={`flex gap-3 text-[14px] leading-[1.8] ${TEXT.body}`}>
                <span className={`tabular-nums ${TEXT.meta} shrink-0`}>{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </section>

        {/* 入力 */}
        <form onSubmit={submit} noValidate>
          <div className="mb-7">
            <label
              htmlFor="email"
              className={`block text-[14.5px] font-medium ${TEXT.heading} mb-1.5`}
            >
              メールアドレス
            </label>
            <p className={`text-[13px] leading-[1.75] ${TEXT.muted} mb-2.5`}>
              お申し込み後のご案内と、納品のご連絡にのみ使用します。広告メールは送信しません。
            </p>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              inputMode="email"
              placeholder="you@example.com"
              className={`w-full rounded-lg border ${SURFACE.border} bg-white px-4 py-3 text-[15.5px] ${TEXT.heading} placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700`}
            />
          </div>

          <label className="mb-8 flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 rounded border-slate-400 text-blue-700 focus:ring-2 focus:ring-blue-700 focus:ring-offset-2"
            />
            <span className={`text-[13.5px] leading-[1.85] ${TEXT.body}`}>
              制作と動作確認のために、実際の形式がわかるファイルを提出することに同意します。
              お名前・取引先名などは別の文字に置きかえて提出できます。
              お預かりしたファイルは外部のAIサービスへ送信されません。
              あわせて、
              <a href={TERMS_PATH} target="_blank" rel="noopener" className="underline underline-offset-2">サービス利用規約</a>
              （キャンセル・返金の条件を含みます）と
              <a href={TOKUSHOHO_PATH} target="_blank" rel="noopener" className="underline underline-offset-2">特定商取引法に基づく表記</a>
              を確認し、同意します。
            </span>
          </label>

          {error && (
            <p
              role="alert"
              className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] leading-[1.75] text-red-800"
            >
              {error}
            </p>
          )}

          <button type="submit" disabled={!canSubmit} className={`${PRIMARY_BUTTON} w-full`}>
            {submitting && <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />}
            {submitting
              ? "お手続きを開始しています"
              : testMode
                ? "テスト決済へ進む（請求は発生しません）"
                : "お支払いへ進む"}
          </button>
          <p className={`mt-3 text-center text-[13px] ${TEXT.muted}`}>
            {testMode
              ? "テストモードのため、実際のお支払いは発生しません。"
              : `次の画面でお支払い方法をご入力いただきます。金額は ${STANDARD_PRICE_JPY.toLocaleString("ja-JP")}円（税込）です。`}
          </p>
        </form>
      </Container>
    </div>
  );
}
