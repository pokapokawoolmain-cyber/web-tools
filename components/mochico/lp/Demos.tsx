"use client";
// ============================================================
// LP の触れるデモ（すべて LP 専用のデモデータ。実ユーザーのデータは使わない）
//   HeroDemo     … タップで取得・絞り込み・進捗。そろうと「コンプリート！」
//   FilterDemo   … 「未取得」の絞り込みが自動で切り替わる
//   BadgeDemo    … ランダムグッズの絵柄ごとの所持数と取得率
//   CountdownDemo… 予約締切までの残り（デモの時刻）
//   ShareDemo    … 同じリストでも「持ってる」は人ごとに違う
//   PlannerDemo  … 購入予定の合計（価格未登録は合計に入れない）
//   載せる動きは実装済みの機能だけ。動きを減らす設定では自動の切り替えをしない
// ============================================================
import { useEffect, useRef, useState, type RefObject } from "react";
import { Check, Lock } from "lucide-react";
import { Mascot } from "../Mascot";
import { GoodsArt, type GoodsArtKind } from "./GoodsArt";
import s from "./landing.module.css";
import { fill, LP_DICT, type DemoDict } from "@/lib/mochico/i18n/lp";

const JA = LP_DICT.ja.demos;

const yen = (n: number) => `¥${n.toLocaleString("ja-JP")}`;
const TONE: Record<GoodsArtKind, string> = {
  badge: "var(--pink)",
  stand: "var(--sky)",
  light: "var(--lav)",
  card: "var(--cream)",
  towel: "var(--peach)",
  key: "var(--mint)",
};

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

/** 画面に入っている間だけ、一定間隔で fn を呼ぶ（動きを減らす設定では呼ばない） */
function useVisibleInterval(ref: RefObject<HTMLElement | null>, ms: number, fn: () => void) {
  const reduced = useReducedMotion();
  const fnRef = useRef(fn);
  fnRef.current = fn;
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer);
      if (e.isIntersecting) timer = window.setInterval(() => fnRef.current(), ms);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, [ref, ms, reduced]);
}

/* ============================================================ HERO */
const HERO_GOODS: { id: GoodsArtKind; price: number }[] = [
  { id: "badge", price: 500 },
  { id: "stand", price: 2000 },
  { id: "light", price: 3800 },
  { id: "card", price: 700 },
  { id: "towel", price: 2500 },
  { id: "key", price: 1200 },
];
const SPARKS = ["+1", "♥", "✦", "★", "♪"];

export function HeroDemo({ t = JA }: { t?: DemoDict }) {
  const [owned, setOwned] = useState<Set<string>>(() => new Set(["light", "towel"]));
  const [filter, setFilter] = useState<"all" | "no" | "yes">("all");
  const [touched, setTouched] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const hopRef = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const n = owned.size;
  const pct = Math.round((n / HERO_GOODS.length) * 100);
  const complete = n === HERO_GOODS.length;

  function toggle(id: string, target: HTMLElement) {
    setTouched(true);
    const adding = !owned.has(id);
    setOwned((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    if (!adding || reduced) return;
    const hop = hopRef.current;
    if (hop) {
      hop.classList.remove(s.hop);
      void hop.offsetWidth;
      hop.classList.add(s.hop);
    }
    const stage = stageRef.current;
    if (!stage) return;
    const r = target.getBoundingClientRect();
    const st = stage.getBoundingClientRect();
    SPARKS.forEach((t, i) => {
      const sp = document.createElement("span");
      sp.className = s.spark;
      sp.textContent = t;
      sp.setAttribute("aria-hidden", "true");
      sp.style.left = `${r.left - st.left + r.width / 2 - 8}px`;
      sp.style.top = `${r.top - st.top + r.height / 3}px`;
      sp.style.setProperty("--dx", `${(i - 2) * 22}px`);
      sp.style.animationDelay = `${i * 40}ms`;
      stage.append(sp);
      window.setTimeout(() => sp.remove(), 1100);
    });
  }

  return (
    <div className={s.stage} ref={stageRef}>
      <span className={s.float} style={{ width: 96, height: 96, left: "-2%", top: "4%", background: "var(--pink)", ["--rot" as string]: "-8deg" }} aria-hidden="true">
        <GoodsArt kind="badge" id="hero-f-badge" />
      </span>
      <span className={s.float} style={{ width: 84, height: 84, right: "2%", bottom: "6%", background: "var(--sky)", animationDelay: "-2s", ["--rot" as string]: "10deg" }} aria-hidden="true">
        <GoodsArt kind="stand" id="hero-f-stand" />
      </span>
      <span className={s.heroMascot} ref={hopRef}>
        <Mascot size={90} state={complete ? "happy" : "idle"} />
      </span>
      <div className={s.phone}>
        <div className={s.notch} aria-hidden="true" />
        <div className={s.phHead}>
          <Mascot size={22} float={false} />
          Mochico
        </div>
        <p className={s.phTitle}>
          Mochico Live 2026<span className={s.demoChip}>{t.demo}</span>
        </p>
        <div className={s.prog}>
          <div className={s.progTop}>
            <span aria-live="polite">{fill(t.progress, { n, total: HERO_GOODS.length })}</span>
            <span className={s.pct}>{pct}%</span>
          </div>
          <div className={s.bar} aria-hidden="true">
            <i style={{ width: `${pct}%` }} />
          </div>
        </div>
        <div className={s.chips} role="group" aria-label={t.filter}>
          {(
            [
              ["all", t.all],
              ["no", `${t.notYet} ${HERO_GOODS.length - n}`],
              ["yes", `${t.got} ${n}`],
            ] as const
          ).map(([k, label]) => (
            <button key={k} type="button" className={s.chip} aria-pressed={filter === k} onClick={() => setFilter(k)}>
              {label}
            </button>
          ))}
        </div>
        <div className={s.grid}>
          {HERO_GOODS.map((g) => {
            const on = owned.has(g.id);
            const name = t.goods[g.id];
            if ((filter === "no" && on) || (filter === "yes" && !on)) return null;
            return (
              <button
                key={g.id}
                type="button"
                className={`${s.g} ${on ? s.on : ""}`}
                aria-pressed={on}
                aria-label={`${name} (${on ? t.got : t.notYet})`}
                onClick={(e) => toggle(g.id, e.currentTarget)}
              >
                <span className={s.art} style={{ background: TONE[g.id] }} aria-hidden="true">
                  <GoodsArt kind={g.id} id={`hero-${g.id}`} />
                </span>
                <span className={s.nm}>{name}</span>
                <span className={s.pr}>{yen(g.price)}</span>
                <span className={s.ck} aria-hidden="true">
                  <Check size={14} strokeWidth={4} />
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <span className={`${s.hint} ${touched ? s.hintGone : ""}`} aria-hidden="true">
        {t.hint}
      </span>
      <span className={`${s.done} ${complete ? s.doneShow : ""}`} aria-hidden={!complete}>
        {t.complete}
      </span>
    </div>
  );
}

/* ============================================================ 01 絞り込み */
const FILTER_ROWS: { id: GoodsArtKind; cat: keyof DemoDict["cats"]; owned: boolean }[] = [
  { id: "light", cat: "light", owned: true },
  { id: "towel", cat: "towel", owned: false },
  { id: "stand", cat: "stand", owned: false },
  { id: "card", cat: "random", owned: true },
  { id: "key", cat: "key", owned: true },
];

export function FilterDemo({ t = JA }: { t?: DemoDict }) {
  const ref = useRef<HTMLDivElement>(null);
  const [onlyNo, setOnlyNo] = useState(false);
  useVisibleInterval(ref, 2400, () => setOnlyNo((v) => !v));
  return (
    <div className={s.mini} ref={ref}>
      <div className={s.chips} style={{ margin: "0 0 8px" }} aria-hidden="true">
        <span className={`${s.chip} ${onlyNo ? "" : s.chipOn}`}>{t.all}</span>
        <span className={`${s.chip} ${onlyNo ? s.chipOn : ""}`}>{t.notYet}</span>
      </div>
      {FILTER_ROWS.map((r) => (
        <div key={r.id} className={`${s.row} ${onlyNo && r.owned ? s.rowOut : ""}`}>
          <span className={s.ic} style={{ background: TONE[r.id] }} aria-hidden="true">
            <GoodsArt kind={r.id} id={`filter-${r.id}`} />
          </span>
          <span>
            <b>{t.goods[r.id]}</b>
            <small>{t.cats[r.cat]}</small>
          </span>
          <span className={`${s.st} ${r.owned ? "" : s.stNo}`}>{r.owned ? t.owned : t.notOwned}</span>
        </div>
      ))}
    </div>
  );
}

/* ============================================================ 02 ランダムグッズ */
const BADGE_COLORS = ["#f472b6", "#a78bfa", "#38bdf8", "#34d399", "#fbbf24", "#fb923c"];

export function BadgeDemo({ t = JA }: { t?: DemoDict }) {
  const [qty, setQty] = useState([2, 0, 1, 0, 1, 0]);
  const rate = Math.round((qty.filter(Boolean).length / qty.length) * 100);
  const change = (i: number, d: number) => setQty((q) => q.map((v, j) => (j === i ? Math.max(0, Math.min(9999, v + d)) : v)));
  return (
    <div className={s.mini}>
      <div className={s.badges}>
        {qty.map((v, i) => (
          <div key={i} className={`${s.bd} ${v ? "" : s.bdZero}`}>
            <span className={s.disc} style={{ background: BADGE_COLORS[i] }} aria-hidden="true">
              {i + 1}
            </span>
            <div className={s.cnt}>
              <button type="button" aria-label={fill(t.dec, { n: i + 1 })} onClick={() => change(i, -1)}>
                −
              </button>
              <span aria-label={fill(t.qty, { n: i + 1 })}>{v}</span>
              <button type="button" aria-label={fill(t.inc, { n: i + 1 })} onClick={() => change(i, 1)}>
                ＋
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className={s.rate}>
        <span>{t.rate}</span>
        <span aria-live="polite">
          <b>{rate}</b>%
        </span>
      </div>
    </div>
  );
}

/* ============================================================ 03 締切までの残り */
const START_LEFT = (3 * 24 + 12) * 3600 + 40 * 60;

export function CountdownDemo({ t = JA }: { t?: DemoDict }) {
  const ref = useRef<HTMLDivElement>(null);
  const [left, setLeft] = useState(START_LEFT);
  useVisibleInterval(ref, 900, () => setLeft((v) => (v > 3600 ? v - 60 : START_LEFT)));
  const d = Math.floor(left / 86400);
  const h = Math.floor((left % 86400) / 3600);
  const m = Math.floor((left % 3600) / 60);
  return (
    <div className={s.mini} ref={ref}>
      <div className={s.count} aria-label={fill(t.countdownAria, { d, h, m })} role="img">
        <div>
          <b>{d}</b>
          <small>{t.d}</small>
        </div>
        <div>
          <b>{h}</b>
          <small>{t.h}</small>
        </div>
        <div>
          <b>{String(m).padStart(2, "0")}</b>
          <small>{t.m}</small>
        </div>
      </div>
      <ul className={s.tl}>
        <li>
          <span>{t.reserveStart}</span>
          <span>{t.open}</span>
        </li>
        <li className={s.next}>
          <span>{t.reserveEnd}</span>
          <span>{fill(t.left, { d })}</span>
        </li>
        <li>
          <span>{t.saleStart}</span>
          <span>{t.atVenue}</span>
        </li>
      </ul>
    </div>
  );
}

/* ============================================================ 共有 */
const SHARE_GOODS: { id: GoodsArtKind; name: (t: DemoDict) => string }[] = [
  { id: "light", name: (t) => t.goods.light },
  { id: "towel", name: (t) => t.goods.towelShort },
  { id: "stand", name: (t) => t.goods.standShort },
  { id: "badge", name: (t) => t.goods.badgeShort },
  { id: "card", name: (t) => t.goods.card },
  { id: "key", name: (t) => t.goods.key },
];
const SHARE_USERS = [
  { color: "#a78bfa", owned: ["light", "stand", "key"] },
  { color: "#22d3ee", owned: ["light", "towel", "badge", "card", "key"] },
  { color: "#f472b6", owned: ["badge"] },
];

export function ShareDemo({ t = JA }: { t?: DemoDict }) {
  const ref = useRef<HTMLDivElement>(null);
  const [user, setUser] = useState(0);
  const [picked, setPicked] = useState(false);
  useVisibleInterval(ref, 2600, () => {
    if (!picked) setUser((u) => (u + 1) % SHARE_USERS.length);
  });
  const u = SHARE_USERS[user];
  const uLabel = t.users[user];
  return (
    <div ref={ref}>
      <div className={s.who} role="group" aria-label={t.who}>
        {SHARE_USERS.map((x, i) => (
          <button
            key={x.color}
            type="button"
            aria-pressed={i === user}
            onClick={() => {
              setPicked(true);
              setUser(i);
            }}
          >
            <i style={{ background: x.color }} aria-hidden="true" />
            {fill(t.screen, { name: t.users[i] })}
          </button>
        ))}
      </div>
      <div className={s.shGrid}>
        <ul className={s.list6} aria-label={fill(t.listAria, { name: uLabel, n: u.owned.length })} style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {SHARE_GOODS.map((g) => {
            const on = u.owned.includes(g.id);
            return (
              <li key={g.id} className={`${s.s6} ${on ? s.s6On : ""}`}>
                <span className={s.art} style={{ background: TONE[g.id] }} aria-hidden="true">
                  <GoodsArt kind={g.id} id={`share-${g.id}`} />
                </span>
                <span>
                  {g.name(t)}
                  <span className="sr-only">{on ? ` (${t.owned})` : ""}</span>
                </span>
              </li>
            );
          })}
        </ul>
        <div className={s.lock} data-reveal="">
          <h3>{t.hiddenTitle}</h3>
          <ul>
            <li>
              <Lock size={18} color="#f472b6" strokeWidth={3} aria-hidden="true" />
              {t.hidden[0]}
            </li>
            <li>
              <Lock size={18} color="#f472b6" strokeWidth={3} aria-hidden="true" />
              {t.hidden[1]}
            </li>
            <li>
              <Check size={18} color="#c9b8ff" strokeWidth={3} aria-hidden="true" />
              {t.hidden[2]}
            </li>
            <li>
              <Check size={18} color="#c9b8ff" strokeWidth={3} aria-hidden="true" />
              {t.hidden[3]}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ============================================================ 購入予定 */
const PLAN: { id: GoodsArtKind; name: (t: DemoDict) => string; price: number | null }[] = [
  { id: "light", name: (t) => t.goods.light, price: 3800 },
  { id: "towel", name: (t) => t.goods.towel, price: 2500 },
  { id: "stand", name: (t) => t.goods.stand, price: 2000 },
  { id: "badge", name: (t) => t.goods.badge3, price: 1500 },
  { id: "key", name: (t) => t.goods.venueKey, price: null },
];

export function PlannerDemo({ t = JA }: { t?: DemoDict }) {
  const [pick, setPick] = useState<Set<string>>(() => new Set(["light", "towel"]));
  const reduced = useReducedMotion();
  let sum = 0;
  let na = 0;
  PLAN.forEach((p) => {
    if (!pick.has(p.id)) return;
    if (p.price == null) na++;
    else sum += p.price;
  });
  const [shown, setShown] = useState(sum);
  const shownRef = useRef(sum);
  useEffect(() => {
    if (reduced) {
      shownRef.current = sum;
      setShown(sum);
      return;
    }
    const from = shownRef.current;
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 450);
      const v = Math.round(from + (sum - from) * (1 - Math.pow(1 - k, 3)));
      shownRef.current = v;
      setShown(v);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [sum, reduced]);

  return (
    <div className={s.pl} data-reveal="">
      <div className={s.plSum}>
        <div>
          <small>{t.planTotal}</small>
          <b aria-hidden="true">{yen(shown)}</b>
          <span className="sr-only" aria-live="polite">
            {t.planTotal} {yen(sum)}
          </span>
        </div>
        <div className={s.pts}>
          {fill(t.points, { n: pick.size })}
          {na > 0 && <small style={{ display: "block" }}>{fill(t.unpriced, { n: na })}</small>}
        </div>
      </div>
      {PLAN.map((p) => (
        <button
          key={p.id}
          type="button"
          className={s.pi}
          aria-pressed={pick.has(p.id)}
          onClick={() =>
            setPick((prev) => {
              const next = new Set(prev);
              if (next.has(p.id)) next.delete(p.id);
              else next.add(p.id);
              return next;
            })
          }
        >
          <span className={s.bx} aria-hidden="true">
            <Check size={14} strokeWidth={4} />
          </span>
          <span className={s.ic} style={{ width: 36, height: 36, background: TONE[p.id] }} aria-hidden="true">
            <GoodsArt kind={p.id} id={`plan-${p.id}`} />
          </span>
          <b>{p.name(t)}</b>
          <span className={`${s.yen} ${p.price == null ? s.yenNa : ""}`}>{p.price == null ? t.na : yen(p.price)}</span>
        </button>
      ))}
    </div>
  );
}
