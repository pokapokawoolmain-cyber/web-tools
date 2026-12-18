import "server-only";
// ============================================================
// 登録直後の「人気のリストから始める」に出す候補（E: 登録直後の活性化）
//   * テンプレート（lib/mochico/templates.ts）: 自分のリストとしてコピーして作る
//   * 記事で公開している共有リスト（app/blog/_components/oshi/live-lists.ts）: 参加して自分の取得状況をつける
//   開催日はテンプレートの値と、共有リストの元イベントに登録された値だけを使う（推測で埋めない）。
//   開催日が無いもの・終わったもの・共有リンクが止まっているものは出さない。
//   共有リストの読み込みは1時間キャッシュ（新規ユーザーの空の画面でだけ使う）
// ============================================================
import { unstable_cache } from "next/cache";
import { goodsAdminClient } from "@/lib/goods/supabase/admin";
import { isShareTokenFormat } from "@/lib/goods/share";
import { jstToday } from "@/lib/goods/schedule";
import { IN_APP_CAMPAIGN } from "@/lib/goods/attribution";
import { GOODS_TEMPLATES } from "./templates";
import { LIVE_LISTS } from "@/app/blog/_components/oshi/live-lists";

export interface StarterList {
  /** 表示用のキー（トークンは含めない） */
  key: string;
  kind: "copy" | "join";
  title: string;
  startDate: string | null;
  endDate: string | null;
  /** 価格のあるグッズの数と合計（記事の「全◯点・合計◯円」と同じ計算） */
  count: number;
  total: number;
  href: string;
}

type CatalogSummary = { title: string; startDate: string | null; endDate: string | null; count: number; total: number } | null;

const loadCatalogSummary = unstable_cache(
  async (token: string): Promise<CatalogSummary> => {
    const { data, error } = await goodsAdminClient().rpc("goods_get_shared_catalog", { p_token: token });
    if (error || !data) return null;
    const res = data as { status: string; event?: { title: string; start_date: string | null; end_date: string | null }; goods?: { price: number | null }[] };
    if (res.status !== "ok" || !res.event) return null;
    const priced = (res.goods ?? []).filter((g) => g.price !== null);
    return {
      title: res.event.title,
      startDate: res.event.start_date,
      endDate: res.event.end_date,
      count: priced.length,
      total: priced.reduce((a, g) => a + (g.price ?? 0), 0),
    };
  },
  ["mochico-starter-catalog-v1"],
  { revalidate: 3600 }
);

const withCampaign = (href: string) => `${href}${href.includes("?") ? "&" : "?"}utm_source=app&utm_campaign=${IN_APP_CAMPAIGN}`;

/** 終わっていない（最終日が今日以降）。日付が無いものは出さない */
export function isUpcoming(startDate: string | null, endDate: string | null, today: string): boolean {
  const last = endDate ?? startDate;
  return !!last && last >= today;
}

export async function getStarterLists(now: number = Date.now(), limit = 6): Promise<StarterList[]> {
  const today = jstToday(now);
  const out: StarterList[] = [];

  for (const t of GOODS_TEMPLATES) {
    const priced = t.items.filter((i) => i.price !== null);
    out.push({
      key: `t:${t.id}`,
      kind: "copy",
      title: t.eventTitle,
      startDate: t.startDate ?? null,
      endDate: t.endDate ?? null,
      count: priced.length,
      total: priced.reduce((a, i) => a + (i.price ?? 0), 0),
      href: withCampaign(`/mochico/templates/${t.id}`),
    });
  }

  const shared = await Promise.all(
    Object.entries(LIVE_LISTS).map(async ([key, l]) => {
      const token = l.listUrl?.match(/\/mochico\/s\/([^/?#]+)/)?.[1];
      if (!token || !isShareTokenFormat(token)) return null;
      try {
        const s = await loadCatalogSummary(token);
        if (!s) return null;
        return { key: `s:${key}`, kind: "join" as const, title: s.title, startDate: s.startDate, endDate: s.endDate, count: s.count, total: s.total, href: withCampaign(`/mochico/s/${token}`) };
      } catch {
        return null; // 1件の失敗で画面全体を止めない
      }
    })
  );
  for (const s of shared) if (s) out.push(s);

  return out
    .filter((l) => l.count > 0 && isUpcoming(l.startDate, l.endDate, today))
    .sort((a, b) => (a.endDate ?? a.startDate ?? "").localeCompare(b.endDate ?? b.startDate ?? "") || a.title.localeCompare(b.title, "ja"))
    .slice(0, limit);
}
