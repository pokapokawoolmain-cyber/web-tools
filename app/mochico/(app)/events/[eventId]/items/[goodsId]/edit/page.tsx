import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getEventCategoryList, getEventHasMembers, getGoodsForEdit, getOwnedEvent, requireUser } from "@/lib/goods/data";
import { GoodsForm } from "../../../../../_components/GoodsForm";
import { PageHeader } from "../../../../../_components/PageHeader";
import { Forbidden } from "../../../../../_components/Forbidden";
import { getTr } from "@/lib/mochico/i18n/app-server";

export const generateMetadata = async (): Promise<Metadata> => ({ title: (await getTr())("グッズを編集") });

export default async function EditGoodsPage({ params }: { params: Promise<{ eventId: string; goodsId: string }> }) {
  const tr = await getTr();
  const { eventId, goodsId } = await params;
  const { supabase, user } = await requireUser(`/mochico/events/${eventId}/items/${goodsId}/edit`);
  const { event, forbidden } = await getOwnedEvent(supabase, user.id, eventId);
  if (forbidden) return <Forbidden backHref={`/mochico/events/${eventId}`} />;
  if (!event) notFound();
  const [item, categories, hasMembers] = await Promise.all([
    getGoodsForEdit(supabase, eventId, goodsId),
    getEventCategoryList(supabase, eventId),
    getEventHasMembers(supabase, eventId),
  ]);
  if (!item) notFound();

  return (
    <div className="mx-auto max-w-xl px-4 py-6">
      <PageHeader title={tr("グッズを編集")} sub={event.title} backHref={`/mochico/events/${eventId}`} backLabel={tr("イベントに戻る")} />
      <GoodsForm eventId={eventId} eventSchedule={event.schedule} item={item} categories={categories} nextSortOrder={item.sortOrder} hasMembers={hasMembers} />
    </div>
  );
}
