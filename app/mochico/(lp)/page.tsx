// ============================================================
// Mochico 公開 LP（/mochico）— 検索・SNS・共有からの入口（日本語版）
//   アプリ本体の入口は /mochico/app（サービス提供中。CTA は常に「Mochicoをはじめる」）
//   英語・繁体字・韓国語は /mochico?lang=en|zh-tw|ko（middleware が l/[lang] を返す）
// ============================================================
import { LpPage, lpMetadata } from "@/components/mochico/lp/LpPage";

export const metadata = lpMetadata("ja");

export default function MochicoPage() {
  return <LpPage locale="ja" />;
}
