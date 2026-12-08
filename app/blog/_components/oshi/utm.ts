// 記事内の Mochico 導線に付ける UTM（どの記事・どの位置から来たかを ACOS で見るため）
//   utm_source=blog / utm_medium=article_cta / utm_campaign=<記事slug> / utm_content=intro|inline|footer
//   個人を特定する値は入れない。共有リンク（/mochico/s/<token>）にも付けてよい（トークンとは別のクエリ）
export type CtaPlacement = "intro" | "inline" | "footer";

export function withUtm(href: string, campaign: string | undefined, content: CtaPlacement): string {
  if (!campaign) return href;
  const q = new URLSearchParams({ utm_source: "blog", utm_medium: "article_cta", utm_campaign: campaign, utm_content: content });
  const [path, hash] = href.split("#");
  return `${path}${path.includes("?") ? "&" : "?"}${q.toString()}${hash ? `#${hash}` : ""}`;
}

/** ボタンの文言に入れる「全◯点・合計◯円」（価格のあるものだけ。記事の「全◯点を1つずつ買うと合計」と同じ計算） */
export function listSummary(items: { price: number | null }[]): { count: number; total: number } {
  const priced = items.filter((it) => it.price !== null);
  return { count: priced.length, total: priced.reduce((a, it) => a + (it.price ?? 0), 0) };
}

export const yenLabel = (n: number) => `${n.toLocaleString("ja-JP")}円`;
