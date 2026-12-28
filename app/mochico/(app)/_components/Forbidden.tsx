import { Lock } from "lucide-react";
import { StateMessage } from "./StateMessage";
import { getTr } from "@/lib/mochico/i18n/app-server";

/** Unauthorized: ログイン済みだが権限がない（編集はオーナーのみ） */
export async function Forbidden({ backHref }: { backHref: string }) {
  const tr = await getTr();
  return (
    <StateMessage icon={<Lock className="h-7 w-7" />} title={tr("編集する権限がありません")} tone="warning" action={{ href: backHref, label: tr("イベントに戻る") }}>
      {tr("イベントとグッズの編集は、作成したユーザーだけが行えます。")}
    </StateMessage>
  );
}
