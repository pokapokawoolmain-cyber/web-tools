"use client";
// ============================================================
// Scene 04「リストはみんなで。持ってるものは、自分だけ。」
//
//   1つのリスト ─ スクロール ─▶ 2人のスマホに分かれる（同じリスト）─▶ それぞれ別々に「持ってる」が付く
//
//   * 説明用のイメージ（実際の Mochico では他人の取得状況は表示されない）。図全体を1つの画像として読み上げる
//   * 「自分のチェックが相手に伝わる」ように見せない：チェックは各スマホの中でその場に付くだけで、
//     スマホの間を移動するものは描かない。2台の間には「見えない」の鍵を置く
//   * 進捗 p から位置・透明度を計算（useStickyProgress）。動きを減らす設定・JS 不可では完成形を表示
// ============================================================
import { useRef } from "react";
import { Check, Link2, Lock } from "lucide-react";
import { Mascot } from "../../Mascot";
import type { MascotColor } from "../../palette";
import { GoodsArt, type GoodsArtKind } from "./GoodsArt";
import {
  MOTION_BOOT_SCRIPT,
  easeInOut,
  easeOut,
  makePut,
  r1,
  r3,
  span,
  useStickyProgress,
} from "./useStickyProgress";
import s from "./scenes.module.css";

const LIST: { id: string; art: GoodsArtKind; tone: string }[] = [
  { id: "badge", art: "badge", tone: "pink" },
  { id: "stand", art: "stand", tone: "sky" },
  { id: "light", art: "light", tone: "lav" },
  { id: "card", art: "card", tone: "cream" },
  { id: "towel", art: "towel", tone: "peach" },
  { id: "key", art: "key", tone: "mint" },
];
/** 2人の「持ってる」（説明用の例）。チェックが付く順番もそれぞれ別 */
const PEOPLE: {
  id: string;
  label: string;
  color: MascotColor;
  owned: string[];
}[] = [
  {
    id: "a",
    label: "あなた",
    color: "purple",
    owned: ["light", "towel", "card"],
  },
  {
    id: "b",
    label: "友だち",
    color: "cyan",
    owned: ["badge", "key", "stand", "light", "card"],
  },
];

const T = {
  split: [0.12, 0.5],
  labels: [0.34, 0.5],
  line2: [0.52, 0.64],
  checks: [0.56, 0.86],
  lock: [0.6, 0.74],
} as const;

export function ShareStory() {
  const rootRef = useRef<HTMLDivElement>(null);

  useStickyProgress(rootRef, (root) => {
    const phones = Array.from(
      root.querySelectorAll<HTMLElement>("[data-sphone]"),
    );
    const labels = Array.from(
      root.querySelectorAll<HTMLElement>("[data-slabel]"),
    );
    const line2 = root.querySelector<HTMLElement>("[data-line2]")!;
    const lock = root.querySelector<HTMLElement>("[data-lock]")!;
    const bracket = root.querySelector<HTMLElement>("[data-bracket]")!;
    const checks = phones.map((ph) =>
      Array.from(ph.querySelectorAll<HTMLElement>("[data-check]")),
    );
    const counts = phones.map((ph) =>
      ph.querySelector<HTMLElement>("[data-count]")!,
    );
    let dx: number[] = [0, 0];
    let put = makePut();

    return {
      measure(stage) {
        put = makePut();
        phones.forEach((p) => (p.style.transform = "none"));
        const st = stage.getBoundingClientRect();
        const cx = st.left + st.width / 2;
        dx = phones.map((p) => {
          const r = p.getBoundingClientRect();
          return cx - (r.left + r.width / 2);
        });
      },
      render(p) {
        // 1台に重なったリスト → 左右に分かれる（重なっている間は同じ見た目なので1台に見える）
        const t = easeInOut(span(p, T.split[0], T.split[1]));
        phones.forEach((ph, i) => {
          const rot = (i === 0 ? -3 : 3) * t;
          put(ph, "transform", `translate3d(${r1(dx[i] * (1 - t))}px, 0, 0) rotate(${r3(rot)}deg) scale(${r3(1.06 - 0.06 * t)})`);
        });
        put(bracket, "transform", `scaleX(${r3(t)})`);
        put(bracket, "opacity", String(r3(t)));
        const lb = easeOut(span(p, T.labels[0], T.labels[1]));
        labels.forEach((l) => {
          put(l, "opacity", String(r3(lb)));
          put(l, "transform", `translate3d(0, ${r1((1 - lb) * 8)}px, 0)`);
        });
        const l2 = easeOut(span(p, T.line2[0], T.line2[1]));
        put(line2, "opacity", String(r3(l2)));
        put(line2, "transform", `translate3d(0, ${r1((1 - l2) * 14)}px, 0)`);
        const lk = easeOut(span(p, T.lock[0], T.lock[1]));
        put(lock, "opacity", String(r3(lk)));
        put(lock, "transform", `translate(-50%, -50%) scale(${r3(0.6 + 0.4 * lk)})`);
        // チェックはその場で1つずつ付く（人ごとに別のタイミング）
        const [c0, c1] = T.checks;
        checks.forEach((list, i) => {
          let n = 0;
          list.forEach((el, k) => {
            const a =
              c0 +
              ((c1 - c0 - 0.08) * k) / Math.max(1, list.length - 1) +
              (i === 1 ? 0.02 : 0);
            const v = easeOut(span(p, a, a + 0.08));
            put(el, "--c", String(r3(v)));
            if (v > 0.5) n++;
          });
          const txt = String(n);
          if (counts[i].textContent !== txt) counts[i].textContent = txt;
        });
      },
    };
  });

  return (
    <div
      ref={rootRef}
      className={s.share}
      data-motion="off"
      suppressHydrationWarning
    >
      <script dangerouslySetInnerHTML={{ __html: MOTION_BOOT_SCRIPT }} />
      <div className={s.shareTrack} data-track="">
        <div className={s.shareStage} data-stage="">
          <div className={s.shareInner}>
            <header className={s.shareCopy}>
              <p className={s.sceneTag}>共有しても</p>
              <h2 id="share-title" className={s.bigH2}>
                <span className={s.line}>リストはみんなで。</span>
                <span className={s.line} data-line2="">
                  <span className={s.nb}>持ってるものは、</span>
                <span className={s.nb}>自分だけ。</span>
                </span>
              </h2>
            </header>

            <figure className={s.shareFig}>
              <div
                className={s.pair}
                role="img"
                aria-label="説明用のイメージ：同じグッズリストを2人がそれぞれのスマートフォンで使っている。持っているグッズのチェックは、あなたは3つ、友だちは5つで、互いには見えない。"
              >
                <span className={s.sameList} aria-hidden="true">
                  <Link2 size={14} strokeWidth={2.6} />
                  同じ共有リスト
                </span>
                <span
                  className={s.bracket}
                  data-bracket=""
                  aria-hidden="true"
                />
                {PEOPLE.map((u) => {
                  const owned = new Set(u.owned);
                  return (
                    <div key={u.id} className={s.sideCol} aria-hidden="true">
                      <span className={s.who} data-slabel="">
                        <Mascot size={26} color={u.color} float={false} />
                        {u.label}の画面
                      </span>
                      <div className={s.mini} data-sphone="">
                        <div className={s.miniScreen}>
                          <span className={s.miniNotch} />
                          <p className={s.miniTitle}>Mochico Live 2026</p>
                          <p className={s.miniCount}>
                            <span data-count="">{u.owned.length}</span> /{" "}
                            {LIST.length} 持ってる
                          </p>
                          <div className={s.miniGrid}>
                            {LIST.map((g) => (
                              <span
                                key={g.id}
                                className={`${s.miniCard} ${s[`tone-${g.tone}`]}`}
                                data-on={owned.has(g.id)}
                              >
                                <GoodsArt
                                  kind={g.art}
                                  id={`s${u.id}-${g.id}`}
                                />
                                {owned.has(g.id) && (
                                  <span className={s.miniCheck} data-check="">
                                    <Check size={11} strokeWidth={4} />
                                  </span>
                                )}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
                <span className={s.lock} data-lock="" aria-hidden="true">
                  <Lock size={14} strokeWidth={2.6} />
                  <span>お互いに見えない</span>
                </span>
              </div>
              <figcaption className={s.shareNote}>
                ※
                説明のため2人の画面を並べたイメージです。実際のMochicoでは、自分以外の人の「持ってる」は表示されません。
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
      <div className={s.shareAfter}>
        <p className={s.shareLead}>
          1つのリストを仲間と使えます。グッズを追加・修正できるのは作った人だけで、変更はみんなのリストにそのまま反映。
          <strong>「持ってる」は一人ひとり別々</strong>
          で、相手にも、リストを作った人にも見えません。
        </p>
      </div>
    </div>
  );
}
