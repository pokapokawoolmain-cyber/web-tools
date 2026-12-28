"use client";

// テンプレートのグッズを選んで、合計金額を見ながら「このリストで始める」へ進む画面
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { sendGAEvent } from "@next/third-parties/google";
import { ArrowRight, Check, ExternalLink } from "lucide-react";
import { MascotSvg } from "@/lib/mochico/icon-render";
import { parsePick, sumPrice, type GoodsTemplate } from "@/lib/mochico/templates";
import { formatFx, fxRateLabel, FX_SOURCE_URL, type FxInfo } from "@/lib/mochico/i18n/fx";
import { marketCampaign, type Market } from "@/lib/goods/attribution";
import { AcquisitionBeacon, currentCampaign, sendVisit } from "@/components/mochico/AcquisitionBeacon";

const yen = (n: number) => `¥${n.toLocaleString("ja-JP")}`;
const formatDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${y}年${m}月${d}日`;
};

const TEXT = {
  ja: {
    label: "Mochico のグッズ テンプレート",
    checked: (d: string) => `価格は${formatDate(d)}に`,
    checkedAfter: "で確認したものです（税込）。",
    choose: "欲しい作品・グッズを選んでください。作品名の「すべて選ぶ」でまとめて選べます。",
    allOff: "すべて外す",
    allOn: "すべて選ぶ",
    selected: (n: number) => `${n}点を選択中`,
    total: "合計",
    start: "このリストで始める",
    empty: "グッズを選んでください",
    fx: "",
  },
  "zh-TW": {
    label: "Mochico 周邊清單",
    checked: (d: string) => `日圓含稅定價，${d.replace(/-/g, "/")} 於`,
    checkedAfter: "確認。",
    choose: "選擇你想買的周邊。",
    allOff: "全部取消",
    allOn: "全選",
    selected: (n: number) => `已選 ${n} 款`,
    total: "合計",
    start: "存成我的清單",
    empty: "先選想買的周邊",
    fx: "台幣是約略金額，",
  },
  ko: {
    label: "Mochico 굿즈 리스트",
    checked: (d: string) => `일본 정가(세금 포함), ${d.replace(/-/g, "/")} 확인. 출처:`,
    checkedAfter: "· ",
    choose: "사고 싶은 굿즈를 골라 주세요.",
    allOff: "모두 해제",
    allOn: "모두 선택",
    selected: (n: number) => `${n}종 선택`,
    total: "합계",
    start: "내 리스트로 저장",
    empty: "굿즈를 골라 주세요",
    fx: "원화는 대략적인 금액이에요. ",
  },
  en: {
    label: "Mochico merch list",
    checked: (d: string) => `Official prices, checked ${d} at the`,
    checkedAfter: "",
    choose: "Tick what you want.",
    allOff: "Clear all",
    allOn: "Select all",
    selected: (n: number) => `${n} selected, pre-order`,
    total: "Total",
    start: "Save as my list",
    empty: "Pick something first",
    fx: "",
  },
};

/** locale・fx・market は国別ページ（/mochico/tw/list など）から使うときだけ渡す。渡さなければ日本語・円だけ */
export function TemplatePicker({ template: t, locale = "ja", fx, market }: { template: GoodsTemplate; locale?: keyof typeof TEXT; fx?: FxInfo; market?: Market }) {
  const x = TEXT[locale];
  const [picked, setPicked] = useState<Set<number>>(() => new Set(t.selectAll ? t.items.map((_, i) => i) : []));
  // 国別の紹介ページで選んだもの（?pick=）を引き継ぐ
  useEffect(() => {
    if (locale === "ja") return;
    const pick = parsePick(new URLSearchParams(window.location.search).get("pick") ?? undefined, t.items.length);
    if (pick) setPicked(new Set(pick));
  }, [locale, t.items.length]);
  const groups = useMemo(() => {
    const map = new Map<string, number[]>();
    t.items.forEach((it, i) => map.set(it.category, [...(map.get(it.category) ?? []), i]));
    return [...map.entries()];
  }, [t.items]);

  const chosen = [...picked].sort((a, b) => a - b);
  const total = sumPrice(chosen.map((i) => t.items[i]));
  // 海外公演は、公式の現地価格（予約・会場）をそのまま見せる
  const local = t.local;
  const money = (n: number) => `${local?.symbol}${n.toLocaleString("en-US")}`;
  const localSum = (list: number[]) => money(chosen.reduce((s, i) => s + list[i], 0));
  const startHref = `/mochico/events/new/template/${t.id}?pick=${chosen.join(",")}${locale === "ja" ? "" : `&lang=${locale.toLowerCase()}`}`;

  const toggle = (i: number) =>
    setPicked((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  const setGroup = (idx: number[], on: boolean) =>
    setPicked((prev) => {
      const next = new Set(prev);
      idx.forEach((i) => (on ? next.add(i) : next.delete(i)));
      return next;
    });

  const onStart = () => {
    sendVisit("template_start", marketCampaign(market, currentCampaign()));
    try {
      sendGAEvent("event", "mochico_template_start", { template_id: t.id, item_count: chosen.length, transport_type: "beacon" });
    } catch {
      // 計測の失敗で遷移を止めない
    }
  };

  return (
    <div className={`min-h-screen bg-[#fbf9ff] text-[#1b1430]${locale === "ko" ? " break-keep" : ""}`}>
      <AcquisitionBeacon entry="template" market={market} />
      <div className="mx-auto max-w-2xl px-4 pt-8 pb-40">
        <header className="space-y-3">
          <p className="flex items-center gap-2 text-[13px] font-bold text-[#5a2fd2]">
            <MascotSvg size={22} />
            {x.label}
          </p>
          <h1 className="text-[24px] sm:text-[28px] font-black leading-snug">{t.title}</h1>
          <p className="text-[15px] leading-relaxed text-[#3e3756]">{t.lead}</p>
          <p className="text-[12px] text-[#625b7c]">
            {x.checked(t.checkedAt)}{" "}
            <a href={t.source.url} target="_blank" rel="noopener noreferrer" className="underline inline-flex items-center gap-0.5">
              {t.source.label}
              <ExternalLink className="w-3 h-3" aria-hidden />
            </a>{" "}
            {x.checkedAfter}
            {t.coverage}
          </p>
          {fx && (
            <p className="text-[12px] text-[#625b7c]">
              {x.fx}{fxRateLabel(fx)}{locale === "ko" ? ` (${fx.date.replace(/-/g, "/")}, ` : `（${fx.date.replace(/-/g, "/")}，`}
              <a href={FX_SOURCE_URL} target="_blank" rel="noopener noreferrer" className="underline">
                ExchangeRate-API
              </a>
              {locale === "ko" ? ")" : "）。"}
            </p>
          )}
          {t.articleHref && (
            <p className="text-[13px]">
              <Link href={t.articleHref} className="text-[#5a2fd2] underline">
                買い方・日程は記事で確認する
              </Link>
            </p>
          )}
        </header>

        {!t.selectAll && (
          <p className="mt-6 rounded-xl bg-[#efe9ff] px-4 py-3 text-[14px]">{x.choose}</p>
        )}

        <div className="mt-6 space-y-5">
          {groups.map(([cat, idx]) => {
            const allOn = idx.every((i) => picked.has(i));
            return (
              <section key={cat} aria-label={cat} className="rounded-2xl border border-[#ebe6f6] bg-white">
                <div className="flex items-center justify-between gap-3 border-b border-[#ebe6f6] px-4 py-2.5">
                  <h2 className="text-[15px] font-bold">{cat}</h2>
                  <button
                    type="button"
                    onClick={() => setGroup(idx, !allOn)}
                    className="min-h-[40px] rounded-full border border-[#ddd2ff] px-3 text-[12px] font-bold text-[#5a2fd2]"
                  >
                    {allOn ? x.allOff : x.allOn}
                  </button>
                </div>
                <ul>
                  {idx.map((i) => {
                    const it = t.items[i];
                    const on = picked.has(i);
                    return (
                      <li key={i} className="border-b border-[#f3f0fa] last:border-b-0">
                        <label className="flex cursor-pointer items-start gap-3 px-4 py-3 min-h-[52px]">
                          <input type="checkbox" checked={on} onChange={() => toggle(i)} className="peer sr-only" />
                          <span
                            aria-hidden
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 peer-focus-visible:ring-2 peer-focus-visible:ring-[#7c4dff] ${
                              on ? "border-[#7c4dff] bg-[#7c4dff] text-white" : "border-[#cfc8e4] bg-white"
                            }`}
                          >
                            {on && <Check className="h-3.5 w-3.5" />}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-[14px] font-semibold leading-snug">{it.name}</span>
                            {it.note && !local && <span className="block text-[12px] text-[#625b7c]">{it.note}</span>}
                          </span>
                          <span className={`shrink-0 text-[14px] font-bold tabular-nums ${local ? "text-end" : ""}`}>
                            {local ? money(local.prices[i]) : it.price != null ? yen(it.price) : "—"}
                            {local && <span className="block text-end text-[12px] font-semibold text-[#625b7c]">{money(local.boothPrices[i])} at booth</span>}
                            {fx && it.price != null && <span className="block text-end text-[12px] font-semibold text-[#625b7c]">{formatFx(it.price, fx)}</span>}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      </div>

      {/* 画面下の合計とボタン（選んだ数と合計金額をいつでも見られるように） */}
      <div className="fixed inset-x-0 bottom-0 border-t border-[#ebe6f6] bg-white/95 backdrop-blur" style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}>
        <div className="mx-auto flex max-w-2xl items-center gap-3 px-4 py-3">
          <div className="min-w-0 flex-1" aria-live="polite">
            <p className="text-[12px] text-[#625b7c]">{x.selected(chosen.length)}</p>
            <p className="text-[20px] font-black tabular-nums">{local ? localSum(local.prices) : fx ? formatFx(total, fx) : `${x.total} ${yen(total)}`}</p>
            {fx && <p className="text-[12px] text-[#625b7c]">{x.total} {yen(total)}</p>}
            {local && <p className="text-[12px] text-[#625b7c]">{localSum(local.boothPrices)} at the booth</p>}
          </div>
          {chosen.length > 0 ? (
            <Link
              href={startHref}
              onClick={onStart}
              className="inline-flex min-h-[48px] items-center gap-1.5 rounded-xl bg-[#7c4dff] px-5 text-[15px] font-bold text-white hover:bg-[#5a2fd2]"
            >
              {x.start}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          ) : (
            <span className="inline-flex min-h-[48px] items-center rounded-xl bg-[#ebe6f6] px-5 text-[14px] font-bold text-[#625b7c]">{x.empty}</span>
          )}
        </div>
      </div>
    </div>
  );
}
