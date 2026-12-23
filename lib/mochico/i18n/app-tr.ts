// ============================================================
// Mochico のログイン後の画面の文言を訳す関数
//   * 日本語の文言をそのまま鍵にする（日本語画面の文言はコードに書いてあるとおりに出る）
//   * 訳は app-text.ts。訳が無い文言を tr() に渡すと型エラーになる
//   * 同じ日本語を場所によって訳し分けるときは「未取得@tab」のように @ を付ける（日本語では @ 以降を出さない）
//   * {name} … 値を入れる場所 / {n|item|items} … n が 1 かどうかで変わる語（英語用）
//   * 共有ページ・ログインなどログイン前の画面は dict.ts。訳の量が多いので、読み込みを分けている
// ============================================================
import { Fragment, createElement, type ReactNode } from "react";
import { APP_TEXT, type TrKey } from "./app-text";
import type { Locale } from "./locales";

export type { TrKey };
type Params = Record<string, string | number>;

export interface Tr {
  (key: TrKey, params?: Params): string;
  /** 入力チェックやエラーなど、実行時に決まる文言用。訳が無ければ日本語のまま返す */
  any(text: string): string;
}

const COLUMN: Record<Exclude<Locale, "ja">, 0 | 1 | 2> = { en: 0, "zh-TW": 1, ko: 2 };

function fill(text: string, params?: Params): string {
  if (!params) return text;
  return text
    .replace(/\{(\w+)\|([^|{}]*)\|([^|{}]*)\}/g, (_, k: string, one: string, many: string) => (Number(params[k]) === 1 ? one : many))
    .replace(/\{(\w+)\}/g, (m, k: string) => (k in params ? String(params[k]) : m));
}

function create(l: Locale): Tr {
  const text = (key: string): string => (l === "ja" ? key : (APP_TEXT as Record<string, readonly string[]>)[key]?.[COLUMN[l]] ?? key);
  return Object.assign((key: TrKey, params?: Params) => fill(l === "ja" ? key.replace(/@\w+$/, "") : text(key), params), { any: text });
}

const cache = new Map<Locale, Tr>();
export function appTr(l: Locale): Tr {
  let tr = cache.get(l);
  if (!tr) cache.set(l, (tr = create(l)));
  return tr;
}

/** 文の途中にアイコンや太字が入る文言。語順が言語で変わるので、{more} などの位置に部品を差し込む */
export function trNodes(tr: Tr, key: TrKey, nodes: Record<string, ReactNode>): ReactNode {
  return tr(key)
    .split(/(\{\w+\})/)
    .map((part, i) => createElement(Fragment, { key: i }, nodes[part.slice(1, -1)] !== undefined && part.startsWith("{") ? nodes[part.slice(1, -1)] : part));
}
