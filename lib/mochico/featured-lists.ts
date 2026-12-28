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

// 2026-12-19 の6リスト（UVERworld など）は記事ができたため live-lists.ts へ移した
export const FEATURED_LISTS: FeaturedList[] = [];
