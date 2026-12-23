import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/goods/data";
import { safeNextPath } from "@/lib/goods/validation";
import { GOODS_GOOGLE_ENABLED } from "@/lib/goods/env";
import { LoginForm } from "./LoginForm";
import { getRequestLocale } from "@/lib/mochico/i18n/server";
import { appDict } from "@/lib/mochico/i18n/dict";

export async function generateMetadata(): Promise<Metadata> {
  return { title: appDict(await getRequestLocale()).login.title };
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string; signedout?: string; deleted?: string }>;
}) {
  const sp = await searchParams;
  const next = safeNextPath(sp.next);
  const { user } = await getSessionUser();
  if (user) redirect(next);

  const locale = await getRequestLocale();
  const t = appDict(locale).login;

  return (
    <div className="mx-auto max-w-md px-4 py-10">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{t.title}</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{t.lead}</p>
      {next.startsWith("/mochico/s/") && (
        <p role="status" className="mt-5 rounded-xl bg-pink-50 px-4 py-3 text-sm text-pink-800 dark:bg-pink-950/40 dark:text-pink-200">
          {t.fromShare}
        </p>
      )}
      {sp.deleted && (
        <p role="status" className="mt-5 rounded-xl bg-slate-100 px-4 py-3 text-sm text-slate-700 dark:bg-zinc-900 dark:text-slate-300">
          {t.deleted}
        </p>
      )}
      {sp.signedout && (
        <p role="status" className="mt-5 rounded-xl bg-slate-100 px-4 py-3 text-sm text-slate-700 dark:bg-zinc-900 dark:text-slate-300">
          {t.signedOut}
        </p>
      )}
      {sp.error === "link" && (
        <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300">
          {t.linkError}
        </p>
      )}
      <LoginForm next={next} googleEnabled={GOODS_GOOGLE_ENABLED} />
      <p className="mt-6 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        {t.agreeBefore}
        <Link href="/mochico/terms" className="underline underline-offset-2">
          {t.terms}
        </Link>
        {t.and}
        <Link href="/mochico/privacy" className="underline underline-offset-2">
          {t.privacy}
        </Link>
        {t.agreeAfter}
        {t.legalJaOnly && <> {t.legalJaOnly}</>}
      </p>
    </div>
  );
}
