"use client";
// ============================================================
// Scene 01〜03「散らばった“好き”が、モチコに集まる。」
//
//   01 浮かぶグッズ ─ スクロール ─▶ 02 スマホのカードへ整列 ─▶ 03 そのままタップできるデモ
//
// しくみ
//   * スクロール位置から進捗 p（0〜1）を1つだけ求め、位置・回転・大きさ・透明度はすべて p から計算する
//     （セクションごとのタイマーは持たない。逆スクロールでそのまま逆再生される）
//   * 描画は rAF で1フレーム1回。React の再描画はしない（style を直接書く）
//   * 着地点は実際のカード（.thumb）の位置を測って決める。幅・向きが変わったら測り直す
//   * 浮遊グッズとカード内のグッズは同じ SVG。着地した瞬間に入れ替える（同じ位置・同じ大きさ）
//   * 浮遊レイヤーは pointer-events:none。カードは本物の button（着地前は押せない／キーボードで来たら着地位置へ送る）
//   * 動きを減らす設定・JS が動かない場合は、完成した一覧と見出しを静的に並べる
// ============================================================
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check } from "lucide-react";
import { Mascot } from "../../Mascot";
import { GoodsArt, type GoodsArtKind } from "./GoodsArt";
import { ScreenView, type ScreenKind } from "./ScreenViews";
import s from "./story.module.css";

type Tone = "lav" | "pink" | "sky" | "mint" | "peach" | "cream";
interface StoryGoods {
  id: string;
  name: string;
  price: number;
  art: GoodsArtKind;
  tone: Tone;
}

/** デモ用のオリジナルグッズ（実在の作品・人物とは無関係） */
const GOODS: StoryGoods[] = [
  { id: "badge", name: "ランダム缶バッジ", price: 500, art: "badge", tone: "pink" },
  { id: "stand", name: "アクリルスタンド", price: 2000, art: "stand", tone: "sky" },
  { id: "light", name: "ペンライト", price: 3800, art: "light", tone: "lav" },
  { id: "card", name: "トレカ", price: 700, art: "card", tone: "cream" },
  { id: "towel", name: "マフラータオル", price: 2500, art: "towel", tone: "peach" },
  { id: "key", name: "アクキー", price: 1200, art: "key", tone: "mint" },
];
const INITIAL_OWNED = ["light", "towel"];

/** デモのあと、同じスマホが Mochico 本体の画面に切り替わる場面（グッズと取得状況はデモと同じ） */
const SCREENS: { tag: string; title: [string, string]; body: string; kind: ScreenKind; anim: "fade" | "up" | "slide" }[] = [
  {
    tag: "03 ─ 絞り込み",
    title: ["まだのものだけ、", "さっと確認。"],
    body: "「未取得」で絞り込めば、持っていないグッズだけに。",
    kind: "filter",
    anim: "fade",
  },
  {
    tag: "04 ─ 共有",
    title: ["送るだけで、", "仲間と共有。"],
    body: "共有URLを送れば、仲間も同じリストを使えます。",
    kind: "share",
    anim: "up",
  },
  {
    tag: "05 ─ マイイベント",
    title: ["ライブごとに、", "まとめて。"],
    body: "イベントごとに、取得数と進み具合がひと目で。",
    kind: "events",
    anim: "slide",
  },
];
/** 固定して通過する距離（svh 単位）。CSS の .story の高さと合わせる */
const RUN = { introM: 150, introD: 130, hold: 60, screen: 70 } as const;

const yen = (n: number) => `¥${n.toLocaleString("ja-JP")}`;
const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
/** a〜b の区間での進み具合（0〜1） */
const span = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/** タイムライン（p の区間） */
const T = {
  copy1Out: [0.02, 0.12],
  copy2In: [0.1, 0.22],
  copy2Out: [0.8, 0.86],
  copy3In: [0.86, 0.94],
  phone: [0.04, 0.34],
  deep: [0.04, 0.18],
  flyStart: 0.1,
  flyStagger: 0.035,
  flyDur: 0.48,
  land: 0.78,
  reveal: [0.78, 0.9],
} as const;
/** 浮遊中の傾き（度）と大きさ。着地で 0° / 1 倍になる */
const TILT = [-14, 12, -20, 9, -8, 16];
const SCALE_DESKTOP = [1.55, 1.75, 1.4, 1.6, 1.5, 1.3];
const SCALE_MOBILE = [0.78, 0.86, 0.74, 0.8, 0.82, 0.72];

export function GoodsStory({ cta, secondary }: { cta: ReactNode; secondary?: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [owned, setOwned] = useState<Set<string>>(() => new Set(INITIAL_OWNED));
  const hopRef = useRef<HTMLSpanElement>(null);
  const count = owned.size;
  const pct = Math.round((count / GOODS.length) * 100);

  function toggle(id: string) {
    setOwned((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    // 取得にしたときだけ、マスコットが小さく跳ねる（連続タップでも邪魔しない短い動き）
    if (!owned.has(id)) {
      const el = hopRef.current;
      if (el) {
        el.classList.remove(s.hop);
        void el.offsetWidth;
        el.classList.add(s.hop);
      }
    }
  }

  // ---------- スクロール演出のエンジン（共通の進捗 p から全要素を計算） ----------
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches || root.dataset.motion !== "on") {
      root.dataset.motion = "static";
      return;
    }
    const q = <E extends Element>(sel: string) => Array.from(root.querySelectorAll<E>(sel));
    const stage = root.querySelector<HTMLElement>("[data-stage]")!;
    const phone = root.querySelector<HTMLElement>("[data-phone]")!;
    const grid = root.querySelector<HTMLElement>("[data-grid]")!;
    const deep = root.querySelector<HTMLElement>("[data-deep]")!;
    const copies = q<HTMLElement>("[data-copy]");
    const flyers = q<HTMLElement>("[data-flyer]");
    const thumbs = q<HTMLElement>("[data-thumb]");

    const screens = q<HTMLElement>("[data-screen]");
    type Layout = {
      mobile: boolean;
      phoneDy: number;
      pin: number;
      /** 1svh の px・Scene 01〜03 の距離・実画面の開始位置・1場面の距離（px） */
      svh: number;
      intro: number;
      sStart: number;
      sLen: number;
      fly: { dx: number; dy: number; s0: number }[];
    };
    let L: Layout | null = null;
    let lastP = -1e9;
    let landed: boolean | null = null;
    let frame = 0;

    const measure = () => {
      const mobile = stage.clientWidth < 768;
      // 測る前に演出の変形を外す（素の位置を基準にする）
      phone.style.transform = "none";
      flyers.forEach((f) => (f.style.transform = "none"));
      const st = stage.getBoundingClientRect();
      // スマホ：Scene 01 では見出しの下にあるスマホを、Scene 02 で見出しのすぐ下まで上げる
      let phoneDy = 0;
      if (mobile) {
        const head = Math.max(...copies.slice(1).map((c) => c.offsetHeight));
        const copyTop = copies[1].getBoundingClientRect().top - st.top;
        const top = phone.getBoundingClientRect().top - st.top;
        phoneDy = Math.min(0, copyTop + head + 18 - top);
      }
      phone.style.transform = `translate3d(0, ${phoneDy}px, 0)`;
      const fly = flyers.map((f, i) => {
        const t = thumbs[i].getBoundingClientRect();
        // 浮遊グッズの大きさを着地先のカードとぴったり同じにする
        f.style.width = `${t.width}px`;
        f.style.height = `${t.height}px`;
        const fr = f.getBoundingClientRect();
        return {
          dx: t.left - fr.left,
          dy: t.top - fr.top,
          s0: (mobile ? SCALE_MOBILE : SCALE_DESKTOP)[i],
        };
      });
      const pin = root.offsetHeight - stage.offsetHeight;
      const svh = (stage.offsetHeight + (parseFloat(getComputedStyle(stage).top) || 0)) / 100;
      const intro = (mobile ? RUN.introM : RUN.introD) * svh;
      L = { mobile, phoneDy, pin, fly, svh, intro, sStart: intro + RUN.hold * svh, sLen: RUN.screen * svh };
      lastP = -1e9;
      landed = null;
      render();
    };

    const progress = () => {
      if (!L || L.pin <= 0) return 0;
      const top = root.getBoundingClientRect().top;
      const stickyTop = parseFloat(getComputedStyle(stage).top) || 0;
      return clamp01((stickyTop - top) / L.pin);
    };

    const render = () => {
      frame = 0;
      if (!L) return;
      const px = progress() * L.pin;
      if (Math.abs(px - lastP) < 0.5) return;
      lastP = px;
      const p = Math.min(1, px / L.intro);
      // 実画面の場面ごとの切り替わり（0〜1）
      const raw = SCREENS.map((_, k) => span(px, L!.sStart + k * L!.sLen, L!.sStart + (k + 0.4) * L!.sLen));
      const sc = raw.map(easeInOut);
      // 見出しは重ねない：前の見出しが消えてから次の見出しが出る
      const outOf = (k: number) => 1 - easeOut(span(raw[k] ?? 0, 0, 0.45));
      const inOf = (k: number) => easeOut(span(raw[k], 0.55, 1));

      // 見出しの入れ替え（01 → 02 → 03）
      const c1 = 1 - easeOut(span(p, T.copy1Out[0], T.copy1Out[1]));
      const c2 = easeOut(span(p, T.copy2In[0], T.copy2In[1])) * (1 - span(p, T.copy2Out[0], T.copy2Out[1]));
      const c3 = easeOut(span(p, T.copy3In[0], T.copy3In[1])) * outOf(0);
      const cs = SCREENS.map((_, k) => inOf(k) * outOf(k + 1));
      [c1, c2, c3, ...cs].forEach((o, i) => {
        const el = copies[i];
        el.style.opacity = String(o);
        el.style.transform = `translate3d(0, ${(1 - o) * (i === 0 ? -18 : 18)}px, 0)`;
        // 見えていない見出しのボタン・リンクは押せない・フォーカスできないようにする
        const hidden = o < 0.05;
        if ((el.dataset.hidden === "true") !== hidden) {
          el.dataset.hidden = String(hidden);
          if (hidden) el.setAttribute("inert", "");
          else el.removeAttribute("inert");
        }
      });

      // 背景：アイボリー → 深い紫
      deep.style.opacity = String(easeInOut(span(p, T.deep[0], T.deep[1])));

      // スマホの位置（スマホ幅のみ上へ移動）
      const ph = easeInOut(span(p, T.phone[0], T.phone[1]));
      phone.style.transform = `translate3d(0, ${L.phoneDy * ph}px, 0)`;

      // グッズ：傾いて浮遊 → 近づきながら傾き・大きさが整う → カードに収まる
      L.fly.forEach((f, i) => {
        const t = easeInOut(span(p, T.flyStart + i * T.flyStagger, T.flyStart + i * T.flyStagger + T.flyDur));
        // スマホの移動が終わる前に着地しないよう、着地先は「移動後」の位置。移動中の分は差し引く
        const phoneLag = L!.phoneDy * (1 - ph);
        const x = f.dx * t;
        const y = (f.dy - phoneLag) * t;
        const rot = TILT[i] * (1 - t);
        const sc = f.s0 + (1 - f.s0) * t;
        const el = flyers[i];
        el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg) scale(${sc})`;
        el.style.setProperty("--amp", String(1 - t));
        thumbs[i].style.setProperty("--fill", String(t));
      });

      const isLanded = p >= T.land;
      if (isLanded !== landed) {
        landed = isLanded;
        root.dataset.landed = String(isLanded);
        // 着地前のカードはタップ・フォーカスの対象にしない（透明なカードがタップを奪わない）
        grid.style.pointerEvents = isLanded ? "" : "none";
      }
      grid.style.setProperty("--reveal", String(easeOut(span(p, T.reveal[0], T.reveal[1]))));

      // 画面の切り替え（--v: 0〜1。出方は CSS が layer の種類ごとに決める）
      // 絞り込みは「前の一覧が消えてから、絞り込んだ一覧が出る」（2つの一覧を重ねない）
      grid.style.opacity = String(1 - Math.min(1, raw[0] * 2));
      screens.forEach((el, k) => {
        el.style.setProperty("--v", String(sc[k]));
        el.style.visibility = sc[k] > 0.001 ? "visible" : "hidden";
      });
      // 実画面が出ている間は、下のデモのカードを押せない・フォーカスできないようにする
      const covered = sc[0] > 0.02;
      if ((grid.dataset.covered === "true") !== covered) {
        grid.dataset.covered = String(covered);
        if (covered) grid.setAttribute("inert", "");
        else grid.removeAttribute("inert");
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    // キーボードでカードに来たら、一覧が完成した位置までスクロールする（フォーカスで迷子にしない）
    const onFocusIn = (e: FocusEvent) => {
      if (!L || landed) return;
      if (!(e.target as HTMLElement).closest("[data-grid]")) return;
      const top = window.scrollY + root.getBoundingClientRect().top;
      const stickyTop = parseFloat(getComputedStyle(stage).top) || 0;
      window.scrollTo({ top: top - stickyTop + L.intro * 0.96, behavior: "auto" });
    };

    // 幅・向きの変化だけで測り直す（アドレスバーの伸縮による高さの変化では測り直さない）
    let lastW = 0;
    let measureFrame = 0;
    const ro = new ResizeObserver(() => {
      const w = stage.clientWidth;
      if (w === lastW && L) return;
      lastW = w;
      cancelAnimationFrame(measureFrame);
      measureFrame = requestAnimationFrame(measure);
    });
    ro.observe(stage);

    // 画面外では浮遊アニメーションを止める
    const io = new IntersectionObserver(([e]) => {
      root.dataset.offscreen = String(!e.isIntersecting);
    });
    io.observe(root);

    const onReduced = () => {
      if (reduced.matches) {
        root.dataset.motion = "static";
        cleanup();
      }
    };

    window.addEventListener("scroll", schedule, { passive: true });
    root.addEventListener("focusin", onFocusIn);
    reduced.addEventListener("change", onReduced);
    // フォントの読み込みで見出しの高さが変わるので、読み込み後にもう一度測る
    document.fonts?.ready.then(() => {
      if (L) measure();
    });
    measure();
    root.dataset.ready = "true";

    function cleanup() {
      window.removeEventListener("scroll", schedule);
      root!.removeEventListener("focusin", onFocusIn);
      reduced.removeEventListener("change", onReduced);
      ro.disconnect();
      io.disconnect();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(measureFrame);
      L = null;
    }
    return cleanup;
  }, []);

  return (
    <div ref={rootRef} className={s.story} data-motion="off" suppressHydrationWarning>
      {/* JS より先に「動きあり」の初期配置にしておく（読み込み直後のちらつきを防ぐ）。
          4秒以内に演出が始まらなければ、静的な配置に戻す（説明とボタンは必ず使える） */}
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){try{var r=document.currentScript.parentNode;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;r.setAttribute("data-motion","on");setTimeout(function(){if(r.getAttribute("data-ready")!=="true")r.setAttribute("data-motion","static")},4000)}catch(e){}})();`,
        }}
      />
      <div className={s.stage} data-stage="">
        <div className={s.deep} data-deep="" aria-hidden="true" />
        <div className={s.glow} aria-hidden="true" />

        <div className={s.layout}>
          {/* ---------- 見出し（3場面分。HTML として常に読める） ---------- */}
          <div className={s.copyCol}>
            <div className={`${s.copy} ${s.copy1}`} data-copy="">
              <p className={s.wordmark}>
                <Mascot size={36} float={false} />
                <span>
                  Mochico <small>モチコ</small>
                </span>
              </p>
              <p className={s.kicker}>推しグッズ管理アプリ</p>
              <h1 id="mochico-hero-title" className={s.h1}>
                推しグッズ、
                <br />
                ぜんぶここに。
              </h1>
              <p className={s.sub}>
                ライブも、通販も、コレクションも。
                <br />
                好きなものを、見やすく管理。
              </p>
              <div className={s.ctas}>
                {cta}
                {secondary}
              </div>
            </div>

            <div className={`${s.copy} ${s.copyDark}`} data-copy="">
              <p className={s.scene}>01 ─ 一覧</p>
              <h2 className={s.h2}>
                好きが増えても、
                <br />
                すっきり。
              </h2>
              <p className={s.subDark}>写真・名前・価格をカードに。イベントごとに、ひと目で。</p>
            </div>

            <div className={`${s.copy} ${s.copyDark}`} data-copy="">
              <p className={s.scene}>02 ─ 記録</p>
              <h2 id="demo-title" className={s.h2}>
                持ってる、を
                <br />
                タップ。
              </h2>
              <p className={s.subDark}>タップで取得済み。もう一度タップで元どおり。</p>
              <p className={s.demoNote}>このデモは保存されません</p>
            </div>

            {SCREENS.map((sc) => (
              <div key={sc.kind} className={`${s.copy} ${s.copyDark}`} data-copy="">
                <p className={s.scene}>{sc.tag}</p>
                <h2 className={s.h2}>
                  {sc.title[0]}
                  <br />
                  {sc.title[1]}
                </h2>
                <p className={s.subDark}>{sc.body}</p>
                <div className={s.staticShot} aria-hidden="true">
                  <div className={s.staticScreen}>
                    <ScreenView kind={sc.kind} goods={GOODS} owned={owned} idp={`st-${sc.kind}`} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ---------- スマートフォン（イベント画面の再現・操作できるデモ） ---------- */}
          <div className={s.phoneCol}>
            <div className={s.phone} data-phone="">
              <div className={s.screen}>
                <span className={s.notch} aria-hidden="true" />
                <div className={s.appBar}>
                  <span className={s.appIcon} ref={hopRef}>
                    <Mascot size={18} float={false} />
                  </span>
                  Mochico
                </div>
                <div className={s.appBody}>
                  <p className={s.evTitle}>
                    Mochico Live 2026 <small>デモ</small>
                  </p>
                  <div className={s.progress}>
                    <div className={s.progressRow}>
                      <span className={s.progressNum} aria-live="polite">
                        {count} <span>/ {GOODS.length} 取得</span>
                      </span>
                      <span className={s.progressPct}>{pct}%</span>
                    </div>
                    <div
                      className={s.bar}
                      role="progressbar"
                      aria-valuemin={0}
                      aria-valuemax={GOODS.length}
                      aria-valuenow={count}
                      aria-label={`デモの取得状況 ${count} / ${GOODS.length}`}
                    >
                      <div className={s.barFill} style={{ transform: `scaleX(${count / GOODS.length})` }} />
                    </div>
                  </div>
                  <div className={s.chips} aria-hidden="true">
                    <span data-on="true">すべて {GOODS.length}</span>
                    <span>未取得 {GOODS.length - count}</span>
                    <span>取得済み {count}</span>
                  </div>
                  <div className={s.grid} data-grid="" role="group" aria-label="デモのグッズ一覧（タップで取得済み・未取得を切り替え。保存されません）">
                    {GOODS.map((g) => {
                      const on = owned.has(g.id);
                      return (
                        <button
                          key={g.id}
                          type="button"
                          className={s.card}
                          data-owned={on}
                          aria-pressed={on}
                          aria-label={`${g.name}、${yen(g.price)}、${on ? "取得済み" : "未取得"}`}
                          onClick={() => toggle(g.id)}
                        >
                          <span className={`${s.thumb} ${s[`tone-${g.tone}`]}`} data-thumb="">
                            <span className={s.thumbArt}>
                              <GoodsArt kind={g.art} id={`c-${g.id}`} />
                            </span>
                            <span className={s.badge}>
                              {on ? <Check size={11} strokeWidth={3.5} aria-hidden="true" /> : <i aria-hidden="true" />}
                              {on ? "取得済み" : "未取得"}
                            </span>
                          </span>
                          <span className={s.meta}>
                            <span className={s.name}>{g.name}</span>
                            <span className={s.price}>{yen(g.price)}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                {SCREENS.map((sc, k) => (
                  <div key={sc.kind} className={`${s.layer} ${s[`layer-${sc.anim}`]}`} data-screen={k} aria-hidden="true">
                    <ScreenView kind={sc.kind} goods={GOODS} owned={owned} idp={`l-${sc.kind}`} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ---------- 浮遊するグッズ（演出専用。タップを受けない） ---------- */}
        <div className={s.flyLayer} aria-hidden="true">
          {GOODS.map((g, i) => (
            <span key={g.id} className={`${s.flyer} ${s[`f${i}`]}`} data-flyer="">
              <span className={s.flyInner}>
                <GoodsArt kind={g.art} id={`f-${g.id}`} />
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
