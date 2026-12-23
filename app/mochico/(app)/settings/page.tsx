import type { Metadata } from "next";
import Link from "next/link";
import { requireUser } from "@/lib/goods/data";
import { card } from "@/lib/goods/ui";
import { SettingsForm } from "./SettingsForm";
import { DeleteAccount } from "./DeleteAccount";
import { HomeScreenSettings } from "./HomeScreenSettings";
import { MascotColorSettings } from "./MascotColorSettings";
import { getTr } from "@/lib/mochico/i18n/app-server";
import { getRequestLocale } from "@/lib/mochico/i18n/server";
import { withLang } from "@/lib/mochico/i18n/locales";

export const generateMetadata = async (): Promise<Metadata> => ({ title: (await getTr())("設定") });

export default async function SettingsPage() {
  const tr = await getTr();
  const locale = await getRequestLocale();
  const { supabase, user } = await requireUser("/mochico/settings");
  const { data: profile } = await supabase.from("profiles").select("display_name").eq("id", user.id).maybeSingle();

  return (
    <div className="mx-auto max-w-xl px-4 py-6">
      <h1 className="mb-6 text-xl font-bold text-slate-900 dark:text-white">{tr("設定")}</h1>
      <section className={`${card} p-5`}>
        <h2 className="text-sm font-bold text-slate-500 dark:text-slate-400">{tr("ログイン中のアカウント")}</h2>
        <p className="mt-1 break-all text-base text-slate-900 dark:text-white">{user.email}</p>
      </section>
      <SettingsForm initialName={profile?.display_name ?? ""} userId={user.id} />
      <MascotColorSettings userId={user.id} />
      <HomeScreenSettings userId={user.id} />
      <DeleteAccount />
      <nav aria-label={tr("規約とポリシー")} className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
        <Link href="/mochico/terms" className="underline underline-offset-2">
          {tr("利用規約")}
        </Link>
        <Link href="/mochico/privacy" className="underline underline-offset-2">
          {tr("プライバシーポリシー")}
        </Link>
        <Link href={withLang("/mochico", locale)} className="underline underline-offset-2">
          {tr("Mochicoについて")}
        </Link>
      </nav>
    </div>
  );
}
