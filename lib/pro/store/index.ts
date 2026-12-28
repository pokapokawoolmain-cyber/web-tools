// ============================================================
// ストアの選択。
//
// PRO_STORE=supabase のときだけ本番ストアを使う。
// 既定を fs にしているのは事故防止:
//   環境変数の設定漏れで「本番DBへ書いたつもりが書けていない」より、
//   「ローカルに書かれていて気づく」ほうが安全。
// ============================================================
import { fsStore } from "./fs-driver";
import { supabaseStore } from "./supabase-driver";
import type { ProStore } from "./types";

export type { ProStore, FileBlob } from "./types";

export function getStore(): ProStore {
  const driver = (process.env.PRO_STORE ?? "fs").trim().toLowerCase();
  return driver === "supabase" ? supabaseStore : fsStore;
}
