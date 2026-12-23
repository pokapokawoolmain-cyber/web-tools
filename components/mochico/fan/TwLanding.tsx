// モチコ 台湾版の紹介ページ本体（夜市の値札）。動く部分だけ TwBoard（クライアント）に分けている
import Link from "next/link";
import { MascotSvg } from "@/lib/mochico/icon-render";
import { fxRateLabel, FX_SOURCE_URL, formatFx, type FxInfo } from "@/lib/mochico/i18n/fx";
import { TW_FAQ, TW_GOODS, TW_LIST_PATH, TW_PATH, TW_TOTAL_YEN } from "@/lib/mochico/fan-tw";
import { GoodsSticker } from "./GoodsStickers";
import { GachaCounter, TwBoard } from "./TwBoard";
import { CtaTrack } from "./CtaTrack";

function Tape({ items, b }: { items: string[]; b?: boolean }) {
  return (
    <div className={b ? "tape b" : "tape"} aria-hidden="true">
      <div>
        <p>
          {Array.from({ length: 8 }, (_, k) => items.map((t) => <span key={`${k}${t}`}>{t}</span>))}
        </p>
      </div>
    </div>
  );
}

export function TwHeader() {
  return (
    <header className="top">
      <div className="in">
        <Link href={TW_PATH} className="brand">
          <MascotSvg size={32} />
          <b>Mochico</b>
        </Link>
        <a className="lang" href="#foot">
          繁體中文
        </a>
      </div>
    </header>
  );
}

export function TwFooter() {
  return (
    <footer className="foot" id="foot">
      <div className="in">
        <nav aria-label="語言與相關連結">
          <a href="/mochico?lang=ja" lang="ja" hrefLang="ja">日本語</a>
          <a href={TW_PATH} aria-current="true">繁體中文</a>
          <a href="/mochico?lang=ko" lang="ko" hrefLang="ko">한국어</a>
          <a href="/mochico?lang=en" lang="en" hrefLang="en">English</a>
          <a href="/mochico?lang=zh-tw">Mochico 完整介紹</a>
          <a href="/mochico/terms" hrefLang="ja">使用條款（日文）</a>
          <a href="/mochico/privacy" hrefLang="ja">隱私權政策（日文）</a>
        </nav>
        <p>
          Mochico 是 ToolBoxJP 製作的追星周邊管理工具，和米津玄師本人、REISSUE RECORDS、主辦單位都沒有關係。頁面上的周邊圖案是我們自己畫的示意圖，實際商品請看官方網站。
        </p>
      </div>
    </footer>
  );
}

export function TwLanding({ fx }: { fx: FxInfo }) {
  const n = TW_GOODS.length;
  const prices = TW_GOODS.map((g) => g.yen);
  const nt = (yen: number) => formatFx(yen, fx);
  const rate = `¥1,000 約 ${fxRateLabel(fx).split(" = ")[1]}`;
  return (
    <>
      <TwHeader />
      <section className="hero">
        <div className="in">
          <div className="hd">
            <p className="show">
              <i>12.26 – 27</i>台北大巨蛋 GHOST
            </p>
            <h1>
              <span>米津玄師 GHOST 周邊</span>全包要噴多少？
            </h1>
          </div>
          <div className="card">
            <div className="paper">
              <p className="lab">官方 {n} 款，每款帶 1 件</p>
              <p className="big">
                <small>NT$</small>
                <b>{nt(TW_TOTAL_YEN).replace("NT$", "")}</b>
              </p>
              <p className="yen">日本官網定價 ¥{TW_TOTAL_YEN.toLocaleString("en-US")} 換算，約略金額</p>
            </div>
            <span className="stick s1"><GoodsSticker art="jacket" /></span>
            <span className="stick s2"><GoodsSticker art="cat" /></span>
            <span className="stick s3"><GoodsSticker art="tee" /></span>
            <span className="stick s4"><GoodsSticker art="cap" /></span>
            <span className="stick s5"><GoodsSticker art="glove" /></span>
          </div>
          <div className="ac">
            <a className="go" id="tw-hero-go" href="#board">
              不全包？點點看你的
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                <path d="M10 3v13M4 10l6 6 6-6" />
              </svg>
            </a>
            <p className="fine">台北場的現場品項和價格，主辦單位還沒公布（12/23 確認）。這裡先用日本官網的定價幫你算。</p>
          </div>
        </div>
      </section>

      <Tape items={[`全包 ${n} 款`, `最貴 ${nt(Math.max(...prices))}`, `最便宜 ${nt(Math.min(...prices))}`, "12.26 SAT", "12.27 SUN", "台北大巨蛋"]} />

      <section className="board" id="board">
        <div className="in">
          <h2>想買的，蓋下去。</h2>
          <p className="lead">選一個印章，點周邊。金額和入手率馬上跳給你看，不用註冊。</p>
          <TwBoard goods={TW_GOODS} perYen={fx.perYen} listPath={TW_LIST_PATH} />
        </div>
      </section>

      <Tape b items={["不漏買", "不重複買", "先算好再排隊", "手刀下手"]} />

      <section className="use">
        <div className="in">
          <h2>排到你的時候，腦袋一片空白？</h2>
          <ul>
            <li>
              <div>
                <h3>只看還沒買到的</h3>
                <p>切到「未入手」，剩下的就是你要跟櫃檯講的。後面排再長也不慌。</p>
              </div>
              <div className="mini">
                <p className="tabs"><span>全部</span><span className="on">未入手</span><span>已入手</span></p>
                <p className="r"><GoodsSticker art="towel" />GHOST 毛巾<em>¥2,500</em></p>
                <p className="r"><GoodsSticker art="cap" />GHOST 帽子<em>¥4,500</em></p>
              </div>
            </li>
            <li>
              <div>
                <h3>扭蛋又扭到同一款</h3>
                <p>隨機周邊可以一款一款記數量。有幾個能拿去跟人交換，看一眼就知道。</p>
              </div>
              <div className="mini">
                <div className="r"><GoodsSticker art="gacha" />A 款<GachaCounter label="A 款" start={3} /></div>
                <div className="r"><GoodsSticker art="gacha" />B 款<GachaCounter label="B 款" start={0} /></div>
              </div>
            </li>
            <li>
              <div>
                <h3>朋友喊「幫我帶一個」</h3>
                <p>整份清單用連結丟過去，大家看同一份。你已經買了什麼，只有你自己看得到。</p>
              </div>
              <div className="mini">
                <p className="r"><GoodsSticker art="tee" />你的畫面<em>已入手 8 / {n}</em></p>
                <p className="r"><GoodsSticker art="tee" />朋友的畫面<em className="dim">只有周邊和價格</em></p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <Tape items={["15:00 開放入場", "18:00 開演", "GHOST", "台北大巨蛋"]} />

      <section className="info">
        <div className="in">
          <h2>台北大巨蛋，就是這兩天。</h2>
          <div className="dates">
            {[["12/26", "星期六"], ["12/27", "星期日"]].map(([d, w]) => (
              <div className="tk" key={d}>
                <b>{d}</b>
                <p>{w}<span>15:00 開放入場</span><span>18:00 開演</span></p>
              </div>
            ))}
          </div>
          <dl className="facts">
            <div>
              <dt>現場周邊幾點開賣？</dt>
              <dd>主辦單位還沒公布品項、價格和販售時間。出發前看一下<a href="https://yk2026.abigart.com/" target="_blank" rel="noopener">台北場官方網站</a>。</dd>
            </div>
            <div>
              <dt>巡演限定 T 恤</dt>
              <dd>GHOST WORLD TOUR TEE，¥5,500。日本官方網路商店 12/24 台灣時間 18:00 開賣，數量有限。能不能寄到台灣，下單前請先跟官網確認。</dd>
            </div>
            <div>
              <dt>價格哪裡來的？</dt>
              <dd>日圓定價來自<a href="https://reissuerecords.net/goods/" target="_blank" rel="noopener">米津玄師官方網站</a>，12/23 確認。同款不同色算 1 款，滿額贈的購物袋不算在內。</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="faq">
        <div className="in">
          <h2>下手之前</h2>
          <div className="d">
            {TW_FAQ(rate, fx.date).map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>
                  {f.a}
                  {f.fx && <>匯率來源：<a href={FX_SOURCE_URL} target="_blank" rel="noopener">ExchangeRate-API</a>。</>}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="end">
        <div className="in">
          <span className="m"><MascotSvg size={190} /></span>
          <h2>荷包，<br />準備好了嗎？</h2>
          <p>進大巨蛋之前，先把清單排好。</p>
          <CtaTrack className="go pk" href={TW_LIST_PATH}>打開 GHOST 周邊清單</CtaTrack>
        </div>
      </section>
      <TwFooter />
    </>
  );
}
