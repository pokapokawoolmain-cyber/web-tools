"use client";
// 遠征枠の「公演チケット」の並び。公演日を過ぎた会場は、ページを作り直さなくても消える
import { useEffect, useState } from "react";
import { AffiliateFrame } from "./AffiliateFrame";
import { daysUntil, formatStopDates, upcomingStops } from "@/lib/affiliate/stops";
import s from "./affiliate.module.css";

export type LinkedStop = { area: string; areaName: string; venue: string; from: string; to: string; /** エリアの広告コード（発行されたまま） */ linkHtml?: string };
const FIRST = 4;

export function TravelStops({ slug, stops, buildDate, bannerHtml }: { slug: string; stops: LinkedStop[]; buildDate: string; bannerHtml: string }) {
  // 最初はサイトを組み立てた日で描き、表示後に見ている人の今日（日本時間）に合わせる
  const [today, setToday] = useState(buildDate);
  useEffect(() => setToday(new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 10)), []);
  const live = upcomingStops(stops, today);
  if (live.length === 0) return null;

  const linkedCount = live.filter((st) => st.linkHtml).length;

  const card = (st: LinkedStop) => {
    const left = daysUntil(st.from, today);
    return (
      <li key={st.venue + st.from}>
        <div className={st.linkHtml ? `${s.ticket} ${s.linked}` : s.ticket} data-affiliate-item={st.linkHtml ? st.area : undefined}>
          <span className={s.stub}>
            <span className={s.stubDate}>{formatStopDates(st.from, st.to)}</span>
            <span className={s.stubLeft}>{left > 0 ? `あと${left}日` : left === 0 ? "今日から" : "開催中"}</span>
          </span>
          <span className={s.ticketMain}>
            {/* 広告コードは改変しない（発行されたまま出し、見た目は外側の CSS だけで整える） */}
            {st.linkHtml ? (
              <span className={s.ticketArea} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: st.linkHtml }} />
            ) : (
              <span className={s.ticketArea}>{st.areaName}</span>
            )}
            <span className={s.ticketVenue}>{st.venue}</span>
            {st.linkHtml && (
              <span className={s.ticketGo}>
                宿を探す<span aria-hidden="true">→</span>
              </span>
            )}
          </span>
        </div>
      </li>
    );
  };

  const banner = (
    <div className={s.banner}>
      <span>じゃらんnetで宿を探す</span>
      <div data-affiliate-item="banner" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: bannerHtml }} />
    </div>
  );

  return (
    <AffiliateFrame frame="travel" slug={slug} title="遠征する人へ" advertiser="じゃらんnet">
      {linkedCount === 0 && (
        <>
          <p className={s.lead}>行く公演が決まったら、次は宿。下の「公演日」と「泊まるエリアの目安」を控えて、じゃらんnetで検索できます。</p>
          {banner}
          <p className={s.listTitle}>公演日と、泊まるエリアの目安</p>
        </>
      )}
      {linkedCount > 0 && (
        <p className={s.lead}>
          行く公演が決まったら、次は宿。「宿を探す」を押すと、会場に行きやすいエリアの宿がじゃらんnetで開きます。日付は公演日に合わせて選んでください。
        </p>
      )}
      <ul className={s.tickets}>{live.slice(0, FIRST).map(card)}</ul>
      {live.length > FIRST && (
        <details className={s.more}>
          <summary>ほかの{live.length - FIRST}会場も見る</summary>
          <ul className={s.tickets}>{live.slice(FIRST).map(card)}</ul>
        </details>
      )}
      {linkedCount > 0 && linkedCount < live.length && (
        <>
          <p className={s.listTitle}>ほかの会場は、公演日とエリアを控えてこちらから</p>
          {banner}
        </>
      )}
      <p className={s.tip}>予約の前に、チケットの当落・宿のキャンセル料がかかり始める日・終演後の移動手段を確認しておくと安心です。</p>
    </AffiliateFrame>
  );
}
