"use client";
// クライアント部品で表示言語と文言を使う（(app) のレイアウトで locale を渡す）
import { createContext, useContext, type ReactNode } from "react";
import { appDict, type AppDict } from "./dict";
import { DEFAULT_LOCALE, type Locale } from "./locales";
import type { FxInfo } from "./fx";

const Ctx = createContext<{ locale: Locale; fx: FxInfo | null }>({ locale: DEFAULT_LOCALE, fx: null });

export function I18nProvider({ locale, fx = null, children }: { locale: Locale; fx?: FxInfo | null; children: ReactNode }) {
  return <Ctx.Provider value={{ locale, fx }}>{children}</Ctx.Provider>;
}

export const useLocale = (): Locale => useContext(Ctx).locale;
export const useT = (): AppDict => appDict(useContext(Ctx).locale);
export const useFx = (): FxInfo | null => useContext(Ctx).fx;
