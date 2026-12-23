// ToolBox 共通のヘッダー・フッター（日本語）を出さないページ。
//   海外向けの国別紹介ページと海外向けブログは、ページ自身がその国の言葉のヘッダー・フッターを持つ
export const isStandaloneRoute = (pathname: string | null | undefined): boolean => /^\/(mochico\/(tw|sg|kr)|blog\/(tw|kr|en))(\/|$)/.test(pathname ?? "");
