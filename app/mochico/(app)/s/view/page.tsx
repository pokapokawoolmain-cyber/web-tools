// ============================================================
// 共有カタログの閲覧ページ（URL にトークンを含まない）
//   トークンは /mochico/s/<token> でリストごとの HttpOnly Cookie に移されている（?l= はその目印）。ここでサーバー側検証。
//   表示するのはカタログ（イベント・グッズ）だけ。作成者や他ユーザーの所持状態は出さない。
// ============================================================
import type { Metadata } from "next";
import { cache } from "react";
import { cookies } from "next/headers";
import { Clock, Link2Off, SearchX, WifiOff } from "lucide-react";
import { getSharedCatalog as fetchSharedCatalog, readShareToken, shareListId } from "@/lib/goods/share";
import { loadMyShareRecords, type MyShareRecords } from "@/lib/goods/share-records";
import { catalogTotal } from "@/lib/goods/share-total";
import { getSessionUser } from "@/lib/goods/data";
import { StateMessage } from "../../_components/StateMessage";
import { ShareCatalogView, type ShareRelation } from "../../_components/ShareCatalogView";
import { getRequestLocale } from "@/lib/mochico/i18n/server";
import { appDict, type AppDict } from "@/lib/mochico/i18n/dict";
import { withLang } from "@/lib/mochico/i18n/locales";

/** 同じリクエストの中では1回だけ読む（タイトル用と本文用） */
const getSharedCatalog = cache(fetchSharedCatalog);

const BASE_META: Metadata = {
  referrer: "no-referrer",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

/** タブのタイトル：「{イベント名} グッズ一覧 全{点数}点・合計{金額}円」（読めないときは汎用） */
export async function generateMetadata({ searchParams }: { searchParams: Promise<{ l?: string }> }): Promise<Metadata> {
  const locale = await getRequestLocale();
  const t = appDict(locale).share;
  const token = readShareToken(await cookies(), (await searchParams).l);
  if (!token) return { ...BASE_META, title: t.metaFallback };
  const catalog = await getSharedCatalog(token);
  if (catalog.status !== "ok") return { ...BASE_META, title: t.metaFallback };
  const sum = catalogTotal(catalog.goods);
  const n = sum.total.toLocaleString("ja-JP");
  // 日本語は従来どおり「合計13,500円」、ほかの言語は「¥13,500」
  return { ...BASE_META, title: t.metaTitle(catalog.event.title, catalog.goods.length, sum.priced > 0 ? (locale === "ja" ? `${n}円` : `¥${n}`) : null) };
}

export default async function ShareViewPage({ searchParams }: { searchParams: Promise<{ l?: string; join?: string }> }) {
  const { l, join } = await searchParams;
  const token = readShareToken(await cookies(), l);
  const locale = await getRequestLocale();
  const t = appDict(locale);
  const about = { href: withLang("/mochico", locale), label: t.common.aboutMochico };

  if (!token) {
    return (
      <StateMessage icon={<SearchX className="h-7 w-7" />} title={t.share.invalidTitle} action={about}>
        {t.share.invalidBody}
      </StateMessage>
    );
  }

  const listId = shareListId(token);
  const catalog = await getSharedCatalog(token);
  if (catalog.status !== "ok") return <ShareUnavailable status={catalog.status} t={t.share} about={about} reloadHref={`/mochico/s/view?l=${listId}`} />;

  const { supabase, user } = await getSessionUser();
  let relation: ShareRelation = { kind: "anonymous" };
  let records: MyShareRecords | null = null;
  if (user) {
    const { data } = await supabase.rpc("goods_share_relation", { p_token: token });
    const rel = data as { status: string; relation?: "owner" | "member" | "none"; event_id?: string } | null;
    if (rel?.relation === "owner" || rel?.relation === "member") {
      const eventId = rel.event_id!;
      relation = { kind: rel.relation, eventId };
      records = await loadMyShareRecords(supabase, user.id, eventId);
    } else relation = { kind: "none" };
  }

  return <ShareCatalogView key={listId} listId={listId} catalog={catalog} relation={relation} records={records} autoJoin={join === "1" && relation.kind === "none"} />;
}

function ShareUnavailable({ status, t, about, reloadHref }: { status: string; t: AppDict["share"]; about: { href: string; label: string }; reloadHref: string }) {
  if (status === "expired") {
    return (
      <StateMessage icon={<Clock className="h-7 w-7" />} title={t.expiredTitle} tone="warning" action={about}>
        {t.expiredBody}
      </StateMessage>
    );
  }
  if (status === "revoked") {
    return (
      <StateMessage icon={<Link2Off className="h-7 w-7" />} title={t.revokedTitle} tone="warning" action={about}>
        {t.revokedBody}
      </StateMessage>
    );
  }
  if (status === "error") {
    return (
      <StateMessage icon={<WifiOff className="h-7 w-7" />} title={t.errorTitle} tone="danger" action={{ href: reloadHref, label: t.reload }}>
        {t.errorBody}
      </StateMessage>
    );
  }
  // invalid / unavailable（イベント削除など）は同じ表示にして内部状態を出しすぎない
  return (
    <StateMessage icon={<SearchX className="h-7 w-7" />} title={t.invalidTitle} action={about}>
      {t.unavailableBody}
    </StateMessage>
  );
}
