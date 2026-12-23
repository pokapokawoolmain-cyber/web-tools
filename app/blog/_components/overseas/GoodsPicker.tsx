"use client";
// 選んだグッズの合計を計算する一覧（海外向けブログ）。選んだ内容は保存も送信もしない
import { useState } from "react";
import { formatFx, type FxInfo } from "@/lib/mochico/i18n/fx";
import { UI } from "@/lib/overseas/ui";
import type { PickItem, Region } from "@/lib/overseas/types";
import s from "../oshi/oshi.module.css";
import o from "./overseas.module.css";

const SYMBOL = { JPY: "¥", TWD: "NT$", SGD: "S$" } as const;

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
      <p className={s.goodsTotal}>
        {ui.pickTotal(items.length)} <strong>{money(all)}</strong>
        {local(all) && <small>（{local(all)}）</small>}
      </p>
      <ul className={s.goodsList}>
        {items.map((it, i) => (
          <li key={it.name}>
            <label className={s.goodsRow}>
              <input type="checkbox" checked={picked.has(i)} onChange={() => toggle(i)} />
              <span className={s.goodsName}>
                {it.name}
                {it.note && <small className={o.note}>{it.note}</small>}
              </span>
              <span className={s.goodsPrice}>
                {money(it.price)}
                {local(it.price) && <small className={o.local}>{local(it.price)}</small>}
              </span>
            </label>
          </li>
        ))}
      </ul>
      <div className={s.goodsSum}>
        <span aria-live="polite">
          {ui.picked(picked.size)}: <span className={s.goodsSumNum}>{money(sum)}</span>
          {local(sum) && <small className={o.sumLocal}>{local(sum)}</small>}
        </span>
        {picked.size > 0 && (
          <button type="button" className={o.clear} onClick={() => setPicked(new Set())}>
            {ui.clear}
          </button>
        )}
        <span className={s.goodsSumNote}>{ui.pickNote}</span>
      </div>
    </div>
  );
}
