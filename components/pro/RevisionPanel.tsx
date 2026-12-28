"use client";
// ============================================================
// 修正・不具合の申告（§13 / CEO Product Direction）
//
// 「修正してください」だけを送れる構造にしない。
// 申告の時点で bug / spec_change / question を分け、
// bug の場合は「合意したどの確認項目を満たしていないか」を必ず選ばせる。
//
// 返金・有償対応の条件はここで確定させない（§20 CEO承認事項）。
// 画面上でも「お約束」と読める表現を避ける。
// ============================================================
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { trackProRevisionRequested } from "@/lib/analytics/track";
import type { RevisionKind } from "@/lib/pro/types";
import { PRIMARY_BUTTON, SURFACE, TEXT } from "./ui";

interface Criterion {
  id: string;
  description: string;
  expectedValue: string;
}

const KIND_OPTIONS: { value: RevisionKind; label: string; help: string }[] = [
  {
    value: "bug",
    label: "合意した動作になっていない",
    help: "お申し込み時に確認した数字や動作と、実際の結果が違う場合。無償で修正します。",
  },
  {
    value: "spec_change",
    label: "仕様そのものを変更したい",
    help: "集計の軸を増やしたい、別の表もほしいなど、当初の内容を変える場合。",
  },
  {
    value: "question",
    label: "使い方の質問",
    help: "操作方法など、修正を伴わないご質問。",
  },
];

export function RevisionPanel({
  token,
  criteria,
  onSubmitted,
}: {
  token: string;
  criteria: Criterion[];
  /** 申告後に親へ再取得を促す（注文画面はAPI取得のClient Component）。 */
  onSubmitted: () => void;
}) {
  const [kind, setKind] = useState<RevisionKind | null>(null);
  const [criterionId, setCriterionId] = useState<string>("");
  const [body, setBody] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const submit = async () => {
    if (!kind) return;
    setSubmitting(true);
    setError(null);
    try {
      const response = await fetch(`/api/pro/orders/${token}/revision`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          body,
          acceptanceCriterionId: kind === "bug" ? criterionId : null,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.message ?? "送信に失敗しました。");
        setSubmitting(false);
        return;
      }
      trackProRevisionRequested(kind);
      setDone(true);
      onSubmitted();
    } catch {
      setError("通信に失敗しました。");
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className={`rounded-xl border ${SURFACE.border} p-5 sm:p-6`}>
        <h2 className={`text-[15px] font-semibold ${TEXT.heading} mb-2`}>ご申告を承りました</h2>
        <p className={`text-[14px] leading-[1.85] ${TEXT.muted}`}>
          内容を確認のうえ、このご注文ページでご連絡します。
        </p>
      </div>
    );
  }

  const canSubmit =
    !submitting && Boolean(kind) && body.trim() !== "" && !(kind === "bug" && criterionId === "");

  return (
    <div className={`rounded-xl border ${SURFACE.border} p-5 sm:p-6`}>
      <h2 className={`text-[15.5px] font-semibold ${TEXT.heading} mb-1.5`}>
        修正・ご質問はこちらから
      </h2>
      <p className={`text-[13.5px] leading-[1.8] ${TEXT.muted} mb-5`}>
        内容によってお取り扱いが変わるため、どれにあたるかをお選びください。
      </p>

      <div className="mb-6 space-y-2">
        {KIND_OPTIONS.map((opt) => {
          const active = kind === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => setKind(opt.value)}
              aria-pressed={active}
              className={`w-full rounded-lg border px-4 py-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 ${
                active
                  ? "border-blue-700 bg-blue-50"
                  : `${SURFACE.border} bg-white hover:border-slate-400 hover:bg-slate-50`
              }`}
            >
              <span className={`block text-[14.5px] ${TEXT.heading}`}>{opt.label}</span>
              <span className={`mt-1 block text-[12.5px] leading-[1.7] ${TEXT.muted}`}>
                {opt.help}
              </span>
            </button>
          );
        })}
      </div>

      {kind === "bug" && (
        <div className="mb-6">
          <label htmlFor="criterion" className={`block text-[14.5px] font-medium ${TEXT.heading} mb-1`}>
            満たされていない確認項目
          </label>
          <p className={`text-[13px] leading-[1.75] ${TEXT.muted} mb-2.5`}>
            お申し込み時にご記入いただいた期待値のうち、結果が違っているものをお選びください。
          </p>
          {criteria.length === 0 ? (
            <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-[13px] leading-[1.75] text-amber-900">
              確認項目が登録されていないため、この区分での受付ができません。
              「仕様そのものを変更したい」または「使い方の質問」をお選びください。
            </p>
          ) : (
            <select
              id="criterion"
              value={criterionId}
              onChange={(e) => setCriterionId(e.target.value)}
              className={`w-full rounded-lg border ${SURFACE.border} bg-white px-4 py-3 text-[14.5px] ${TEXT.heading} focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700`}
            >
              <option value="">選択してください</option>
              {criteria.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.id}: {c.description}（期待値 {c.expectedValue}）
                </option>
              ))}
            </select>
          )}
        </div>
      )}

      {kind === "spec_change" && (
        <p
          className={`mb-6 rounded-lg border ${SURFACE.border} ${SURFACE.subtle} px-4 py-3 text-[13px] leading-[1.8] ${TEXT.muted}`}
        >
          仕様の変更は、納品後のバグ修正保証の対象外です。
          内容をうかがったうえで、対応の可否と条件を個別にご案内します。
        </p>
      )}

      <div className="mb-5">
        <label htmlFor="revision-body" className={`block text-[14.5px] font-medium ${TEXT.heading} mb-1`}>
          内容
        </label>
        <p className={`text-[13px] leading-[1.75] ${TEXT.muted} mb-2.5`}>
          どの操作をしたときに、どうなったかをご記入ください。
        </p>
        <textarea
          id="revision-body"
          rows={5}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className={`w-full resize-y rounded-lg border ${SURFACE.border} bg-white px-4 py-3 text-[14.5px] leading-[1.85] ${TEXT.heading} placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700`}
        />
      </div>

      {error && (
        <p
          role="alert"
          className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] text-red-800"
        >
          {error}
        </p>
      )}

      <button type="button" onClick={submit} disabled={!canSubmit} className={PRIMARY_BUTTON}>
        {submitting && <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />}
        送信する
      </button>
    </div>
  );
}
