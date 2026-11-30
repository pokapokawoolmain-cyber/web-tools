import { FOREIGN_TRANSFER } from "@/lib/sns-starter-kit/foreign-transfer";

// 外国にある第三者への個人データの提供の情報（個人情報保護法 28条2項）。購入の確認ページとプライバシーポリシーで同じ内容を表示する
export function ForeignTransferNotice({ heading = true }: { heading?: boolean }) {
  return (
    <section className="rounded-xl border border-slate-300 dark:border-slate-600 p-5 space-y-3 text-[15px] leading-7">
      {heading && <h2 className="text-lg font-bold">外国にある第三者への個人データの提供</h2>}
      <dl className="space-y-3">
        <div>
          <dt className="font-semibold">提供先・目的</dt>
          <dd>{FOREIGN_TRANSFER.recipient}</dd>
        </div>
        <div>
          <dt className="font-semibold">提供する情報</dt>
          <dd>{FOREIGN_TRANSFER.data}</dd>
        </div>
        <div>
          <dt className="font-semibold">提供先の国</dt>
          <dd>{FOREIGN_TRANSFER.country}</dd>
        </div>
        <div>
          <dt className="font-semibold">提供先の国の個人情報の保護に関する制度</dt>
          <dd>
            <ul className="list-disc pl-5 space-y-1">
              {FOREIGN_TRANSFER.system.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </dd>
        </div>
        <div>
          <dt className="font-semibold">提供先が講ずる個人情報の保護のための措置</dt>
          <dd>
            <ul className="list-disc pl-5 space-y-1">
              {FOREIGN_TRANSFER.measures.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>
      <p className="text-sm text-slate-600 dark:text-slate-400">{FOREIGN_TRANSFER.sources}</p>
    </section>
  );
}
