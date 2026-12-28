import { AppMascot } from "@/components/mochico/MascotColorContext";
import { StateMessage } from "./_components/StateMessage";
import { getTr } from "@/lib/mochico/i18n/app-server";

export default async function GoodsNotFound() {
  const tr = await getTr();
  return (
    <StateMessage plainIcon icon={<AppMascot size={64} state="peek" />} title={tr("ページが見つかりません")} action={{ href: "/mochico/events", label: tr("マイイベントへ") }}>
      {tr("イベントが削除されたか、URLが間違っている可能性があります。")}
    </StateMessage>
  );
}
