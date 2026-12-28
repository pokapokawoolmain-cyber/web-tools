import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/goods/data";
import { listPathFor, templateFor } from "@/lib/mochico/localized-templates";
import { parseLocale, withLang } from "@/lib/mochico/i18n/locales";
import { parsePick } from "@/lib/mochico/templates";
import { PageHeader } from "../../../../_components/PageHeader";
import { TemplateCreate } from "./TemplateCreate";
import { getTr } from "@/lib/mochico/i18n/app-server";

export const generateMetadata = async (): Promise<Metadata> => ({ title: (await getTr())("テンプレートからリストを作成") });

// テンプレート（記事のグッズ）から、自分のイベントとグッズを一度に作る。
// 作るのは本人のアカウントのデータだけ。いつもの作成と同じ権限で書き込む
export default async function TemplateCreatePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ pick?: string; lang?: string }>;
}) {
  const tr = await getTr();
  const { id } = await params;
  const { pick, lang } = await searchParams;
  // 国別の一覧（/mochico/tw/list・/mochico/kr/list）から来たときは、作るリストのグッズ名も現地語にする
  const listLang = parseLocale(lang) ?? "ja";
  const t = templateFor(id, listLang);
  if (!t) notFound();
  const picked = parsePick(pick, t.items.length) ?? t.items.map((_, i) => i);
  await requireUser(withLang(`/mochico/events/new/template/${id}?pick=${picked.join(",")}`, listLang));
  return (
    <div className="mx-auto max-w-xl px-4 py-6">
      <PageHeader
        title={tr("テンプレートからリストを作成")}
        backHref={listPathFor(t, listLang, picked)}
        backLabel={tr("グッズを選び直す")}
      />
      <TemplateCreate templateId={t.id} picked={picked} listLang={listLang} />
    </div>
  );
}
