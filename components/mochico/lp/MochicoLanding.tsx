// ============================================================
// Mochico 公開 LP（サーバーコンポーネント。主要な内容は JS なしで読める）
//   2026-12 刷新：最初の画面で触れるデモ → 場面ごとのミニ画面 → 共有の見え方比較
//                → 購入予定の合計 → はじめ方（みんなのリスト）→ ガイド記事 → FAQ → 最後の CTA
//   クライアント側で動くのは Demos（触れるデモ）と LpMotion（表示演出・下部バー）だけ。
//   載せるのは実装済みの機能だけ。料金の表記はしない（現行どおり）。
// ============================================================
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BRAND } from "@/lib/mochico/content";
import { LP_DICT } from "@/lib/mochico/i18n/lp";
import { LOCALE_HTML_LANG, type Locale } from "@/lib/mochico/i18n/locales";
import { LangSuggest, LangSwitcher } from "../LangSwitcher";
import { BLOG_POSTS } from "@/data/blog-posts";
import { Mascot } from "../Mascot";
import { GoodsArt, type GoodsArtKind } from "./GoodsArt";
import { AdFreeGuard } from "@/components/analytics/AdFreeGuard";
import { BadgeDemo, CountdownDemo, FilterDemo, HeroDemo, PlannerDemo, ShareDemo } from "./Demos";
import { LpMotion } from "./LpMotion";
import { CtaLink } from "./CtaLink";
import s from "./landing.module.css";

const ROOT_ID = "mochico-lp";
/** ToolBoxJP ブログの Mochico ガイド記事（app/blog/_components/mochico と同じカテゴリ） */
const GUIDES = BLOG_POSTS.filter((p) => p.category === "推し活・グッズ管理");


/** 最後の面でまわりに浮かぶグッズ（位置は % ） */
const ORBIT: { kind: GoodsArtKind; x: number; y: number }[] = [
  { kind: "badge", x: 8, y: 16 },
  { kind: "stand", x: 84, y: 12 },
  { kind: "light", x: 4, y: 68 },
  { kind: "card", x: 90, y: 62 },
  { kind: "towel", x: 16, y: 86 },
  { kind: "key", x: 78, y: 84 },
];

function PrimaryCta({ placement, label }: { placement: "hero" | "final"; label: string }) {
  return (
    <CtaLink placement={placement} className={s.cta}>
      {label}
      <ArrowRight size={20} strokeWidth={3} aria-hidden="true" />
    </CtaLink>
  );
}

function Marquee({ words, alt }: { words: string[]; alt?: boolean }) {
  const items = [...words, ...words];
  return (
    <div className={`${s.mq} ${alt ? s.mqAlt : ""}`}>
      <div className={s.mqIn}>
        {items.map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </div>
    </div>
  );
}

/** locale を省くと日本語（/mochico）。ほかの言語は /mochico?lang=… （middleware が /mochico/l/<lang> を返す） */
export function MochicoLanding({ locale = "ja" }: { locale?: Locale }) {
  const t = LP_DICT[locale];
  const ja = locale === "ja";
  return (
    <div id={ROOT_ID} className={s.lp} lang={LOCALE_HTML_LANG[locale]}>
      <LangSuggest current={locale} basePath="/mochico" />
      {/* ---------- ヒーロー：最初の画面で触れる ---------- */}
      <section className={s.hero} aria-labelledby="mochico-hero-title" data-hero="" data-name={t.names.hero}>
        <div className={`${s.wrap} ${s.hgrid}`}>
          <div>
            <div className={`${s.brand} ${s.rise}`}>
              <Mascot size={40} float={false} />
              Mochico {ja && <small>{BRAND.kana}</small>}
            </div>
            <LangSwitcher current={locale} basePath="/mochico" tone="lp" className={`${s.rise} mb-3`} />
            <span className={`${s.tag} ${s.rise}`} style={{ animationDelay: ".08s" }}>
              {t.tag}
            </span>
            <h1 id="mochico-hero-title" className={`${s.h1} ${s.rise}`} style={{ animationDelay: ".16s" }}>
              <span>
                {t.h1[0]}
                <em className={s.mark}>{t.h1[1]}</em>
              </span>
              <span>{t.h1[2]}</span>
            </h1>
            <p className={`${s.lead} ${s.rise}`} style={{ animationDelay: ".24s" }}>
              {t.lead}
            </p>
            <div className={`${s.ctaRow} ${s.rise}`} style={{ animationDelay: ".32s" }}>
              <PrimaryCta placement="hero" label={t.cta} />
              <a href="#scenes" className={s.ghost}>
                {t.howTo}
              </a>
            </div>
            <ul className={`${s.facts} ${s.rise}`} style={{ animationDelay: ".4s" }}>
              {t.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          <div className={s.rise} style={{ animationDelay: ".2s" }}>
            <HeroDemo t={t.demos} />
          </div>
        </div>
      </section>

      <div className={s.mqs} aria-hidden="true">
        <Marquee words={t.marquee1} />
        <Marquee words={t.marquee2} alt />
      </div>

      {/* ---------- こんな場面で ---------- */}
      <section id="scenes" className={s.band} aria-labelledby="scenes-title" data-name={t.names.scenes}>
        <div className={s.wrap}>
          <header data-reveal="">
            <span className={s.tag}>{t.scenes.tag}</span>
            <h2 id="scenes-title" className={s.h2}>
              {t.scenes.h2.map((w) => (
                <span key={w} className={s.nw}>
                  {w}
                </span>
              ))}
            </h2>
            <p className={s.note}>{t.scenes.note}</p>
          </header>
          <div className={s.scenes}>
            {t.scenes.items.map((it, i) => (
              <article key={it.tag} className={s.scene} data-reveal="">
                <div className={s.sceneText}>
                  <span className={s.no} aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={s.tag}>{it.tag}</span>
                  <h3>
                    {it.h3[0]}
                    <br />
                    {it.h3[1]}
                  </h3>
                  <p>{it.p}</p>
                </div>
                <div className={s.panel} style={{ background: ["var(--lav)", "var(--pink)", "var(--sky)"][i] }}>
                  {i === 0 ? <FilterDemo t={t.demos} /> : i === 1 ? <BadgeDemo t={t.demos} /> : <CountdownDemo t={t.demos} />}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 友達と共有 ---------- */}
      <section className={`${s.band} ${s.share}`} aria-labelledby="share-title" data-name={t.names.share}>
        <div className={s.wrap}>
          <header data-reveal="">
            <span className={s.tag}>{t.share.tag}</span>
            <h2 id="share-title" className={s.h2}>
              <span className={s.nw}>{t.share.h2[0]}</span>
              <br />
              <span className={s.nw}>{t.share.h2[1]}</span>
              <span className={s.nw}>{t.share.h2[2]}</span>
            </h2>
            <p className={s.lead}>{t.share.lead}</p>
          </header>
          <ShareDemo t={t.demos} />
        </div>
      </section>

      {/* ---------- 当日までのチェック ---------- */}
      <section className={s.band} aria-labelledby="plan-title" data-name={t.names.plan}>
        <div className={`${s.wrap} ${s.planGrid}`}>
          <div data-reveal="">
            <span className={s.tag}>{t.plan.tag}</span>
            <h2 id="plan-title" className={`${s.h2} ${s.h2m}`}>
              <span className={s.nw}>{t.plan.h2[0]}</span>
              <br />
              <span className={s.nw}>{t.plan.h2[1]}</span>
            </h2>
            <p className={s.lead}>{t.plan.lead}</p>
            <p className={s.note}>{t.plan.note}</p>
          </div>
          <PlannerDemo t={t.demos} />
        </div>
      </section>

      {/* ---------- はじめ方 ---------- */}
      <section id="how" className={`${s.band} ${s.start}`} aria-labelledby="how-title" data-name={t.names.how}>
        <div className={s.wrap}>
          <header data-reveal="">
            <span className={s.tag}>{t.how.tag}</span>
            <h2 id="how-title" className={s.h2}>
              <span className={s.nw}>{t.how.h2[0]}</span>
              <br />
              <span className={s.nw}>{t.how.h2[1]}</span>
            </h2>
            <p className={s.lead}>{t.how.lead}</p>
          </header>
          <div className={s.two}>
            {[t.how.copy, t.how.join].map((o, i) => (
              <div key={o.k} className={s.opt} data-reveal="">
                <span className={i === 0 ? s.k : `${s.k} ${s.kJoin}`}>{o.k}</span>
                <h3>{o.h3}</h3>
                <p>{o.p}</p>
                <ul>
                  {o.li.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className={s.note} data-reveal="">
            {t.how.note}
          </p>
          <ol className={s.steps}>
            {t.how.steps.map((st) => (
              <li key={st.h3} className={s.step} data-reveal="">
                <h3>{st.h3}</h3>
                <p>{st.p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- ガイド記事（ToolBoxJP ブログ） ---------- */}
      {/* ガイド記事は日本語のみなので、日本語版だけに出す */}
      {ja && GUIDES.length > 0 && (
        <section className={s.band} aria-labelledby="guides-title" data-name="ガイド記事">
          <div className={s.wrap}>
            <header data-reveal="">
              <span className={s.tag}>推しグッズ管理のガイド</span>
              <h2 id="guides-title" className={`${s.h2} ${s.h2m}`}>
                グッズ管理のコツも、まとめました。
              </h2>
              <p className={s.lead}>物販前の買い物リスト、重複買いの防ぎ方、友達との共有まで。ToolBoxJPのブログで紹介しています。</p>
            </header>
            <ul className={s.guides} data-reveal="">
              {GUIDES.map((g, i) => (
                <li key={g.slug}>
                  <Link href={`/blog/${g.slug}`} className={s.guide}>
                    <span className={s.guideNo} aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={s.guideTitle}>{g.title}</span>
                    <span className={s.guideDesc}>{g.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ---------- FAQ（構造化データと同じ文面） ---------- */}
      <section className={`${s.band} ${s.start}`} aria-labelledby="faq-title" data-name={t.names.faq}>
        <div className={s.wrap}>
          <header data-reveal="">
            <span className={s.tag}>{t.faqTag}</span>
            <h2 id="faq-title" className={`${s.h2} ${s.h2m}`}>
              {t.faqTitle}
            </h2>
          </header>
          <div className={s.faq}>
            {t.faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 最後の CTA ---------- */}
      <section className={s.final} aria-labelledby="final-title" data-final="" data-name={t.names.final}>
        <div className={s.orbit} aria-hidden="true">
          {ORBIT.map((o, i) => (
            <span key={o.kind} style={{ left: `${o.x}%`, top: `${o.y}%`, animationDelay: `${-i * 1.1}s`, ["--rot" as string]: i % 2 ? "8deg" : "-8deg" }}>
              <GoodsArt kind={o.kind} id={`orbit-${o.kind}`} />
            </span>
          ))}
        </div>
        <div className={`${s.wrap} ${s.finalBody}`}>
          <div className={s.finalMascot}>
            <Mascot size={108} />
          </div>
          <h2 id="final-title" className={s.h2}>
            <span className={s.nw}>{t.final.h2[0]}</span>
            <br />
            <span className={s.nw}>{t.final.h2[1]}</span>
          </h2>
          <p className={s.lead}>{t.brand.catch}</p>
          <PrimaryCta placement="final" label={t.cta} />
          <p className={s.legal}>
            {t.final.legal}
            <br />
            <a href="/mochico/terms" hrefLang="ja">
              {t.final.terms}
            </a>
            <a href="/mochico/privacy" hrefLang="ja">
              {t.final.privacy}
            </a>
            {t.final.legalNote && <small>{t.final.legalNote}</small>}
          </p>
        </div>
      </section>

      <LpMotion rootId={ROOT_ID} labels={t.dock} />
      <AdFreeGuard />
    </div>
  );
}
