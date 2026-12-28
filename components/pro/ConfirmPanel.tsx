"use client";
// ============================================================
// 制作開始の最終確認（§7 / CEO Product Direction）
//
// 会議の代わりになる画面。顧客はここで
//   入力 / 処理 / 出力 / 対象外 / 期待結果
// を確認し、明示的に同意する。同意するまで制作へ進まない。
//
// 「内部システムのJSON確認画面」に見せない。
// 同意ボタンの手前で、何に同意するのかを日本語で言い切る。
// ============================================================
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { trackProCustomerConfirmed } from "@/lib/analytics/track";
import { PRIMARY_BUTTON, SURFACE, TEXT } from "./ui";

/**
 * onConfirmed: 同意後に親へ再取得を促す。
 * router.refresh() は Server Component の再実行が前提だったが、
 * 注文画面はAPIから取得するClient Componentになったため使えない。
 */
export function ConfirmPanel({ token, onConfirmed }: { token: string; onConfirmed: () => void }) {
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const confirm = async () => {
    setSubmitting(true);
    setError(null);
    try {
      const response = await fetch(`/api/pro/orders/${token}/confirm`, { method: "POST" });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.message ?? "確認の登録に失敗しました。");
        setSubmitting(false);
        return;
      }
      trackProCustomerConfirmed();
      onConfirmed();
    } catch {
      setError("通信に失敗しました。");
      setSubmitting(false);
    }
  };

  return (
    <div className={`rounded-xl border ${SURFACE.border} ${SURFACE.subtle} p-5 sm:p-6`}>
      <h2 className={`text-[16px] font-semibold ${TEXT.heading} mb-2.5`}>
        この内容で制作を開始します
      </h2>
      <p className={`text-[14px] leading-[1.85] ${TEXT.body} mb-5`}>
        上の内容をご確認ください。ここで同意いただいた内容が、完成後の確認基準になります。
        訂正が必要な場合は、同意せずに「記入内容を修正する」からお戻りください。
      </p>

      <label className="mb-5 flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="mt-1 h-4 w-4 shrink-0 rounded border-slate-400 text-blue-700 focus:ring-2 focus:ring-blue-700 focus:ring-offset-2"
        />
        <span className={`text-[13.5px] leading-[1.85] ${TEXT.body}`}>
          入力・処理・出力・今回は行わないこと、および確認基準の内容を確認しました。
          この内容で制作を開始することに同意します。
        </span>
      </label>

      {error && (
        <p
          role="alert"
          className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] text-red-800"
        >
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={confirm}
        disabled={!agreed || submitting}
        className={`${PRIMARY_BUTTON} w-full`}
      >
        {submitting && <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />}
        この内容で制作を開始する
      </button>
    </div>
  );
}
