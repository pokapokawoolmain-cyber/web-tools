// ============================================================
// Mochico 公開 LP（サーバーコンポーネント。主要な内容は JS なしで読める）
//   クライアント側で動くのは「デモ2つ」と「演出（LpEnhancer）」だけ。
// ============================================================
import Link from "next/link";
import { BRAND, FAQ } from "@/lib/mochico/content";
import { BLOG_POSTS } from "@/data/blog-posts";
import { Mascot } from "../Mascot";
import { GoodsStory } from "./story/GoodsStory";
import { AdFreeGuard } from "./AdFreeGuard";
import { ShareDemo } from "./ShareDemo";
import { LpEnhancer } from "./LpEnhancer";
import { CtaLink } from "./CtaLink";
import s from "./lp.module.css";

const ROOT_ID = "mochico-lp";
/** ToolBoxJP ブログの Mochico ガイド記事（app/blog/_components/mochico と同じカテゴリ） */
const GUIDES = BLOG_POSTS.filter((p) => p.category === "推し活・グッズ管理");

/** アプリ本体が公開されている環境だけ「はじめる」を有効にする（未公開の本番で壊れた入口へ誘導しない） */
function PrimaryCta({
  appEnabled,
  placement,
  compact = false,
}: {
  appEnabled: boolean;
  placement: "hero" | "final";
  compact?: boolean;
}) {
  if (appEnabled) {
    // 通常のページ遷移にする（アプリ側で計測・広告を止める処理を確実に効かせるため）
    return (
      <CtaLink placement={placement} className={s.cta}>
        Mochicoをはじめる
      </CtaLink>
    );
  }
  return (
    <span className={s.ctaSoon} aria-label="Mochicoアプリは近日公開予定です">
      アプリは近日公開
      {!compact && <span aria-hidden="true">・</span>}
      {!compact && <span style={{ fontWeight: 700 }}>準備中</span>}
    </span>
  );
}

export function MochicoLanding({ appEnabled }: { appEnabled: boolean }) {
  return (
    <div id={ROOT_ID} className={s.lp}>
      {/* ---------- Scene 01〜03: 浮かぶグッズ → 一覧へ整列 → タップで記録 ---------- */}
      <section aria-labelledby="mochico-hero-title" data-companion="hide">
        <GoodsStory
          cta={<PrimaryCta appEnabled={appEnabled} placement="hero" />}
          secondary={
            <a href="#how" className={s.ghost}>
              使い方を見る
            </a>
          }
        />
        {!appEnabled && <p className={`${s.container} ${s.ctaNote}`}>Mochicoアプリは現在公開準備中です。公開までもう少しお待ちください。</p>}
      </section>

      {/* ---------- 04 共有 ---------- */}
      <section className={`${s.section} ${s.shareBg}`} aria-labelledby="share-title" data-companion="share">
        <div className={s.container}>
          <header className={s.center} data-reveal="">
            <p className={s.eyebrow}>推しグッズを共有</p>
            <h2 id="share-title" className={s.h2}>
              リストはみんなで。
              <span className={s.catchLine}>持ってるものは、自分だけ。</span>
            </h2>
            <p className={s.lead}>
              誰かが作ったグッズリストを、仲間と同じように使えます。グッズの一覧は1つを共有し、人数分コピーはしません。だから作った人がグッズを追加・修正すると、みんなのリストにもそのまま反映されます。
            </p>
          </header>
          <div data-reveal="">
            <ShareDemo />
          </div>
        </div>
      </section>

      {/* ---------- 05 重複購入を防ぐ / 利用シーン ---------- */}
      <section className={s.section} aria-labelledby="cases-title" data-companion="idle">
        <div className={s.container}>
          <header data-reveal="">
            <p className={s.eyebrow}>使い方のイメージ</p>
            <h2 id="cases-title" className={s.h2}>
              買い忘れも、
              <br />
              グッズの重複購入も防ぐ。
            </h2>
          </header>
          <div className={s.cases}>
            <article className={s.case} data-reveal="">
              <span className={s.caseTag}>物販の列で</span>
              <h3>買ったその場で「取得済み」に</h3>
              <p>長い物販の列でも片手で操作できます。並んでいる間に一覧を見て、まだ持っていないグッズだけを確認。</p>
            </article>
            <article className={s.case} data-reveal="">
              <span className={s.caseTag}>通販と会場で</span>
              <h3>同じものを二度買わない</h3>
              <p>通販で買ったものも会場で買ったものも、同じリストで管理。注文の前に写真で確認できるから、うっかり重複を防げます。</p>
            </article>
            <article className={s.case} data-reveal="">
              <span className={s.caseTag}>コレクションに</span>
              <h3>ランダムグッズの集まり具合も</h3>
              <p>缶バッジやトレカなどの種類を1つずつ登録しておけば、どれが揃っていてどれがまだかがすぐ分かります。</p>
            </article>
          </div>
        </div>
      </section>

      {/* ---------- 06 実画面 ---------- */}
      <section className={s.section} style={{ paddingTop: 0 }} aria-labelledby="shots-title" data-companion="idle">
        <div className={s.container}>
          <header className={s.center} data-reveal="">
            <p className={s.eyebrow}>Mochicoの実画面</p>
            <h2 id="shots-title" className={s.h2}>スマートフォンで、気持ちよく。</h2>
          </header>
          <div className={s.shots}>
            <figure className={s.shot}>
              {/* eslint-disable-next-line @next/next/no-img-element -- 静的な小さい WebP（遅延読込） */}
              <img src="/mochico/shots/event.webp" alt="イベント画面。グッズが写真つきで2列に並び、取得数とパーセントが表示されている" width={390} height={780} loading="lazy" decoding="async" />
              <figcaption>イベントのグッズ一覧</figcaption>
            </figure>
            <figure className={s.shot}>
              {/* eslint-disable-next-line @next/next/no-img-element -- 静的な小さい WebP（遅延読込） */}
              <img src="/mochico/shots/share.webp" alt="共有シート。共有URLのコピーと、共有の停止ができる" width={390} height={780} loading="lazy" decoding="async" />
              <figcaption>リストの共有</figcaption>
            </figure>
            <figure className={s.shot}>
              {/* eslint-disable-next-line @next/next/no-img-element -- 静的な小さい WebP（遅延読込） */}
              <img src="/mochico/shots/events.webp" alt="マイイベント画面。イベントごとに取得数と進み具合が表示されている" width={390} height={780} loading="lazy" decoding="async" />
              <figcaption>マイイベント</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ---------- 07 使い方 ---------- */}
      <section id="how" className={s.section} style={{ paddingTop: 0, scrollMarginTop: 64 }} aria-labelledby="how-title" data-companion="idle">
        <div className={s.container}>
          <header className={s.center} data-reveal="">
            <p className={s.eyebrow}>使い方</p>
            <h2 id="how-title" className={s.h2}>はじめ方は、3ステップ。</h2>
          </header>
          <ol className={s.steps}>
            <li data-reveal="">
              <h3>イベントをつくる</h3>
              <p>ライブやイベントの名前と日付を入れるだけ。共有されたリストがあれば、「自分の管理に追加」でもOK。</p>
            </li>
            <li data-reveal="">
              <h3>グッズを登録する</h3>
              <p>写真・名前・価格を入れて登録。「保存して続けて追加」で、物販のラインナップをどんどん入力できます。</p>
            </li>
            <li data-reveal="">
              <h3>持ってるをタップ</h3>
              <p>手に入れたらタップ。取得数とパーセントで、コンプリートまでの距離がひと目で分かります。</p>
            </li>
          </ol>
        </div>
      </section>

      {/* ---------- 07.5 ガイド記事（ToolBoxJP ブログ） ---------- */}
      {GUIDES.length > 0 && (
        <section className={s.section} style={{ paddingTop: 0 }} aria-labelledby="guides-title" data-companion="idle">
          <div className={s.container}>
            <header className={s.center} data-reveal="">
              <p className={s.eyebrow}>推しグッズ管理のガイド</p>
              <h2 id="guides-title" className={s.h2}>
                グッズ管理のコツも、
                <br />
                まとめました。
              </h2>
              <p className={s.lead}>物販前の買い物リスト、重複買いの防ぎ方、友達との共有まで。ToolBoxJPのブログで紹介しています。</p>
            </header>
            <ul className={s.guides} data-reveal="">
              {GUIDES.map((g) => (
                <li key={g.slug}>
                  <Link href={`/blog/${g.slug}`} className={s.guide}>
                    <span className={s.guideTitle}>{g.title}</span>
                    <span className={s.guideDesc}>{g.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ---------- 08 FAQ ---------- */}
      <section className={`${s.section} ${s.shareBg}`} aria-labelledby="faq-title" data-companion="idle">
        <div className={s.container}>
          <header className={s.center} data-reveal="">
            <p className={s.eyebrow}>よくある質問</p>
            <h2 id="faq-title" className={s.h2}>Mochicoについての質問</h2>
          </header>
          <div className={s.faq}>
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 09 Final CTA ---------- */}
      <section className={s.final} aria-labelledby="final-title" data-companion="hide">
        <div className={s.container}>
          <div className={s.finalMascot}>
            <Mascot size={90} />
          </div>
          <h2 id="final-title" className={s.h2}>
            推しグッズ、
            <br />
            見やすく管理しよう。
          </h2>
          <p className={s.lead}>{BRAND.catch}</p>
          <div style={{ marginTop: 28, display: "flex", justifyContent: "center" }}>
            <PrimaryCta appEnabled={appEnabled} placement="final" />
          </div>
          {!appEnabled && <p className={s.ctaNote}>公開の準備ができしだい、このページからご利用いただけます。</p>}
          <p className={s.legal}>
            Mochicoは ToolBoxJP が提供するサービスです。
            <br />
            <a href="/mochico/terms">利用規約</a>　<a href="/mochico/privacy">プライバシーポリシー</a>
          </p>
        </div>
      </section>

      <LpEnhancer rootId={ROOT_ID} />
      <AdFreeGuard />
    </div>
  );
}
