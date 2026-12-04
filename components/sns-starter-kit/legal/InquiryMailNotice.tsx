import { INQUIRY_MAIL, SYSTEMS } from "@/lib/sns-starter-kit/foreign-transfer";

// 問い合わせのメール（privacy@）の受信の取扱い。アドレスを示す場所のすぐ近くに表示し、送る前に読めるようにする
export function InquiryMailNotice({ heading = true }: { heading?: boolean }) {
  return (
    <section className="rounded-xl border border-slate-300 dark:border-slate-600 p-5 space-y-3 text-[15px] leading-7">
      {heading && <h2 className="text-lg font-bold">お問い合わせのメールの受信について</h2>}
      <p>{INQUIRY_MAIL.summary}</p>
      <p>{INQUIRY_MAIL.country}</p>
      {SYSTEMS.filter((x) => x.country === "アメリカ合衆国").map((x) => (
        <ul key={x.country} className="list-disc pl-5 space-y-1 text-sm">
          {x.items.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      ))}
      <p className="font-semibold">Googleの取扱い</p>
      <ul className="list-disc pl-5 space-y-1">
        {INQUIRY_MAIL.measures.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <p className="font-semibold">{INQUIRY_MAIL.notice}</p>
    </section>
  );
}
