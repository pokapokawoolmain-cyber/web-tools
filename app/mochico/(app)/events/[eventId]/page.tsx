import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Trash2 } from "lucide-react";
import { getEventDetail, requireUser } from "@/lib/goods/data";
import { EventHeader } from "../../_components/EventHeader";
import { GoodsBoard } from "../../_components/GoodsBoard";
import { StateMessage } from "../../_components/StateMessage";
import { CopyToEditButton } from "../../_components/CopyToEditButton";
import { LeaveEventButton } from "../../_components/LeaveEventButton";
import { getTr } from "@/lib/mochico/i18n/app-server";

export const generateMetadata = async (): Promise<Metadata> => ({ title: (await getTr())("イベント") });

export default async function EventDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ eventId: string }>;
  searchParams: Promise<{ added?: string; already?: string; mine?: string; missing?: string }>;
}) {
  const tr = await getTr();
  const { eventId } = await params;
  const { added, already, mine, missing } = await searchParams;
  const { supabase, user } = await requireUser(`/mochico/events/${eventId}`);
  const detail = await getEventDetail(supabase, user.id, eventId);
  if (!detail) notFound();

  if (detail.event.deletedAt) {
    return (
      <>
        <StateMessage icon={<Trash2 className="h-7 w-7" />} title={tr("このイベントは作成者によって削除されています")} tone="warning" action={{ href: "/mochico/events", label: tr("マイイベントへ") }}>
          {tr("グッズの表示と取得状況の変更はできません。不要であればマイイベントから外してください。")}
        </StateMessage>
        {!detail.isOwner && (
          <div className="-mt-8 flex justify-center pb-10">
            <LeaveEventButton eventId={eventId} userId={user.id} variant="primary" />
          </div>
        )}
      </>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-4">
      {(added || already) && (
        <p role="status" className="mb-3 rounded-xl bg-pink-50 px-4 py-3 text-sm font-medium text-pink-800 dark:bg-pink-950/40 dark:text-pink-200">
          {added ? tr("マイイベントに追加しました。グッズをタップして、自分の取得状況を記録できます。") : tr("このイベントはすでにマイイベントにあります。")}
        </p>
      )}
      {/* 「自分のリストにして編集する」の結果 */}
      {detail.isOwner && (mine || Number(missing) > 0) && (
        <p role="status" className="mb-3 rounded-xl bg-pink-50 px-4 py-3 text-sm font-medium text-pink-800 dark:bg-pink-950/40 dark:text-pink-200">
          {Number(missing) > 0
            ? tr("自分のリストにしました。写真{n}枚はコピーできなかったため、元のリストも残しています。", { n: Number(missing) })
            : mine === "kept"
              ? tr("自分のリストにしました。元のリストもマイイベントに残っています。")
              : tr("自分のリストにしました。グッズの追加や編集ができます。")}
        </p>
      )}
      <EventHeader event={detail.event} isOwner={detail.isOwner} />
      {!detail.isOwner && <CopyToEditButton eventId={eventId} userId={user.id} />}
      <GoodsBoard
        userId={user.id}
        event={detail.event}
        goods={detail.goods}
        categories={detail.categories}
        initialQuantities={detail.quantities}
        initialPlans={detail.plans}
        isOwner={detail.isOwner}
      />
      {!detail.isOwner && (
        <div className="mt-10 flex justify-center">
          <LeaveEventButton eventId={eventId} userId={user.id} />
        </div>
      )}
    </div>
  );
}
