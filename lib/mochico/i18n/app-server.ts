import "server-only";
// ログイン後の画面（サーバー部品）で文言を訳す: const tr = await getTr(); tr("編集")
import { getRequestLocale } from "./server";
import { appTr, type Tr } from "./app-tr";

export const getTr = async (): Promise<Tr> => appTr(await getRequestLocale());
