// ============================================================
// 会場ガイド用の行き方の図（編集部作成の簡略図）
//   上の駅から順に、会場までの道のりを縦に並べる。文字は HTML なので、スマホでも縮まない
//   公式の地図や座席図は使わず、徒歩の時間・目印だけを書く
// ============================================================
import type { ReactNode } from "react";
import r from "./venue-route.module.css";

export type RouteStop = { from: string; line?: string; how: string; time: string; /** いちばんおすすめの行き方 */ main?: boolean };

export function VenueRoute({ venue, place, stops, note }: { venue: string; place: string; stops: RouteStop[]; note?: ReactNode }) {
  return (
    <figure className={r.route}>
      <ol>
        {stops.map((st) => (
          <li key={st.from + st.how} className={st.main ? r.main : undefined}>
            <span className={r.from}>
              <b>{st.from}</b>
              {st.line && <small>{st.line}</small>}
            </span>
            <span className={r.path}>
              <b>{st.time}</b>
              <small>{st.how}</small>
            </span>
          </li>
        ))}
      </ol>
      <p className={r.goal}>
        <b>{venue}</b>
        <small>{place}</small>
      </p>
      <figcaption>編集部作成の簡略図です。線の長さは実際の距離と違います。{note}</figcaption>
    </figure>
  );
}
