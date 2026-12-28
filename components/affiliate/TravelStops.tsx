"use client";
// 遠征枠の「公演チケット」の並び。公演日を過ぎた会場は、ページを作り直さなくても消える
import { useEffect, useState } from "react";
import { AffiliateFrame } from "./AffiliateFrame";
import { daysUntil, formatStopDates, upcomingStops } from "@/lib/affiliate/stops";
import s from "./affiliate.module.css";

export type LinkedStop = { area: string; areaName: string; venue: string; from: string; to: string; href: string; /** 公演が始まったあとに使う、日付なしのリンク */ hrefUndated: string };
const FIRST = 4;

export function TravelStops({ slug, stops, buildDate, draft, deep, pixel }: { slug: string; stops: LinkedStop[]; buildDate: string; draft: boolean; deep: boolean; pixel?: string }) {
  // 最初はサイトを組み立てた日で描き、表示後に見ている人の今日（日本時間）に合わせる
  const [today, setToday] = useState(buildDate);
  useEffect(() => setToday(new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 10)), []);
  const live = upcomingStops(stops, today);
  if (live.length === 0) return null;

  const card = (st: LinkedStop) => {
    const left = daysUntil(st.from, today);
    return (
      <li key={st.venue + st.from}>
        <a href={left >= 0 ? st.href : st.hrefUndated} target="_blank" rel="sponsored nofollow noopener" className={s.ticket} data-affiliate-item={st.area}>
          <span className={s.stub}>
            <span className={s.stubDate}>{formatStopDates(st.from, st.to)}</span>
            <span className={s.stubLeft}>{left > 0 ? `あと${left}日` : left === 0 ? "今日から" : "開催中"}</span>
          </span>
          <span className={s.ticketMain}>
            <span className={s.ticketArea}>{st.areaName}</span>
            <span className={s.ticketVenue}>{st.venue}</span>
            <span className={s.ticketGo}>
              {deep && left >= 0 ? "公演日の宿を探す" : "宿を探す"}
              <span aria-hidden="true">→</span>
            </span>
          </span>
        </a>
      </li>
    );
  };

  return (
    <AffiliateFrame frame="travel" slug={slug} title="遠征する人へ" advertiser="じゃらんnet" draft={draft} pixel={pixel}>
      <p className={s.lead}>{deep ? "行く公演を選ぶと、会場に行きやすいエリアの宿を、公演初日の日付で探せます。" : "行く公演が決まったら、次は宿。公演日とエリアを確かめて探しましょう。"}</p>
      <ul className={s.tickets}>{live.slice(0, FIRST).map(card)}</ul>
      {live.length > FIRST && (
        <details className={s.more}>
          <summary>ほかの{live.length - FIRST}会場も見る</summary>
          <ul className={s.tickets}>{live.slice(FIRST).map(card)}</ul>
        </details>
      )}
      <p className={s.tip}>予約の前に、チケットの当落・宿のキャンセル料がかかり始める日・終演後の移動手段を確認しておくと安心です。</p>
    </AffiliateFrame>
  );
}
