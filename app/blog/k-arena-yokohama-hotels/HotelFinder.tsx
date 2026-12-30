"use client";
// 15軒を、近い順に並べて絞り込み・比べる。写真の代わりに、部屋数だけ窓がともるビルの絵を出す（窓1つ＝約10室）
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { HOTELS, SIDE_LABEL, distance, type Hotel } from "./hotels";
import s from "./hotels.module.css";

const FILTERS: { key: string; label: string; test: (h: Hotel) => boolean }[] = [
  { key: "minatomirai", label: "会場・みなとみらい側", test: (h) => h.side !== "yokohama" },
  { key: "yokohama", label: "横浜駅側", test: (h) => h.side === "yokohama" },
  { key: "video", label: "動画で見られる", test: (h) => !!h.video },
  { key: "luggage", label: "荷物を預けられる", test: (h) => !!h.luggage },
  { key: "noon", label: "12時まで部屋にいられる", test: (h) => h.checkOut === "12:00" },
  { key: "bath", label: "大浴場がある", test: (h) => !!h.bath },
];
const MAX_PICK = 3;
/** 広告枠は、この数の宿の後に置く（絞り込みで少なくなったときは最後） */
const AD_AFTER = 4;

/** 並べ替わる動きをつける。対応していないブラウザ・動きを減らす設定では、そのまま切り替える */
function morph(update: () => void) {
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } };
  if (!doc.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return update();
  // 途中で次の操作が入ると中断として失敗扱いになるが、表示は最新になるので問題ない
  doc.startViewTransition(() => flushSync(update)).finished.catch(() => undefined);
}

function Tower({ rooms }: { rooms: number }) {
  const n = Math.round(rooms / 10);
  const cols = 5;
  const rows = Math.ceil(n / cols);
  const w = cols * 9 + 7;
  const h = rows * 11 + 9;
  return (
    <svg className={s.tower} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <rect width={w} height={h} rx="3" />
      {Array.from({ length: n }, (_, i) => (
        <rect key={i} className={s.window} x={5 + (i % cols) * 9} y={6 + Math.floor(i / cols) * 11} width="6" height="7" rx="1" style={{ "--i": (i * 7) % n } as CSSProperties} />
      ))}
    </svg>
  );
}

export function HotelFinder({ children }: { /** 広告枠 */ children: ReactNode }) {
  const [on, setOn] = useState<string[]>([]);
  const [picks, setPicks] = useState<string[]>([]);
  const list = useRef<HTMLUListElement>(null);

  const shown = HOTELS.filter((h) => FILTERS.every((f) => !on.includes(f.key) || f.test(h)));
  const picked = HOTELS.filter((h) => picks.includes(h.id));

  // 画面に入ったカードから、窓の明かりをつける
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.setAttribute("data-seen", "");
          io.unobserve(e.target);
        }),
      { threshold: 0.25 },
    );
    list.current?.querySelectorAll(`.${s.hotel}:not([data-seen])`).forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [on]);

  const toggle = (key: string) =>
    morph(() =>
      setOn((v) => {
        if (v.includes(key)) return v.filter((k) => k !== key);
        // 「みなとみらい側」と「横浜駅側」は、どちらか片方だけ
        const other = key === "yokohama" ? "minatomirai" : key === "minatomirai" ? "yokohama" : "";
        return [...v.filter((k) => k !== other), key];
      }),
    );
  const pick = (id: string) => setPicks((v) => (v.includes(id) ? v.filter((x) => x !== id) : v.length < MAX_PICK ? [...v, id] : v));

  const cards = shown.map((h) => {
    const isPicked = picks.includes(h.id);
    return (
      <li key={h.id} id={`h-${h.id}`} className={s.hotel} style={{ viewTransitionName: `hotel-${h.id}` } as CSSProperties}>
        {h.video && (
          <figure className={s.film}>
            {/* 公式の動画を、YouTube の埋め込み機能でそのまま出す（画像を取り出して使わない） */}
            <iframe src={`https://www.youtube-nocookie.com/embed/${h.video.id}?rel=0&playsinline=1`} title={`${h.name}の公式動画（${h.video.shows}）`} loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
            <figcaption>
              公式動画：{h.video.shows}（{h.video.by}）
            </figcaption>
          </figure>
        )}
        {h.cg && (
          <figure className={s.film}>
            <span className={s.cgTag}>イメージCG</span>
            {/* eslint-disable-next-line @next/next/no-img-element -- 2サイズの webp を用意済みで、変換の必要がない */}
            <img src={`/blog/k-arena-hotels/${h.cg.file}-800.webp`} srcSet={`/blog/k-arena-hotels/${h.cg.file}-800.webp 800w, /blog/k-arena-hotels/${h.cg.file}-1200.webp 1200w`} sizes="(min-width: 1160px) 550px, (min-width: 1000px) 47vw, 95vw" width={1200} height={675} loading="lazy" decoding="async" alt={`${h.name}の外観のイメージCG。${h.cg.shows}`} />
            <figcaption>編集部が作った外観のCG。実際の写真ではありません</figcaption>
          </figure>
        )}
        <div className={s.sky}>
          <span className={s.no}>{h.no}</span>
          <Tower rooms={h.rooms} />
        </div>
        <div className={s.info}>
          <p className={s.side}>{SIDE_LABEL[h.side]}</p>
          <h3 className={s.name}>{h.name}</h3>
          <p className={s.dist}>
            会場から直線で<b>約{distance(h)}</b>m
          </p>
          <span className={s.bar} aria-hidden="true">
            <i style={{ "--d": distance(h) / 1000 } as CSSProperties} />
          </span>
          <p className={s.point}>{h.point}</p>
          <dl className={s.facts}>
            <div>
              <dt>駅から</dt>
              <dd>{h.station}</dd>
            </div>
            <div>
              <dt>時間</dt>
              <dd>
                {h.checkIn}〜翌{h.checkOut}
              </dd>
            </div>
            {h.luggage && (
              <div>
                <dt>荷物</dt>
                <dd>{h.luggage}</dd>
              </div>
            )}
            {h.bath && (
              <div>
                <dt>大浴場</dt>
                <dd>{h.bath}</dd>
              </div>
            )}
          </dl>
          <p className={s.actions}>
            <button type="button" aria-pressed={isPicked} disabled={!isPicked && picks.length >= MAX_PICK} onClick={() => pick(h.id)} aria-label={`${h.name}を比べる`}>
              {isPicked ? "比較中" : picks.length >= MAX_PICK ? `比べるのは${MAX_PICK}軒まで` : "比べる"}
            </button>
            {isPicked && <a href="#compare">比較表を見る</a>}
          </p>
        </div>
      </li>
    );
  });
  return (
    <div className={s.finder}>
      <div className={s.chips} role="group" aria-label="条件で絞り込む">
        {FILTERS.map((f) => (
          <button key={f.key} type="button" aria-pressed={on.includes(f.key)} onClick={() => toggle(f.key)}>
            {f.label}
          </button>
        ))}
      </div>
      <p className={s.count} role="status">
        <b>{shown.length}</b>軒を会場から近い順に表示中
        {on.length > 0 && (
          <button type="button" onClick={() => morph(() => setOn([]))}>
            条件をはずす
          </button>
        )}
      </p>

      {picked.length > 0 && (
        <section id="compare" className={s.compare} aria-label="選んだ宿の比較">
          <div className={s.scroll} role="region" aria-label="比較表（横にスクロールできます）" tabIndex={0}>
            <table>
              <thead>
                <tr>
                  <td />
                  {picked.map((h) => (
                    <th key={h.id} scope="col">
                      {h.name}
                      <button type="button" onClick={() => pick(h.id)} aria-label={`${h.name}を比較からはずす`}>
                        はずす
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(
                  [
                    ["会場から（直線）", (h) => `約${distance(h)}m`],
                    ["駅から", (h) => h.station],
                    ["チェックイン", (h) => `${h.checkIn}〜`],
                    ["チェックアウト", (h) => `〜${h.checkOut}`],
                    ["荷物", (h) => h.luggage ?? "記載を見つけられず"],
                    ["大浴場", (h) => h.bath ?? "記載を見つけられず"],
                    ["部屋数", (h) => `${h.rooms}室`],
                  ] as [string, (h: Hotel) => string][]
                ).map(([label, get]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    {picked.map((h) => (
                      <td key={h.id}>{get(h)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {shown.length === 0 && <p className={s.empty}>この条件がすべてそろう宿は、15軒の中にありませんでした。条件を1つはずしてみてください。</p>}
      <ul className={s.list} ref={list}>
        {/* 広告枠は key を固定して置き直さない（置き直すと、表示の計測が二重になる） */}
        {[...cards.slice(0, AD_AFTER), <li key="ad" className={s.adSlot}>{children}</li>, ...cards.slice(AD_AFTER)]}
      </ul>
    </div>
  );
}
