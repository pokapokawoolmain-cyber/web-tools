"use client";
// 「あと◯日」の数字カード。日本時間の日付で数える。過ぎた予定は飛ばして次の予定を出す（サーバーでは数字を描かない）
import { useEffect, useState } from "react";
import f from "./goods-feature.module.css";

/** at: 日時（ISO）。label: 「事前受注の締切まで」など。dateLabel: 「12/31(木) 23:59」など */
export type DaysTarget = { label: string; at: string; dateLabel: string };

const jstDay = (ms: number) => Math.floor((ms + 9 * 3600_000) / 86400_000);

export function DaysLeftCard({ targets }: { targets: DaysTarget[] }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  const next = now === null ? targets[0] : targets.find((t) => new Date(t.at).getTime() > now);
  if (!next)
    return (
      <p className={f.numCard}>
        <span className={f.numLabel}>開催状況</span>
        <span className={f.num}>終了</span>
      </p>
    );
  const days = now === null ? null : jstDay(new Date(next.at).getTime()) - jstDay(now);
  return (
    <p className={f.numCard}>
      <span className={f.numLabel}>{next.label}</span>
      <span className={f.num}>
        {days === null ? (
          <span aria-hidden="true">–</span>
        ) : days === 0 ? (
          "今日"
        ) : (
          <>
            <small>あと</small>
            {days}
            <small>日</small>
          </>
        )}
      </span>
      <span className={f.numNote}>{next.dateLabel}</span>
    </p>
  );
}
