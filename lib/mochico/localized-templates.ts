// 国別の一覧から作るリスト用に、テンプレートを言語ごとに選ぶ（グッズ名・リスト名が現地語のもの）
//   言語は「画面の表示言語」ではなく「どの一覧で選んだか」（?lang=）で決める。日本語の一覧で選んだら日本語の名前のまま
import { KR_LIST_PATH, KR_TEMPLATE, KR_TEMPLATE_ID } from "./fan-kr";
import { TW_LIST_PATH, TW_TEMPLATE, TW_TEMPLATE_ID } from "./fan-tw";
import { getTemplate, type GoodsTemplate } from "./templates";
import type { Locale } from "./i18n/locales";

const LOCALIZED: { id: string; locale: Locale; template: GoodsTemplate; listPath: string }[] = [
  { id: TW_TEMPLATE_ID, locale: "zh-TW", template: TW_TEMPLATE, listPath: TW_LIST_PATH },
  { id: KR_TEMPLATE_ID, locale: "ko", template: KR_TEMPLATE, listPath: KR_LIST_PATH },
];
const find = (id: string, locale: Locale) => LOCALIZED.find((x) => x.id === id && x.locale === locale);

export const templateFor = (id: string, locale: Locale) => find(id, locale)?.template ?? getTemplate(id);

/** 「グッズを選び直す」の戻り先。国別の一覧は選んだものを持って戻る */
export function listPathFor(t: GoodsTemplate, locale: Locale, picked: number[]): string {
  const path = find(t.id, locale)?.listPath;
  if (path) return `${path}?pick=${picked.join(",")}`;
  return t.local?.listPath ?? `/mochico/templates/${t.id}`;
}
