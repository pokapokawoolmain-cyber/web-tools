import type { Metadata } from "next";
import { requireUser } from "@/lib/goods/data";
import { EventForm } from "../../_components/EventForm";
import { PageHeader } from "../../_components/PageHeader";
import { getTr } from "@/lib/mochico/i18n/app-server";

export const generateMetadata = async (): Promise<Metadata> => ({ title: (await getTr())("イベントを作成") });

export default async function NewEventPage() {
  const tr = await getTr();
  await requireUser("/mochico/events/new");
  return (
    <div className="mx-auto max-w-xl px-4 py-6">
      <PageHeader title={tr("イベントを作成")} backHref="/mochico/events" backLabel={tr("マイイベント")} />
      <EventForm />
    </div>
  );
}
