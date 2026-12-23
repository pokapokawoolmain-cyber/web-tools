// モチコ シンガポール版の紹介ページ本体（丸で囲んで、買ったら消す）。動く部分は SgBoard（クライアント）
import Link from "next/link";
import { MascotSvg } from "@/lib/mochico/icon-render";
import { SG_BOOTH, SG_FAQ, SG_LIST_PATH, SG_NEXT, SG_PATH, SG_PRE, SG_SHOW_URL, sgd } from "@/lib/mochico/fan-sg";
import { SG_GOODS, SG_SHOP_URL } from "@/lib/mochico/templates-sg";
import { DoublesCounter, SgBoard } from "./SgBoard";
import { CtaTrack } from "./CtaTrack";

const out = { target: "_blank", rel: "noopener noreferrer" } as const;

/** 物販の列。同じ並びを2回続けて、継ぎ目なく流す。図形は #sg-mascot を使い回す（1体ずつ書くと HTML が1MBを超える） */
const Queue = () => (
  <div className="line" aria-hidden="true">
    <div>{Array.from({ length: 44 }, (_, i) => <svg key={i} viewBox="0 0 18 17"><use href="#sg-mascot" /></svg>)}</div>
  </div>
);

export function SgHeader() {
  return (
    <header className="top">
      <div className="in">
        <Link href={SG_PATH} className="brand">
          <MascotSvg size={32} />
          <b>Mochico</b>
        </Link>
        <a className="lang" href="#foot">English</a>
      </div>
    </header>
  );
}

export function SgFooter() {
  return (
    <footer className="foot" id="foot">
      <div className="in">
        <nav aria-label="Languages and links">
          <a href="/mochico?lang=ja" lang="ja" hrefLang="ja">日本語</a>
          <a href="/mochico/tw" lang="zh-Hant-TW" hrefLang="zh-TW">繁體中文</a>
          <a href="/mochico?lang=ko" lang="ko" hrefLang="ko">한국어</a>
          <a href={SG_PATH} aria-current="true">English</a>
          <a href="/mochico?lang=en">More about Mochico</a>
          <a href="/mochico/terms" hrefLang="ja">Terms (Japanese)</a>
          <a href="/mochico/privacy" hrefLang="ja">Privacy (Japanese)</a>
        </nav>
        <p>Mochico is a merch tracker made by ToolBoxJP. It isn’t connected to YOASOBI, Kenshi Yonezu, SOZO or any promoter.</p>
      </div>
    </footer>
  );
}

export function SgLanding() {
  const n = SG_GOODS.length;
  return (
    <>
      <SgHeader />
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <symbol id="sg-mascot" viewBox="0 0 18 17"><MascotSvg size={18} /></symbol>
      </svg>
      <section className="hero" id="sg-hero">
        <div className="in">
          <p className="kick">20 Feb 2027, National Stadium, Singapore</p>
          <h1>
            <span>YOASOBI Singapore</span> Merch. All {n}.
          </h1>
          <div className="vs">
            <div>
              <p>At the booth</p>
              <span className="f was">
                {sgd(SG_BOOTH)}
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <path stroke="#120c1c" strokeWidth="9" d="M1 62C30 40 62 52 99 30 70 52 40 58 8 82" />
                </svg>
              </span>
            </div>
            <div>
              <p>If you pre-order</p>
              <span className="f now">{sgd(SG_PRE)}</span>
            </div>
          </div>
          <p className="pay">Same merch. {sgd(SG_BOOTH - SG_PRE)} apart.</p>
          <div className="act">
            <a className="go" href="#lineup">Pick yours</a>
            <p className="fine">Official SOZO Shop prices, one of each, checked 23 Dec 2026. Colours the shop sells separately are counted separately.</p>
          </div>
        </div>
        <Queue />
      </section>

      <section className="lineup" id="lineup">
        <div className="in">
          <h2>Circle it. Then cross it off.</h2>
          <p className="lead">The bigger the type, the bigger the damage. No sign-up.</p>
          <SgBoard goods={SG_GOODS} listPath={SG_LIST_PATH} />
        </div>
      </section>

      <div className="run" aria-hidden="true">
        <p className="f">Sold out? Not on your list. Sold out? Not on your list.</p>
      </div>

      <section className="use">
        <div className="in">
          <h2>Front of the queue. Mind goes blank.</h2>
          <ul>
            <li>
              <div>
                <h3>Show what’s left</h3>
                <p>Flip to “Still need” and read it out. Done before the person behind you sighs.</p>
              </div>
              <div className="m2">
                <p className="r">Bucket Hat<em>S$49</em></p>
                <p className="r">Face Towel, type 1<em>S$38</em></p>
              </div>
            </li>
            <li>
              <div>
                <h3>Same card. Again.</h3>
                <p>Trading cards come 2 to a pack at random, from 32 designs. Count your doubles and you’ll know what’s up for trade.</p>
              </div>
              <div className="m2">
                <div className="r">Card A<DoublesCounter label="card A" start={3} /></div>
                <div className="r">Card B<DoublesCounter label="card B" start={0} /></div>
              </div>
            </li>
            <li>
              <div>
                <h3>“Grab me one?”</h3>
                <p>Send the list as a link. Friends see the merch and the prices, never what you bought.</p>
              </div>
              <div className="m2">
                <p className="r">Your screen<em>Got 8 / {n}</em></p>
                <p className="r">Their screen<em>Merch and prices</em></p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className="info">
        <div className="in">
          <h2>One night. <em>7pm. 20 Feb.</em></h2>
          <dl className="facts">
            <div><dt>Doors</dt><dd>Priority standing 4:30pm, other standing 5:00pm, seated 5:30pm.</dd></div>
            <div><dt>Order by 2 Jan</dt><dd>That gives delivery in Singapore (S$6.99) the best chance of arriving before the show. Or collect at the stadium for free.</dd></div>
            <div><dt>Booth hours</dt><dd>Not announced yet. Check the <a href={SG_SHOW_URL} {...out}>official show page</a> before you go.</dd></div>
            <div><dt>Bring a bag</dt><dd>The booth won’t give you one.</dd></div>
          </dl>
        </div>
      </section>

      <section className="next">
        <div className="in">
          <h2>Next up: Kenshi Yonezu</h2>
          <ul>
            {SG_NEXT.map(([city, date, venue]) => (
              <li key={city}><b>{city}</b><span>{date}<br />{venue}</span></li>
            ))}
          </ul>
          <p className="fine">GHOST world tour. We haven’t found announced merch or prices for these shows (checked 23 Dec 2026), so we’re not guessing.</p>
        </div>
      </section>

      <section className="faq">
        <div className="in">
          <h2>Before you tap your card</h2>
          {SG_FAQ.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>
                {f.a}
                {f.shop && <> <a href={SG_SHOP_URL} {...out}>Open the official shop</a></>}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="end">
        <div className="in">
          <h2>Your wallet called.</h2>
          <p>It wants to see the list first.</p>
          <CtaTrack className="go" href={SG_LIST_PATH}>Open the YOASOBI list</CtaTrack>
        </div>
        <Queue />
      </section>
      <SgFooter />
    </>
  );
}
