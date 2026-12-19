// ============================================================
// みんなのリストに「記事のない共有リスト」を載せる設定
//
// 記事のある共有リストは app/blog/_components/oshi/live-lists.ts から自動で載る。
// それ以外のリストを載せたいときは、下の配列に1件足して公開（PR をマージ）する。
//   * listUrl: そのリストの共有リンク（Mochico のイベント画面「共有」でコピーしたもの）
//   * articleSlug: 関連記事があれば app/blog/<slug> の slug。なければ省く
// 名前・日付・点数・合計・カバー画像は共有リンクの元イベントから自動で読む（ここには書かない）。
// 開催日が未登録・終わったもの・共有リンクを止めたものは自動で出なくなる。
// ============================================================
export type FeaturedList = { key: string; listUrl: string; articleSlug?: string };

// 2026-12-19 追加（CEO 指示）
export const FEATURED_LISTS: FeaturedList[] = [
  { key: "uverworld", listUrl: "https://www.toolboxjp.com/mochico/s/bJGgL0gxgz3CNnwC62Mrq1-IW2VTprhVp3kIaDEIP-0" },
  { key: "fukuyama", listUrl: "https://www.toolboxjp.com/mochico/s/O0XLAjM170YiUDjlboe5AaPHGYYIQ0WZ2chE61-L9FA" },
  { key: "travisjapan", listUrl: "https://www.toolboxjp.com/mochico/s/fxtT-lIZzT7mBRPG2g7lTBk6s4KOVa_dU2nopmI23CU" },
  { key: "befirst", listUrl: "https://www.toolboxjp.com/mochico/s/GQjctUHYB4tVBZYQcgH8oVUQPgItYykh915d0voovX0" },
  { key: "equallove", listUrl: "https://www.toolboxjp.com/mochico/s/yXxU8cv14ZJ2ycn4EMlAD7rGRQs8Cv38-hPPMXlEHKA" },
  { key: "ado", listUrl: "https://www.toolboxjp.com/mochico/s/p3xEdW0pSgvc3pl98iRfNOzkCIVHlmKDH850zOV-fJI" },
];
