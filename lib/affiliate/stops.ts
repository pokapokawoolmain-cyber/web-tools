// 遠征枠の日付の計算（日付はすべて日本時間の YYYY-MM-DD）
export const upcomingStops = <T extends { from: string; to: string }>(stops: T[], today: string): T[] => stops.filter((st) => st.to >= today);

export const daysUntil = (date: string, today: string) => Math.round((Date.parse(date) - Date.parse(today)) / 86_400_000);

const md = (iso: string) => `${Number(iso.slice(5, 7))}/${Number(iso.slice(8, 10))}`;
const wd = (iso: string) => "日月火水木金土"[new Date(iso).getUTCDay()];

/** 1/5(火)〜6(水) のように表す（月をまたぐときは月も書く） */
export function formatStopDates(from: string, to: string): string {
  const head = `${md(from)}(${wd(from)})`;
  if (from === to) return head;
  return `${head}〜${from.slice(0, 7) === to.slice(0, 7) ? Number(to.slice(8, 10)) : md(to)}(${wd(to)})`;
}
