"use client";
// ログイン後の画面（クライアント部品）で文言を訳す: const tr = useTr(); tr("編集")
import { useLocale } from "./client";
import { appTr, type Tr } from "./app-tr";

/** 言語ごとに同じ関数を返す（useCallback / useMemo の依存に入れてよい） */
export const useTr = (): Tr => appTr(useLocale());
