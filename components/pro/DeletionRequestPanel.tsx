"use client";
// ============================================================
// お預かりデータの削除依頼（§8 削除フロー）
//
// 背景:
//   以前は「期間内の削除をご希望の場合は、上のフォームからお知らせください」と
//   案内しながら、その“上のフォーム”は納品後にしか表示されていなかった。
//   案内と画面が一致しておらず、データの扱いという最も信頼が要る箇所で
//   矛盾が起きていたため、独立した導線として用意する。
//
// 方針:
//   - 打ち合わせ不要・オンライン完結の方針に合わせ、非同期で完結させる
//   - 受け付けた事実と日時を必ず顧客へ見せる（送ったのに何も起きない、を作らない）
//   - 保持期間や削除期限そのものは、この画面で約束しない（承認事項のため）
// ============================================================
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { SECONDARY_BUTTON, SURFACE, TEXT } from "./ui";

export interface DeletionRequestView {
  requestedAt: string;
  note: string | null;
}

export function DeletionRequestPanel({
  token,
  request,
  onSubmitted,
}: {
  token: string;
  /** 受付済みなら内容。未依頼なら null。 */
  request: DeletionRequestView | null;
  onSubmitted: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 受付済みの表示。再送信しても日時は動かない（APIが冪等）。
  if (request) {
    return (
      <div className={`rounded-xl border ${SURFACE.border} ${SURFACE.subtle} p-5`}>
        <h3 className={`text-[14.5px] font-semibold ${TEXT.heading} mb-2`}>
          データの削除依頼を受け付けました
        </h3>
        <p className={`text-[13.5px] leading-[1.85] ${TEXT.muted}`}>
          {new Date(request.requestedAt).toLocaleString("ja-JP")} に受け付けました。
          対応が完了しましたら、このページでお知らせします。
        </p>
        {request.note && (
          <p className={`mt-3 border-t ${SURFACE.border} pt-3 text-[13px] leading-[1.8] ${TEXT.muted}`}>
            ご記入内容: {request.note}
          </p>
        )}
      </div>
    );
  }

  const submit = async () => {
    setSubmitting(true);
    setError(null);
    try {
      const response = await fetch(`/api/pro/orders/${token}/deletion-request`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ note }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.message ?? "送信に失敗しました。");
        setSubmitting(false);
        return;
      }
      onSubmitted();
    } catch {
      setError("通信に失敗しました。");
      setSubmitting(false);
    }
  };

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className={SECONDARY_BUTTON}>
        お預かりデータの削除を依頼する
      </button>
    );
  }

  return (
    <div className={`rounded-xl border ${SURFACE.border} p-5`}>
      <h3 className={`text-[14.5px] font-semibold ${TEXT.heading} mb-2`}>
        お預かりデータの削除を依頼する
      </h3>
      <p className={`text-[13.5px] leading-[1.85] ${TEXT.muted} mb-4`}>
        ご提出いただいたファイルの削除をご希望の場合、こちらからご依頼いただけます。
        お打ち合わせは不要です。受け付けた日時はこの画面に表示されます。
      </p>

      <label htmlFor="deletion-note" className={`block text-[13.5px] font-medium ${TEXT.heading} mb-1.5`}>
        ご要望・補足
        <span className={`ml-2 text-[12px] font-normal ${TEXT.meta}`}>任意</span>
      </label>
      <textarea
        id="deletion-note"
        rows={3}
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="例: 提出したCSVのうち、4月分のみ削除してください。"
        className={`w-full resize-y rounded-lg border ${SURFACE.border} bg-white px-4 py-3 text-[14px] leading-[1.8] ${TEXT.heading} placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700`}
      />

      {error && (
        <p role="alert" className="mt-3 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-[13px] text-red-800">
          {error}
        </p>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={submit} disabled={submitting} className={SECONDARY_BUTTON}>
          {submitting && <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />}
          削除を依頼する
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          disabled={submitting}
          className={`text-[13.5px] ${TEXT.muted} px-3 hover:text-slate-900 hover:underline`}
        >
          やめる
        </button>
      </div>
    </div>
  );
}
