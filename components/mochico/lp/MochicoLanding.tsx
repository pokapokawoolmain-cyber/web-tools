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
import { ShareStory } from "./story/ShareStory";
import { StepsStory } from "./story/StepsStory";
import { GoodsArt, type GoodsArtKind } from "./story/GoodsArt";
import { LpEnhancer } from "./LpEnhancer";
import { CtaLink } from "./CtaLink";
import s from "./lp.module.css";
import sc from "./story/scenes.module.css";

const ROOT_ID = "mochico-lp";
/** ToolBoxJP ブログの Mochico ガイド記事（app/blog/_components/mochico と同じカテゴリ） */
const GUIDES = BLOG_POSTS.filter((p) => p.category === "推し活・グッズ管理");

/** 使い方のイメージ（実装済みの機能だけ） */
const CASES: {
  tag: string;
  title: string;
  body: string;
  art: GoodsArtKind;
  tone: string;
}[] = [
  {
    tag: "物販の列で",
    title: "買ったその場で「取得済み」に",
    body: "長い物販の列でも片手で操作。並んでいる間に一覧を見て、まだ持っていないグッズだけを確認。",
    art: "light",
    tone: "lav",
  },
  {
    tag: "通販と会場で",
    title: "同じものを二度買わない",
    body: "通販で買ったものも会場で買ったものも、同じリストで管理。注文の前に写真で確認できるから、うっかり重複を防げます。",
    art: "stand",
    tone: "sky",
  },
  {
    tag: "コレクションに",
    title: "ランダムグッズの集まり具合も",
    body: "缶バッジやトレカの種類を1つずつ登録しておけば、どれが揃っていてどれがまだかがすぐ分かります。",
    art: "badge",
    tone: "pink",
  },
];
/** 最後の場面でマスコットのまわりを回るグッズ */
const ORBIT: GoodsArtKind[] = [
  "badge",
  "stand",
  "light",
  "card",
  "towel",
  "key",
];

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
        {!appEnabled && (
          <p className={`${s.container} ${s.ctaNote}`}>
            Mochicoアプリは現在公開準備中です。公開までもう少しお待ちください。
          </p>
        )}
      </section>

      {/* ---------- Scene 04: リストはみんなで。持ってるものは、自分だけ。 ---------- */}
      <section aria-labelledby="share-title" data-companion="share">
        <ShareStory />
      </section>

      {/* ---------- 使い方のイメージ（買い忘れ・重複購入を防ぐ） ---------- */}
      <section
        className={sc.cases}
        aria-labelledby="cases-title"
        data-companion="idle"
      >
        <div className={s.container}>
          <header data-reveal="">
            <p className={sc.sceneTag}>使い方のイメージ</p>
            <h2 id="cases-title" className={sc.bigH2}>
              <span className={sc.line}>買い忘れも、</span>
              <span className={sc.line}>重複買いも、防ぐ。</span>
            </h2>
          </header>
          <div className={sc.caseList}>
            {CASES.map((c) => (
              <article key={c.tag} className={sc.case} data-reveal="">
                <span
                  className={`${sc.caseArt} ${sc[`tone-${c.tone}`]}`}
                  aria-hidden="true"
                >
                  <GoodsArt kind={c.art} id={`case-${c.art}`} />
                </span>
                <div>
                  <span className={sc.caseTag}>{c.tag}</span>
                  <h3 className={sc.caseTitle}>{c.title}</h3>
                  <p className={sc.caseBody}>{c.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Scene 05: はじめ方（実画面つき） ---------- */}
      <section
        id="how"
        className={sc.how}
        aria-labelledby="how-title"
        data-companion="idle"
      >
        <div className={s.container}>
          <header className={sc.howHead} data-reveal="">
            <p className={sc.sceneTag}>はじめ方</p>
            <h2 id="how-title" className={sc.bigH2}>
              <span className={sc.line}>はじめ方は、</span>
              <span className={sc.line}>3ステップ。</span>
            </h2>
            <p className={sc.howLead}>
              アプリのダウンロードは不要。ブラウザで開いて、メールに届くコードでログインするだけ。
            </p>
          </header>
          <StepsStory />
        </div>
      </section>

      {/* ---------- ガイド記事（ToolBoxJP ブログ） ---------- */}
      {GUIDES.length > 0 && (
        <section
          className={sc.guidesSec}
          aria-labelledby="guides-title"
          data-companion="idle"
        >
          <div className={s.container}>
            <header data-reveal="">
              <p className={sc.sceneTag}>推しグッズ管理のガイド</p>
              <h2 id="guides-title" className={sc.midH2}>
                グッズ管理のコツも、まとめました。
              </h2>
              <p className={sc.howLead}>
                物販前の買い物リスト、重複買いの防ぎ方、友達との共有まで。ToolBoxJPのブログで紹介しています。
              </p>
            </header>
            <ul className={sc.guides} data-reveal="">
              {GUIDES.map((g, i) => (
                <li key={g.slug}>
                  <Link href={`/blog/${g.slug}`} className={sc.guide}>
                    <span className={sc.guideNo} aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={sc.guideTitle}>{g.title}</span>
                    <span className={sc.guideDesc}>{g.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ---------- FAQ ---------- */}
      <section
        className={sc.faqSec}
        aria-labelledby="faq-title"
        data-companion="idle"
      >
        <div className={`${s.container} ${sc.faqWrap}`}>
          <header data-reveal="">
            <p className={sc.sceneTag}>よくある質問</p>
            <h2 id="faq-title" className={sc.midH2}>
              Mochicoについての質問
            </h2>
          </header>
          <div className={sc.faq}>
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Scene 05 後半: 次の推し活から、モチコと。 ---------- */}
      <section
        className={sc.final}
        aria-labelledby="final-title"
        data-companion="hide"
      >
        <div className={sc.orbit} aria-hidden="true">
          {ORBIT.map((k, i) => (
            <span key={k} className={`${sc.orbitItem} ${sc[`o${i}`]}`}>
              <span className={sc.orbitInner}>
                <GoodsArt kind={k} id={`o-${k}`} />
              </span>
            </span>
          ))}
          <span className={sc.orbitMascot}>
            <Mascot size={88} />
          </span>
        </div>
        <div className={`${s.container} ${sc.finalBody}`}>
          <h2 id="final-title" className={sc.finalH2}>
            <span className={sc.line}>次の推し活から、</span>
            <span className={sc.line}>モチコと。</span>
          </h2>
          <p className={sc.finalLead}>{BRAND.catch}</p>
          <div className={sc.finalCta}>
            <PrimaryCta appEnabled={appEnabled} placement="final" />
          </div>
          {!appEnabled && (
            <p className={sc.finalNote}>
              公開の準備ができしだい、このページからご利用いただけます。
            </p>
          )}
          <p className={sc.legal}>
            Mochicoは ToolBoxJP が提供するサービスです。
            <br />
            <a href="/mochico/terms">利用規約</a>　
            <a href="/mochico/privacy">プライバシーポリシー</a>
          </p>
        </div>
      </section>

      <LpEnhancer rootId={ROOT_ID} />
      <AdFreeGuard />
    </div>
  );
}
