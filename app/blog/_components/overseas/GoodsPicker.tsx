"use client";
// 選んだグッズの合計を計算する一覧（海外向けブログ）。選んだ内容は保存も送信もしない
//   選び方の見た目は国ごとに違う：台湾＝値札に朱印 ／ 韓国＝2列のケースにステッカー ／ 英語＝買い物メモをペンで囲む
import { useState } from "react";
import { formatFx, type FxInfo } from "@/lib/mochico/i18n/fx";
import { UI } from "@/lib/overseas/ui";
import type { PickItem, Region } from "@/lib/overseas/types";
import o from "./overseas.module.css";

const SYMBOL = { JPY: "¥", TWD: "NT$", SGD: "S$" } as const;

/** 押したときに付く印 */
const Mark = ({ region }: { region: Region }) => (
  <svg className={o.mark} viewBox={region === "en" ? "0 0 200 60" : "0 0 60 60"} preserveAspectRatio={region === "en" ? "none" : undefined} aria-hidden="true" focusable="false">
    {region === "tw" && (
      <>
        <circle cx="30" cy="30" r="26" fill="none" stroke="currentColor" strokeWidth="5" />
        <text x="30" y="42" textAnchor="middle" fontSize="33" fontWeight="900" fill="currentColor">買</text>
      </>
    )}
    {region === "kr" && <path d="M30 52C-14 24 16-4 30 18 44-4 74 24 30 52Z" fill="currentColor" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />}
    {region === "en" && <path pathLength="100" d="M22 4C90-3 199-6 199 30 199 64 1 65 1 32 1 3 60 1 148 5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />}
  </svg>
);

export function GoodsPicker({ region, currency, items, fx }: { region: Region; currency: keyof typeof SYMBOL; items: PickItem[]; fx: FxInfo | null }) {
  const ui = UI[region];
  const [picked, setPicked] = useState<ReadonlySet<number>>(() => new Set());
  const money = (n: number) => `${SYMBOL[currency]}${n.toLocaleString("en-US")}`;
  const local = (n: number) => (currency === "JPY" && fx ? `${ui.approx} ${formatFx(n, fx)}` : null);
  const all = items.reduce((a, it) => a + it.price, 0);
  const sum = [...picked].reduce((a, i) => a + items[i].price, 0);
  const toggle = (i: number) =>
    setPicked((prev) => {
      const next = new Set(prev);
      if (!next.delete(i)) next.add(i);
      return next;
    });
  return (
    <div>
      <p className={o.goodsTotal}>
        {ui.pickTotal(items.length)} <strong>{money(all)}</strong>
        {local(all) && <small>（{local(all)}）</small>}
      </p>
      <ul className={`${o.goodsList} ${o[`pick_${region}`]}`}>
        {items.map((it, i) => (
          <li key={it.name}>
            <label className={o.goodsRow}>
              <input type="checkbox" checked={picked.has(i)} onChange={() => toggle(i)} />
              <Mark region={region} />
              <span className={o.goodsName}>
                <b>{it.name}</b>
                {it.note && <small className={o.note}>{it.note}</small>}
              </span>
              <span className={o.goodsPrice}>
                {money(it.price)}
                {local(it.price) && <small className={o.local}>{local(it.price)}</small>}
              </span>
            </label>
          </li>
        ))}
      </ul>
      <div className={`${o.goodsSum} ${o[`sum_${region}`]}`}>
        <span aria-live="polite">
          {ui.picked(picked.size)}: <span className={o.goodsSumNum}>{money(sum)}</span>
          {local(sum) && <small className={o.sumLocal}>{local(sum)}</small>}
        </span>
        {picked.size > 0 && (
          <button type="button" className={o.clear} onClick={() => setPicked(new Set())}>
            {ui.clear}
          </button>
        )}
        <span className={o.goodsSumNote}>{ui.pickNote}</span>
      </div>
    </div>
  );
}
