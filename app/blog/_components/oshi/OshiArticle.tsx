// ============================================================
// 推し活ガイド（ライブ・会場・遠征の読み物）のレイアウト（ToolBoxJP ブログ内・ポップな白基調）
//   - サーバーコンポーネントのみ（クライアント JS を増やさない）
//   - Mochico ガイド（../mochico/MochicoArticle.tsx）と URL・データ・広告・構造化データの扱いは同じ。見た目だけ分ける
//   - 公式の画像・座席図は転載しない。図は自作し、公式ページへはリンクカードで案内する
//   - 白基調への固定は lib/theme/forced-light-routes.ts（MOCHICO_ARTICLE_PATHS）で行う
// ============================================================
import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { BottomAd, InArticleAd } from "@/components/ads/presets";
import { MascotSvg } from "@/lib/mochico/icon-render";
import { getSiteUrl } from "@/lib/utils";
import { BLOG_POSTS, type BlogPost } from "@/data/blog-posts";
import { MOCHICO_GUIDE_CATEGORY } from "../mochico/MochicoArticle";
import s from "./oshi.module.css";
import { listSummary, withUtm, yenLabel, type CtaPlacement } from "./utm";
import { ArticleLinkTracker } from "../ArticleLinkTracker";
import { getUpcomingOshiPosts } from "@/lib/blog/oshi-related";
import { EssentialsFrame } from "@/components/affiliate/frames";
import { ServicePromoBottom, ServicePromoTop } from "@/components/blog/ServicePromo";

export type TocItem = { id: string; label: string };

export type OshiTheme = "default" | "jump" | "comiket" | "xmas" | "enhypen" | "snowman" | "mga" | "numberi" | "yoasobi" | "bigbang" | "lesserafim" | "kawaiilab" | "milk" | "heysayjump" | "txt" | "kismy" | "hinata" | "naniwa" | "sakura" | "bump" | "igarena" | "niziu" | "kitakyushu" | "andteam" | "illit" | "starto" | "lala" | "uver" | "fukuyama" | "travis" | "befirst" | "equal" | "ado" | "bts" | "rofmao" | "bluearchive" | "haikyu" | "rayearth" | "heroaca" | "fujiikaze" | "stpr" | "irumakun" | "snowmiku" | "mgaharmony2" | "rampage" | "skzoo" | "tougenanki" | "whitebox" | "skryu" | "kansaijr" | "daice" | "hybechara" | "frierenbkub" | "karena" | "rousho" | "brunomars" | "xmonogatari" | "ff40" | "backnumber" | "heroayomi" | "bungo" | "cityhunter" | "evan" | "matsui" | "twst";
const THEME_CLASS: Record<OshiTheme, string | undefined> = {
  default: undefined,
  jump: s.themeJump,
  comiket: s.themeComiket,
  xmas: s.themeXmas,
  enhypen: s.themeEnhypen,
  snowman: s.themeSnowman,
  mga: s.themeMga,
  numberi: s.themeNumberi,
  yoasobi: s.themeYoasobi,
  bigbang: s.themeBigbang,
  lesserafim: s.themeLesserafim,
  kawaiilab: s.themeKawaiilab,
  milk: s.themeMilk,
  heysayjump: s.themeJumpJuliet,
  txt: s.themeTxt,
  kismy: s.themeKismy,
  hinata: s.themeHinata,
  naniwa: s.themeNaniwa,
  sakura: s.themeSakura,
  bump: s.themeBump,
  igarena: s.themeIgArena,
  niziu: s.themeNiziu,
  kitakyushu: s.themeKitakyushu,
  andteam: s.themeAndteam,
  illit: s.themeIllit,
  starto: s.themeStarto,
  lala: s.themeLala,
  uver: s.themeUver,
  fukuyama: s.themeFukuyama,
  travis: s.themeTravis,
  befirst: s.themeBefirst,
  equal: s.themeEqual,
  ado: s.themeAdo,
  bts: s.themeBts,
  rofmao: s.themeRofmao,
  bluearchive: s.themeBluearchive,
  haikyu: s.themeHaikyu,
  rayearth: s.themeRayearth,
  heroaca: s.themeHeroaca,
  fujiikaze: s.themeFujiikaze,
  stpr: s.themeStpr,
  irumakun: s.themeIrumakun,
  snowmiku: s.themeSnowmiku,
  mgaharmony2: s.themeMgaHarmony2,
  rampage: s.themeRampage,
  skzoo: s.themeSkzoo,
  tougenanki: s.themeTougenanki,
  whitebox: s.themeWhitebox,
  skryu: s.themeSkryu,
  kansaijr: s.themeKansaijr,
  daice: s.themeDaice,
  hybechara: s.themeHybechara,
  frierenbkub: s.themeFrierenbkub,
  rousho: s.themeRousho,
  karena: s.themeKarena,
  brunomars: s.themeBrunomars,
  xmonogatari: s.themeXmonogatari,
  ff40: s.themeFf40,
  backnumber: s.themeBacknumber,
  heroayomi: s.themeHeroayomi,
  bungo: s.themeBungo,
  cityhunter: s.themeCityhunter,
  evan: s.themeEvan,
  matsui: s.themeMatsui,
  twst: s.themeTwst,
};
/** ヒーローをガラス風・動く光にするライブ記事のテーマ */
const LIVE_THEMES = new Set<OshiTheme>(["enhypen", "snowman", "mga", "numberi", "yoasobi", "bigbang", "lesserafim", "kawaiilab", "milk", "heysayjump", "txt", "kismy", "hinata", "naniwa", "sakura", "bump", "igarena", "niziu", "kitakyushu", "andteam", "illit", "starto", "lala", "uver", "fukuyama", "travis", "befirst", "equal", "ado", "bts", "rofmao", "bluearchive", "haikyu", "rayearth", "heroaca", "fujiikaze", "stpr", "irumakun", "snowmiku", "mgaharmony2", "rampage", "skzoo", "tougenanki", "whitebox", "skryu", "kansaijr", "daice", "hybechara", "frierenbkub", "karena", "rousho", "brunomars", "xmonogatari", "ff40", "backnumber", "heroayomi", "bungo", "cityhunter", "evan", "matsui", "twst"]);

/** 誌面の世界観を作り込んだテーマ。ほかの記事は、枠を減らした読みやすい組み（.calm。基準は docs/design-principles.md）にする */
const PRINT_THEMES = new Set<OshiTheme>(["jump", "comiket", "xmas"]);

/** 推し活ガイドのカテゴリ（関連記事はこのカテゴリと Mochico ガイドから集める） */
export const OSHI_GUIDE_CATEGORY = "推し活ガイド";

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00+09:00`).toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Tokyo",
  });

export function OshiArticleLayout({
  post,
  heading,
  heroLead,
  stickers,
  unofficialNote,
  theme = "default",
  heroExtra,
  children,
}: {
  post: BlogPost;
  /** h1 の表示（<mark> で一部を強調できる）。構造化データは post.title を使う */
  heading: ReactNode;
  heroLead: string;
  /** Hero に並べるラベル（最大4つ） */
  stickers: string[];
  /** 非公式であることの注記（アーティスト・会場名を扱う記事で出す） */
  unofficialNote?: string;
  /**
   * 界隈ごとの見た目（jump: 少年漫画の誌面 / comiket: 同人誌即売会のカタログ / xmas: テーマパークのクリスマス）。既定はポップな紫。
   * ライブ記事はツアーの世界観に合わせる（enhypen / snowman / mga / numberi / yoasobi / bigbang / lesserafim / kawaiilab / milk / heysayjump / txt / kismy / hinata / naniwa）。ヒーローはガラス風・光がゆっくり動く
   */
  theme?: OshiTheme;
  /** ヒーローの下の方に置く要素（カウントダウンなど） */
  heroExtra?: ReactNode;
  children: ReactNode;
}) {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}/blog/${post.slug}`;
  const image = `${siteUrl}/blog/${post.slug}/opengraph-image`;
  const modified = post.updatedAt ?? post.publishedAt;

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      url,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      datePublished: `${post.publishedAt}T00:00:00+09:00`,
      dateModified: `${modified}T00:00:00+09:00`,
      inLanguage: "ja",
      image,
      author: { "@type": "Organization", name: "ToolBoxJP", url: siteUrl },
      publisher: {
        "@type": "Organization",
        name: "ToolBoxJP",
        url: siteUrl,
        logo: { "@type": "ImageObject", url: `${siteUrl}/icon` },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ToolBox", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "ブログ", item: `${siteUrl}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
    // よくある質問（記事データに faqs がある記事だけ。画面にも同じ内容を出す）
    ...(post.faqs?.length
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: post.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ]
      : []),
  ];

  return (
    <ArticleLinkTracker slug={post.slug}>
    <div className={`${s.page} ${THEME_CLASS[theme] ?? ""} ${LIVE_THEMES.has(theme) ? s.liveTheme : ""} ${PRINT_THEMES.has(theme) ? "" : s.calm}`}>
      <JsonLd data={schemas} />

      <nav aria-label="パンくずリスト" className={s.crumbs}>
        <ol>
          <li>
            <Link href="/">ToolBox</Link>
          </li>
          <li>
            <Link href="/blog">ブログ</Link>
          </li>
          <li aria-current="page">{post.category}</li>
        </ol>
      </nav>

      <article>
        <header className={s.hero}>
          {LIVE_THEMES.has(theme) && (
            <span className={s.heroGlow} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          )}
          <div className={s.stickers}>
            {stickers.slice(0, 4).map((t) => (
              <span key={t} className={s.sticker}>
                {t}
              </span>
            ))}
          </div>
          <h1 className={s.h1}>{heading}</h1>
          <p className={s.lead}>{heroLead}</p>
          <p className={s.meta}>
            <span>
              公開：<time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            </span>
            {post.updatedAt && post.updatedAt !== post.publishedAt && (
              <span>
                更新：<time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
              </span>
            )}
            <span>読了目安 約{post.readingMinutes}分</span>
            <span>文：ToolBoxJP編集部</span>
          </p>
          {heroExtra}
          {unofficialNote && <p className={s.unofficial}>{unofficialNote}</p>}
        </header>

        <div className={s.paper}>
          <div className={s.body}>
            <ServicePromoTop post={post} />
            {children}
            {post.stockLog && post.stockLog.length > 0 && (
              <section aria-labelledby="stock-log-title" className={s.stockLog}>
                <h2 id="stock-log-title">売り切れ・再販の情報</h2>
                <p className={s.stockLogLead}>公式の発表をもとに、売り切れ・再販・販売方法の変更を新しい順に追記していきます。</p>
                <ul>
                  {post.stockLog.map((l) => (
                    <li key={`${l.date}-${l.text}`}>
                      <time dateTime={l.date}>{formatDate(l.date)}</time>
                      <span>{l.text}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {post.faqs && post.faqs.length > 0 && (
              <section aria-labelledby="faq-title">
                <h2 id="faq-title">よくある質問</h2>
                {post.faqs.map((f) => (
                  <details key={f.q} className={s.faq}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </section>
            )}
            <ServicePromoBottom post={post} />
            <EssentialsFrame slug={post.slug} />
          </div>
        </div>
      </article>

      <RelatedReads currentSlug={post.slug} />

      <div className={s.bottomArea}>
        <BottomAd />
        <p className={s.footerNote}>
          <Link href="/blog" className={s.back}>
            ← ブログ一覧に戻る
          </Link>
        </p>
      </div>
    </div>
    </ArticleLinkTracker>
  );
}

/** これから公演・販売がある同じ界隈の記事 → 推し活ガイド → Mochico ガイドの順に関連記事を出す（最大6件） */
function RelatedReads({ currentSlug }: { currentSlug: string }) {
  const pick = (cat: string) => BLOG_POSTS.filter((p) => p.category === cat && p.slug !== currentSlug);
  const items = [...new Set([...getUpcomingOshiPosts(currentSlug, 6), ...pick(OSHI_GUIDE_CATEGORY), ...pick(MOCHICO_GUIDE_CATEGORY)])].slice(0, 6);
  if (items.length === 0) return null;
  return (
    <aside className={s.related} aria-labelledby="related-reads-title">
      <h2 id="related-reads-title" className={s.relatedTitle}>
        あわせて読みたい
      </h2>
      <ul className={s.relatedList}>
        {items.map((p) => (
          <li key={p.slug}>
            <Link href={`/blog/${p.slug}`} className={s.relatedLink}>
              <span className={s.relatedTag}>{p.category}</span>
              <span className={s.relatedName}>{p.title}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className={s.relatedLp}>
        <Link href="/mochico">推しグッズ管理アプリ「Mochico（モチコ）」の紹介ページ →</Link>
      </p>
    </aside>
  );
}

export function Toc({ items }: { items: TocItem[] }) {
  return (
    <details className={s.toc}>
      <summary>もくじ（{items.length}項目）</summary>
      <nav aria-label="目次">
        <ol>
          {items.map((it) => (
            <li key={it.id}>
              <a href={`#${it.id}`}>{it.label}</a>
            </li>
          ))}
        </ol>
      </nav>
    </details>
  );
}

/** 見出し（番号つき）。id は目次のリンク先 */
export function H2({ id, num, children }: { id: string; num: number; children: ReactNode }) {
  return (
    <h2 id={id}>
      <span className={s.num}>{`POINT ${String(num).padStart(2, "0")}`}</span>
      {children}
    </h2>
  );
}

export function Tldr({ items }: { items: ReactNode[] }) {
  return (
    <div className={s.tldr}>
      <p className={s.tldrTitle}>先に結論</p>
      <ol>
        {items.map((it, i) => (
          <li key={i}>{it}</li>
        ))}
      </ol>
    </div>
  );
}

/** マスコット「もち」の吹き出し（ひとこと・小ネタ用） */
export function Bubble({ children }: { children: ReactNode }) {
  return (
    <div className={s.bubble}>
      <span className={s.bubbleFace} aria-hidden="true">
        <MascotSvg size={34} />
      </span>
      <div className={s.bubbleBody}>
        <span className={s.bubbleName}>もちのひとこと</span>
        <p>{children}</p>
      </div>
    </div>
  );
}

const CARD_LABEL = { point: "POINT", caution: "ちゅうい", memo: "メモ", info: "公式情報" } as const;
export function Card({
  kind,
  label,
  children,
}: {
  kind: keyof typeof CARD_LABEL;
  label?: string;
  children: ReactNode;
}) {
  return (
    <div className={`${s.card} ${s[kind]}`}>
      <p className={s.cardLabel}>{label ?? CARD_LABEL[kind]}</p>
      {children}
    </div>
  );
}

/** 公演日の一覧。日付の数字を主役にする（date は "1/19"、until は続く日の "20(水)"） */
export type ShowRow = { date: string; day: string; until?: string; venue: ReactNode; time: string };
export function ShowList({ label, items }: { label: string; items: ShowRow[] }) {
  return (
    <ul className={s.shows} aria-label={label}>
      {items.map((it) => (
        <li key={it.date}>
          <span className={s.showDate}>
            <b>{it.date}</b>
            <span>
              ({it.day}){it.until && <>・{it.until}</>}
            </span>
          </span>
          <span className={s.showInfo}>
            <span className={s.showVenue}>{it.venue}</span>
            <span className={s.showTime}>{it.time}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** 項目と答えを並べた一覧。長い箇条書きの代わりに使う */
export function Facts({ items }: { items: { label: string; children: ReactNode }[] }) {
  return (
    <dl className={s.facts}>
      {items.map((it) => (
        <div key={it.label}>
          <dt>{it.label}</dt>
          <dd>{it.children}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Stats({ items }: { items: { num: ReactNode; label: string }[] }) {
  return (
    <div className={s.stats}>
      {items.map((it) => (
        <div key={it.label} className={s.stat}>
          <span className={s.statNum}>{it.num}</span>
          <span className={s.statLabel}>{it.label}</span>
        </div>
      ))}
    </div>
  );
}

export function Timeline({ items }: { items: { date: string; text: ReactNode; hot?: boolean }[] }) {
  return (
    <ol className={s.timeline}>
      {items.map((it, i) => (
        <li key={i} className={it.hot ? s.hot : undefined}>
          <span className={s.tlDate}>{it.date}</span>
          <span className={s.tlText}>{it.text}</span>
        </li>
      ))}
    </ol>
  );
}

export type CheckItem = { text: ReactNode; why?: ReactNode; must?: boolean };
export function Checklist({ title, icon, items }: { title: string; icon: ReactNode; items: CheckItem[] }) {
  return (
    <div className={s.check}>
      <div className={s.checkHead}>
        <span aria-hidden="true">{icon}</span>
        {title}
      </div>
      <ul>
        {items.map((it, i) => (
          <li key={i}>
            <label>
              <input type="checkbox" />
              <span>
                {it.must && <span className={s.must}>必須</span>}
                {it.text}
                {it.why && <span className={s.checkWhy}>{it.why}</span>}
              </span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function OfficialLinks({ items }: { items: { href: string; title: string; icon: ReactNode }[] }) {
  return (
    <div className={s.links}>
      {items.map((it) => (
        <a key={it.href} href={it.href} className={s.link} target="_blank" rel="noopener noreferrer">
          <span className={s.linkIcon} aria-hidden="true">
            {it.icon}
          </span>
          <span className={s.linkText}>
            <span className={s.linkTitle}>{it.title}</span>
            <span className={s.linkDomain}>{new URL(it.href).hostname}</span>
          </span>
        </a>
      ))}
    </div>
  );
}

export function Figure({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure className={s.figure}>
      {children}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/** Mochico の紹介（記事の流れに沿った一か所だけ。広告と分かる表記を添える） */
export function MochicoNudge({
  title,
  children,
  href = "/mochico",
  label = "Mochico（モチコ）を見てみる",
  campaign,
}: {
  title: string;
  children: ReactNode;
  /** 行き先（既定は紹介ページ。テンプレートがある記事はテンプレートページ） */
  href?: string;
  label?: string;
  /** 記事の slug（UTM の utm_campaign。末尾の導線として utm_content=footer） */
  campaign?: string;
}) {
  return (
    <aside className={s.nudge} aria-label="ToolBoxJPのアプリの紹介">
      <div className={s.nudgeHead}>
        <span aria-hidden="true">
          <MascotSvg size={44} />
        </span>
        <span>
          <span className={s.nudgeKicker}>ToolBoxJP のアプリ</span>
          <span className={s.nudgeTitle}>{title}</span>
        </span>
      </div>
      {children}
      <Link href={withUtm(href, campaign, "footer")} className={s.nudgeButton}>
        {label}<span aria-hidden="true">→</span>
      </Link>
      <span className={s.nudgeNote}>無料・アプリのダウンロード不要（ブラウザで使えます）</span>
    </aside>
  );
}

/** 体験談のまとめ（ファンの投稿・ブログ・Q&A を編集部が要約したもの。原文の転載はしない） */
export function FanVoices({ title, items }: { title: string; items: { text: ReactNode; from: string }[] }) {
  return (
    <div className={s.voices}>
      <p className={s.voicesTitle}>
        <span aria-hidden="true">💬</span>
        {title}
      </p>
      <ul>
        {items.map((it, i) => (
          <li key={i}>
            <span className={s.voiceText}>{it.text}</span>
            <span className={s.voiceFrom}>{it.from}</span>
          </li>
        ))}
      </ul>
      <p className={s.voicesNote}>
        ファンの体験談を編集部が要約したものです。公演や時期によって状況は変わります。
      </p>
    </div>
  );
}

/**
 * Mochico で公開しているツアーのグッズリスト（記事の主な導線）。
 * href は共有リンク（/mochico/s/<token>）。ログインしなくても一覧を見られる。まだリンクがないときは紹介ページへ
 */
export function MochicoListCard({
  href,
  tour,
  goodsCount,
  note,
  items,
  campaign,
  placement = "footer",
}: {
  href: string | null;
  tour: string;
  goodsCount: number;
  note?: string;
  /** 渡すとボタンを「全◯点・合計◯円のリストをMochicoで管理する」にする */
  items?: { price: number | null }[];
  /** 記事の slug（UTM の utm_campaign） */
  campaign?: string;
  /** 記事のどこに置いたか（intro = 冒頭、footer = 末尾） */
  placement?: CtaPlacement;
}) {
  const sum = items ? listSummary(items) : null;
  return (
    <aside className={s.listCard} aria-label="Mochicoのグッズリスト">
      <div className={s.listCardHead}>
        <span className={s.listCardFace} aria-hidden="true">
          <MascotSvg size={34} />
        </span>
        <span>
          <span className={s.listCardKicker}>MOCHICO × グッズリスト</span>
          <span className={s.listCardTitle}>{tour}のグッズ{goodsCount}点を、1つのリストで</span>
        </span>
      </div>
      <p>全{goodsCount}アイテムを価格つきの一覧で見られます。「買った・持ってる」の記録もでき、自分の記録は相手に見えません。無料・ダウンロード不要。</p>
      {href ? (
        <a href={withUtm(href, campaign, placement)} className={s.listCardButton} rel="nofollow">
          {sum && sum.total > 0 ? `全${sum.count}点・合計${yenLabel(sum.total)}のリストをMochicoで管理する` : "グッズリストを開く"}
          <span aria-hidden="true">→</span>
        </a>
      ) : (
        <Link href={withUtm("/mochico", campaign, placement)} className={s.listCardButton}>
          Mochicoを見てみる<span aria-hidden="true">→</span>
        </Link>
      )}
      <span className={s.listCardNote}>{note ?? "ToolBoxJPのアプリです。リストはファンの非公式なまとめで、最新の情報は公式の発表を確認してください。"}</span>
    </aside>
  );
}

/** 会場ガイドの「基本情報のチェック表」（全会場で同じ形）。確認できなかった項目は「公式に記載なし」と書く */
export type VenueRow = { label: string; value: ReactNode };
export type BinocularRow = { area: string; view: string; mag: string };
export function VenueBasics({
  venue,
  rows,
  checked,
  binoculars,
}: {
  venue: string;
  rows: VenueRow[];
  /** 公式サイトを確認した日（例：2026年12月4日） */
  checked: string;
  /** 座席エリア別の見え方と双眼鏡の目安（編集部の目安） */
  binoculars?: BinocularRow[];
}) {
  return (
    <section aria-labelledby="venue-basics-title" className={s.venueBasics}>
      <h2 id="venue-basics-title">{venue}の基本情報（チェック表）</h2>
      <div className={s.tableWrap} role="region" aria-label={`${venue}の基本情報（横にスクロールできます）`} tabIndex={0}>
        <table className={s.table}>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                <td>{r.value}</td>
              </tr>
            ))}
            <tr>
              <th scope="row">本人確認</th>
              <td>
                公演によっては入場時に本人確認があり、公的な身分証の原本が必要なことがあります。会場ではなく公演ごとのルールなので、チケットの案内を必ず確認しましょう（
                <Link href="/blog/live-ensei-checklist">遠征の持ち物チェックリスト</Link>）。
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>公式サイトの案内をもとに作成（確認日：{checked}）。「公式に記載なし」は、確認できる公式のページに書かれていなかった項目です。</p>
      {binoculars && binoculars.length > 0 && (
        <>
          <h3>座席の見え方と双眼鏡の目安</h3>
          <div className={s.tableWrap} role="region" aria-label="座席エリア別の双眼鏡の目安（横にスクロールできます）" tabIndex={0}>
            <table className={s.table}>
              <thead>
                <tr>
                  <th scope="col">エリア</th>
                  <th scope="col">見え方</th>
                  <th scope="col">双眼鏡の目安</th>
                </tr>
              </thead>
              <tbody>
                {binoculars.map((b) => (
                  <tr key={b.area}>
                    <th scope="row">{b.area}</th>
                    <td>{b.view}</td>
                    <td>{b.mag}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={s.tableNote}>編集部の目安です（会場の公式情報ではありません）。ステージの組み方や座席の位置で変わります。倍率が高いほど手ぶれしやすいので、10倍以上なら防振タイプがあると見やすくなります。</p>
        </>
      )}
    </section>
  );
}

export function Sources({ items }: { items: { href: string; label: string }[] }) {
  return (
    <details className={s.sources}>
      <summary className={s.sourcesTitle}>この記事で参考にした情報（{items.length}件）</summary>
      <ul>
        {items.map((it) => (
          <li key={it.href}>
            <a href={it.href} target="_blank" rel="noopener noreferrer">
              {it.label}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

export function ArticleAd() {
  return (
    <div className={s.adArea}>
      <InArticleAd />
    </div>
  );
}

export { s as oshiStyles };
