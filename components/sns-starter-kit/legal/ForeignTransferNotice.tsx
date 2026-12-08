import { FOREIGN_TRANSFER, PURCHASE_RECIPIENTS, SYSTEMS, type Recipient } from "@/lib/sns-starter-kit/foreign-transfer";

// 外国にある第三者への個人データの提供の情報（個人情報保護法 28条2項）。購入の確認ページとプライバシーポリシーで同じ内容を表示する
export function ForeignTransferNotice({
  heading = true,
  title = "外国にある第三者への個人データの提供",
  intro = FOREIGN_TRANSFER.intro,
  recipients = PURCHASE_RECIPIENTS,
}: {
  heading?: boolean;
  title?: string;
  intro?: string;
  recipients?: Recipient[];
}) {
  return (
    <section className="rounded-xl border border-slate-300 dark:border-slate-600 p-5 space-y-4 text-[15px] leading-7">
      {heading && <h2 className="text-lg font-bold">{title}</h2>}
      <p>{intro}</p>

      {recipients.map((r) => (
        <div key={r.name} className="space-y-2 border-t border-slate-200 dark:border-slate-700 pt-3">
          <h3 className="font-bold">
            {r.name}（{r.entity}）
          </h3>
          <dl className="space-y-2">
            <div>
              <dt className="font-semibold">目的</dt>
              <dd>{r.purpose}</dd>
            </div>
            <div>
              <dt className="font-semibold">提供する情報</dt>
              <dd>{r.data}</dd>
            </div>
            <div>
              <dt className="font-semibold">国・処理の場所</dt>
              <dd>{r.country}</dd>
            </div>
            <div>
              <dt className="font-semibold">提供先が講ずる措置</dt>
              <dd>
                <ul className="list-disc pl-5 space-y-1">
                  {r.measures.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt className="font-semibold">保持</dt>
              <dd>{r.retention}</dd>
            </div>
          </dl>
        </div>
      ))}

      <p className="text-sm text-slate-600 dark:text-slate-400">{FOREIGN_TRANSFER.caution}</p>

      {SYSTEMS.map((s) => (
        <div key={s.country} className="space-y-1 border-t border-slate-200 dark:border-slate-700 pt-3">
          <h3 className="font-bold">{s.country}の個人情報の保護に関する制度</h3>
          <ul className="list-disc pl-5 space-y-1">
            {s.items.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      ))}

      <p className="text-sm text-slate-600 dark:text-slate-400">{FOREIGN_TRANSFER.sources}</p>
    </section>
  );
}
