import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/goods/data";
import { KR_LIST_PATH, KR_TEMPLATE, KR_TEMPLATE_ID } from "@/lib/mochico/fan-kr";
import { getTemplate, parsePick } from "@/lib/mochico/templates";
import { PageHeader } from "../../../../_components/PageHeader";
import { TemplateCreate } from "./TemplateCreate";

export const metadata: Metadata = { title: "テンプレートからリストを作成" };

// テンプレート（記事のグッズ）から、自分のイベントとグッズを一度に作る。
// 作るのは本人のアカウントのデータだけ。いつもの作成と同じ権限で書き込む
export default async function TemplateCreatePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ pick?: string; lang?: string }>;
}) {
  const { id } = await params;
  const { pick, lang } = await searchParams;
  // 韓国版の一覧（/mochico/kr/list）から来たときは、グッズ名も画面も韓国語にする
  const ko = lang === "ko" && id === KR_TEMPLATE_ID;
  const t = ko ? KR_TEMPLATE : getTemplate(id);
  if (!t) notFound();
  const picked = parsePick(pick, t.items.length) ?? t.items.map((_, i) => i);
  await requireUser(`/mochico/events/new/template/${id}?pick=${picked.join(",")}${ko ? "&lang=ko" : ""}`);
  return (
    <div className="mx-auto max-w-xl px-4 py-6">
      <PageHeader
        title={ko ? "내 리스트 만들기" : t.local ? "Create a list from this lineup" : "テンプレートからリストを作成"}
        backHref={ko ? `${KR_LIST_PATH}?pick=${picked.join(",")}` : t.local?.listPath ?? `/mochico/templates/${id}`}
        backLabel={ko ? "다시 고르기" : t.local ? "Change my picks" : "グッズを選び直す"}
      />
      <TemplateCreate templateId={t.id} picked={picked} ko={ko} />
    </div>
  );
}
