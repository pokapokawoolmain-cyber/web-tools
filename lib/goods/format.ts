// 表示用フォーマット（サーバー・クライアント共用）。l を省くと日本語
import { appDict } from "@/lib/mochico/i18n/dict";
import type { Locale } from "@/lib/mochico/i18n/locales";

/** 価格は円のまま（現地通貨の目安は lib/mochico/i18n/fx.ts） */
export function formatPrice(price: number | null, l: Locale = "ja"): string {
  if (price === null) return appDict(l).common.priceTbd;
  return `¥${price.toLocaleString("ja-JP")}`;
}

function parseDate(d: string): Date {
  // "YYYY-MM-DD" をローカル日付として扱う（UTC解釈による日付ずれを防ぐ）
  const [y, m, day] = d.split("-").map(Number);
  return new Date(y, m - 1, day);
}

function fmt(d: string, withYear: boolean, l: Locale): string {
  const dt = parseDate(d);
  const wd = appDict(l).common.weekdays[dt.getDay()];
  const base = `${dt.getMonth() + 1}/${dt.getDate()}${l === "en" ? ` (${wd})` : `(${wd})`}`;
  return withYear ? `${dt.getFullYear()}/${base}` : base;
}

export function formatEventDate(start: string | null, end: string | null, l: Locale = "ja"): string | null {
  if (!start && !end) return null;
  if (start && (!end || end === start)) return fmt(start, true, l);
  if (!start && end) return `〜${fmt(end, true, l)}`;
  const sameYear = start!.slice(0, 4) === end!.slice(0, 4);
  return `${fmt(start!, true, l)} 〜 ${fmt(end!, !sameYear, l)}`;
}

export function progressPercent(owned: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((owned / total) * 100);
}
