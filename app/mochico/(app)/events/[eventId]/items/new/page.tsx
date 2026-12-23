import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getEventCategoryList, getOwnedEvent, requireUser } from "@/lib/goods/data";
import { GoodsForm } from "../../../../_components/GoodsForm";
import { PageHeader } from "../../../../_components/PageHeader";
import { Forbidden } from "../../../../_components/Forbidden";
import { getTr } from "@/lib/mochico/i18n/app-server";

export const generateMetadata = async (): Promise<Metadata> => ({ title: (await getTr())("グッズを登録") });

export default async function NewGoodsPage({
  params,
  searchParams,
}: {
  params: Promise<{ eventId: string }>;
  searchParams: Promise<{ first?: string }>;
}) {
  const tr = await getTr();
  const { eventId } = await params;
  const { first } = await searchParams;
  const { supabase, user } = await requireUser(`/mochico/events/${eventId}/items/new`);
  const { event, forbidden } = await getOwnedEvent(supabase, user.id, eventId);
  if (forbidden) return <Forbidden backHref={`/mochico/events/${eventId}`} />;
  if (!event) notFound();

  const [categories, { data: last }] = await Promise.all([
    getEventCategoryList(supabase, eventId),
    supabase.from("goods").select("sort_order").eq("event_id", eventId).order("sort_order", { ascending: false }).limit(1).maybeSingle(),
  ]);

  return (
    <div className="mx-auto max-w-xl px-4 py-6">
      <PageHeader
        title={first ? tr("グッズを登録しましょう") : tr("グッズを登録")}
        sub={event.title}
        backHref={`/mochico/events/${eventId}`}
        backLabel={first ? tr("あとで登録する") : tr("イベントに戻る")}
      />
      <GoodsForm eventId={eventId} eventSchedule={event.schedule} categories={categories} nextSortOrder={(last?.sort_order ?? -1) + 1} />
    </div>
  );
}
