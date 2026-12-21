// ============================================================
// Mochico 公開 LP（サーバーコンポーネント。主要な内容は JS なしで読める）
//   2026-12 刷新：最初の画面で触れるデモ → 場面ごとのミニ画面 → 共有の見え方比較
//                → 購入予定の合計 → はじめ方（みんなのリスト）→ ガイド記事 → FAQ → 最後の CTA
//   クライアント側で動くのは Demos（触れるデモ）と LpMotion（表示演出・下部バー）だけ。
//   載せるのは実装済みの機能だけ。料金の表記はしない（現行どおり）。
// ============================================================
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BRAND, FAQ } from "@/lib/mochico/content";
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

const MARQUEE_1 = ["物販の列で", "通販の注文前に", "缶バッジの集まり具合", "友達とリスト共有", "締切まであと何日", "ホーム画面に追加"];
const MARQUEE_2 = ["買ったら、タップ", "持ってるものは、自分だけ", "重複買いしない", "写真つきで一覧", "いくら持っていくか先に分かる"];

/** 最後の面でまわりに浮かぶグッズ（位置は % ） */
const ORBIT: { kind: GoodsArtKind; x: number; y: number }[] = [
  { kind: "badge", x: 8, y: 16 },
  { kind: "stand", x: 84, y: 12 },
  { kind: "light", x: 4, y: 68 },
  { kind: "card", x: 90, y: 62 },
  { kind: "towel", x: 16, y: 86 },
  { kind: "key", x: 78, y: 84 },
];

function PrimaryCta({ placement }: { placement: "hero" | "final" }) {
  return (
    <CtaLink placement={placement} className={s.cta}>
      Mochicoをはじめる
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

export function MochicoLanding() {
  return (
    <div id={ROOT_ID} className={s.lp}>
      {/* ---------- ヒーロー：最初の画面で触れる ---------- */}
      <section className={s.hero} aria-labelledby="mochico-hero-title" data-hero="" data-name="グッズを記録">
        <div className={`${s.wrap} ${s.hgrid}`}>
          <div>
            <div className={`${s.brand} ${s.rise}`}>
              <Mascot size={40} float={false} />
              Mochico <small>{BRAND.kana}</small>
            </div>
            <span className={`${s.tag} ${s.rise}`} style={{ animationDelay: ".08s" }}>
              推しグッズ管理アプリ
            </span>
            <h1 id="mochico-hero-title" className={`${s.h1} ${s.rise}`} style={{ animationDelay: ".16s" }}>
              <span>
                買ったら、<em className={s.mark}>タップ。</em>
              </span>
              <span>それだけ。</span>
            </h1>
            <p className={`${s.lead} ${s.rise}`} style={{ animationDelay: ".24s" }}>
              ライブ・イベントのグッズを写真つきで一覧に。持っているものはタップで記録。物販の列でも、通販の前でも、もう迷わない。
            </p>
            <div className={`${s.ctaRow} ${s.rise}`} style={{ animationDelay: ".32s" }}>
              <PrimaryCta placement="hero" />
              <a href="#scenes" className={s.ghost}>
                使い方を見る
              </a>
            </div>
            <ul className={`${s.facts} ${s.rise}`} style={{ animationDelay: ".4s" }}>
              <li>アプリのダウンロード不要</li>
              <li>メールに届くコードでログイン</li>
              <li>iPhone・Android・パソコン</li>
            </ul>
          </div>
          <div className={s.rise} style={{ animationDelay: ".2s" }}>
            <HeroDemo />
          </div>
        </div>
      </section>

      <div className={s.mqs} aria-hidden="true">
        <Marquee words={MARQUEE_1} />
        <Marquee words={MARQUEE_2} alt />
      </div>

      {/* ---------- こんな場面で ---------- */}
      <section id="scenes" className={s.band} aria-labelledby="scenes-title" data-name="こんな場面で">
        <div className={s.wrap}>
          <header data-reveal="">
            <span className={s.tag}>こんな場面で</span>
            <h2 id="scenes-title" className={s.h2}>
              <span className={s.nw}>買い忘れも、</span>
              <span className={s.nw}>重複買いも、</span>
              <span className={s.nw}>もうしない。</span>
            </h2>
            <p className={s.note}>画面はデモです。</p>
          </header>
          <div className={s.scenes}>
            <article className={s.scene} data-reveal="">
              <div className={s.sceneText}>
                <span className={s.no} aria-hidden="true">
                  01
                </span>
                <span className={s.tag}>物販の列で</span>
                <h3>
                  まだ持っていないものだけ、
                  <br />
                  さっと確認。
                </h3>
                <p>「未取得」で絞り込めば、買うべきグッズだけが残ります。片手で操作できるから、長い列でも慌てません。</p>
              </div>
              <div className={s.panel} style={{ background: "var(--lav)" }}>
                <FilterDemo />
              </div>
            </article>
            <article className={s.scene} data-reveal="">
              <div className={s.sceneText}>
                <span className={s.no} aria-hidden="true">
                  02
                </span>
                <span className={s.tag}>ランダムグッズに</span>
                <h3>
                  缶バッジもトレカも、
                  <br />
                  絵柄ごとに何個あるか。
                </h3>
                <p>ランダム商品は絵柄ごとに所持数を記録。そろった割合もすぐ分かるので、あと何種類かがひと目で分かります。＋と−を押してみてください。</p>
              </div>
              <div className={s.panel} style={{ background: "var(--pink)" }}>
                <BadgeDemo />
              </div>
            </article>
            <article className={s.scene} data-reveal="">
              <div className={s.sceneText}>
                <span className={s.no} aria-hidden="true">
                  03
                </span>
                <span className={s.tag}>予約と販売の日程</span>
                <h3>
                  締切まで、
                  <br />
                  あと何日か。
                </h3>
                <p>予約開始・予約締切・販売開始を登録しておけば、締切までの残りを表示。「気づいたら締切が過ぎていた」を防ぎます。</p>
              </div>
              <div className={s.panel} style={{ background: "var(--sky)" }}>
                <CountdownDemo />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ---------- 友達と共有 ---------- */}
      <section className={`${s.band} ${s.share}`} aria-labelledby="share-title" data-name="友達と共有">
        <div className={s.wrap}>
          <header data-reveal="">
            <span className={s.tag}>友達と共有</span>
            <h2 id="share-title" className={s.h2}>
              <span className={s.nw}>リストはみんなで。</span>
              <br />
              <span className={s.nw}>持ってるものは、</span>
              <span className={s.nw}>自分だけ。</span>
            </h2>
            <p className={s.lead}>
              共有URLを送れば、友達も同じグッズ一覧を使えます。でも「持ってる」のチェックは一人ひとり別々。名前を押して、同じリストの見え方を比べてみてください。
            </p>
          </header>
          <ShareDemo />
        </div>
      </section>

      {/* ---------- 当日までのチェック ---------- */}
      <section className={s.band} aria-labelledby="plan-title" data-name="当日までのチェック">
        <div className={`${s.wrap} ${s.planGrid}`}>
          <div data-reveal="">
            <span className={s.tag}>当日までのチェック</span>
            <h2 id="plan-title" className={`${s.h2} ${s.h2m}`}>
              <span className={s.nw}>いくら持っていけば</span>
              <br />
              <span className={s.nw}>いいか、先に分かる。</span>
            </h2>
            <p className={s.lead}>
              買う予定のグッズを選ぶと、必要な金額と点数をその場で合計。価格がまだ分からないグッズは合計に入れず、「価格未登録」として分けて表示します。
            </p>
            <p className={s.note}>開催までの日数や、カレンダーへの追加もここから。</p>
          </div>
          <PlannerDemo />
        </div>
      </section>

      {/* ---------- はじめ方 ---------- */}
      <section id="how" className={`${s.band} ${s.start}`} aria-labelledby="how-title" data-name="はじめ方">
        <div className={s.wrap}>
          <header data-reveal="">
            <span className={s.tag}>はじめ方</span>
            <h2 id="how-title" className={s.h2}>
              <span className={s.nw}>ゼロから作らなくても、</span>
              <br />
              <span className={s.nw}>始められる。</span>
            </h2>
            <p className={s.lead}>「みんなのリスト」には、グッズがすでに入ったリストがあります。使い方は2通り。</p>
          </header>
          <div className={s.two}>
            <div className={s.opt} data-reveal="">
              <span className={s.k}>コピーして使う</span>
              <h3>自分専用のリストに</h3>
              <p>新しいリストを自分のものとして作ります。</p>
              <ul>
                <li>グッズの追加・削除・価格の修正が自由</li>
                <li>元のリストがあとで更新されても反映されない</li>
                <li>やめるときはリストを削除</li>
              </ul>
            </div>
            <div className={s.opt} data-reveal="">
              <span className={`${s.k} ${s.kJoin}`}>参加して使う</span>
              <h3>公式のリストに参加</h3>
              <p>Mochico 公式アカウントのリストを一緒に使います。</p>
              <ul>
                <li>価格の訂正や追加グッズが自動で反映</li>
                <li>グッズの追加・修正はできない</li>
                <li>やめるときはリストから抜けるだけ</li>
              </ul>
            </div>
          </div>
          <p className={s.note} data-reveal="">
            どちらも「持ってる」のチェックと購入予定が使えて、あなたのチェックは他の人には見えません。
          </p>
          <ol className={s.steps}>
            <li className={s.step} data-reveal="">
              <h3>ブラウザで開く</h3>
              <p>アプリのダウンロードは不要。ホーム画面に追加すれば、次からアイコンで開けます。</p>
            </li>
            <li className={s.step} data-reveal="">
              <h3>メールのコードでログイン</h3>
              <p>届いた6桁のコードを入れるだけ。パスワードを覚える必要はありません。</p>
            </li>
            <li className={s.step} data-reveal="">
              <h3>グッズを並べて、タップ</h3>
              <p>写真を撮って登録するか、みんなのリストから選んで、買ったらタップ。</p>
            </li>
          </ol>
        </div>
      </section>

      {/* ---------- ガイド記事（ToolBoxJP ブログ） ---------- */}
      {GUIDES.length > 0 && (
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
      <section className={`${s.band} ${s.start}`} aria-labelledby="faq-title" data-name="よくある質問">
        <div className={s.wrap}>
          <header data-reveal="">
            <span className={s.tag}>よくある質問</span>
            <h2 id="faq-title" className={`${s.h2} ${s.h2m}`}>
              Mochicoについての質問
            </h2>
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

      {/* ---------- 最後の CTA ---------- */}
      <section className={s.final} aria-labelledby="final-title" data-final="" data-name="はじめる">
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
            <span className={s.nw}>次の推し活から、</span>
            <br />
            <span className={s.nw}>モチコと。</span>
          </h2>
          <p className={s.lead}>{BRAND.catch}</p>
          <PrimaryCta placement="final" />
          <p className={s.legal}>
            Mochicoは ToolBoxJP が提供するサービスです。
            <br />
            <a href="/mochico/terms">利用規約</a>
            <a href="/mochico/privacy">プライバシーポリシー</a>
          </p>
        </div>
      </section>

      <LpMotion rootId={ROOT_ID} />
      <AdFreeGuard />
    </div>
  );
}
