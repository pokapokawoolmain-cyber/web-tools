// ============================================================
// 台湾版の紹介ページから開く一覧（/mochico/tw/list）
//   テンプレートページと同じ画面を繁体字で出す。内容が紹介ページと重なるので検索には載せない
// ============================================================
import type { Metadata } from "next";
import { twFx, twGoods, twTemplate } from "@/lib/mochico/tw/ghost";
import { ntd } from "@/lib/mochico/tw/shared";
import { TemplatePicker } from "../../templates/[id]/TemplatePicker";

const N = twGoods().length;
const TITLE = "米津玄師 GHOST 周邊清單";

export const metadata: Metadata = {
  title: { absolute: `${TITLE}｜Mochico` },
  description: `米津玄師 GHOST 官方周邊 ${N} 款的日圓定價與台幣換算。`,
  robots: { index: false, follow: true },
};

export default async function TwListPage() {
  const t = twTemplate();
  const fx = await twFx();
  return (
    <TemplatePicker
      template={t}
      tw={{
        title: TITLE,
        lead: `官方周邊 ${N} 款。留下想買的，存成自己的清單。`,
        source: `日圓定價（含稅），${t.checkedAt.replaceAll("-", "/")} 確認。同款不同色算 1 款。來源：`,
        names: twGoods().map((g) => g.name),
        categories: { アパレル: "服飾", "バッグ・小物": "包包・小物", キャラクター: "角色周邊" },
        perYen: fx.perYen,
        rateNote: `台幣為約略金額（${fx.date.replaceAll("-", "/")} 匯率，¥1,000 約 ${ntd(1000, fx.perYen)}）。匯率來源：`,
        appNote: "看清單、算金額都不用登入。存檔需要登入，登入後的清單畫面目前是日文。",
      }}
    />
  );
}
