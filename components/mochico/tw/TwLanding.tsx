// ============================================================
// Mochico 台湾版の紹介ページ（/mochico/tw）「夜市の値札」
//   米津玄師 GHOST 台北公演（2026-12-26・27）に合わせた内容。公演後はデータと文言を差し替える
// ============================================================
import { Fragment } from "react";
import { AdFreeGuard } from "@/components/analytics/AdFreeGuard";
import { MascotSvg } from "@/lib/mochico/icon-render";
import type { FxInfo } from "@/lib/mochico/i18n/fx";
import { LOCALES, LOCALE_HTML_LANG, LOCALE_LABEL, LOCALE_PARAM } from "@/lib/mochico/i18n/locales";
import { FX_SOURCE_URL, twGoods, twTemplate } from "@/lib/mochico/tw/ghost";
import { ntd, num } from "@/lib/mochico/tw/shared";
import { Art, type ArtKey } from "./art";
import { ArrowDown } from "./icons";
import { TwBoard, TwCounter, TwListLink } from "./TwBoard";
import "./tw.css";

const VENUE_SITE = "https://yk2026.abigart.com/";

export function twFaq(fx: FxInfo) {
  return [
    {
      q: "米津玄師台北場的周邊價格，會跟這裡一樣嗎？",
      a: "不一定。這裡是日本官網的日圓定價，再換算成台幣。台北場的現場價格還沒公布，公布後我們會更新。",
    },
    {
      q: "台幣是怎麼換算的？",
      a: `用 ${fx.date.replaceAll("-", "/")} 的匯率，¥1,000 約 ${ntd(1000, fx.perYen)}。不含刷卡手續費、運費和代購費。`,
      fx: true,
    },
    { q: "一定要註冊嗎？", a: "看清單、算金額都不用。想把「已入手」存起來，再用信箱收驗證碼登入。" },
    { q: "別人看得到我買了什麼嗎？", a: "看不到。你分享出去的只有周邊和價格，入手狀況只有你自己知道。" },
    { q: "要下載 App 嗎？", a: "不用，手機瀏覽器打開就能用。加到主畫面後，下次點圖示就會打開。" },
  ];
}

const Ext = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

function Tape({ items, b }: { items: string[]; b?: boolean }) {
  return (
    <div className={b ? "tape b" : "tape"} aria-hidden="true">
      <div>
        <p>
          {Array.from({ length: 8 }, (_, i) => (
            <Fragment key={i}>
              {items.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </Fragment>
          ))}
        </p>
      </div>
    </div>
  );
}

const STICKERS: ArtKey[] = ["jacket", "cat", "tee", "cap", "glove"];

export function TwLanding({ fx }: { fx: FxInfo }) {
  const goods = twGoods();
  const t = twTemplate();
  const n = goods.length;
  const yens = goods.map((g) => g.yen);
  const total = yens.reduce((a, b) => a + b, 0);
  const [, cm, cd] = t.checkedAt.split("-").map(Number);
  const checked = `${cm}/${cd}`;
  return (
    <div className="mtw" lang="zh-Hant-TW">
      <AdFreeGuard />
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
                <b>{num(total * fx.perYen)}</b>
              </p>
              <p className="yen">日本官網定價 ¥{num(total)} 換算，約略金額</p>
            </div>
            {STICKERS.map((k, i) => (
              <span key={k} className={`stick s${i + 1}`}>
                <Art k={k} />
              </span>
            ))}
          </div>
          <div className="ac">
            <a className="go" href="#board">
              不全包？點點看你的
              <ArrowDown />
            </a>
            <p className="fine">台北場的現場品項和價格，主辦單位還沒公布（{checked} 確認）。這裡先用日本官網的定價幫你算。</p>
          </div>
        </div>
      </section>

      <Tape items={[`全包 ${n} 款`, `最貴 ${ntd(Math.max(...yens), fx.perYen)}`, `最便宜 ${ntd(Math.min(...yens), fx.perYen)}`, "12.26 SAT", "12.27 SUN", "台北大巨蛋"]} />

      <section className="board" id="board">
        <div className="in">
          <h2>想買的，蓋下去。</h2>
          <p className="lead">選一個印章，點周邊。金額和入手率馬上跳給你看，不用註冊。</p>
          <TwBoard goods={goods} perYen={fx.perYen} />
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
                <p className="tabs">
                  <span>全部</span>
                  <span className="on">未入手</span>
                  <span>已入手</span>
                </p>
                <p className="r">
                  <Art k="towel" />
                  GHOST 毛巾<em>¥2,500</em>
                </p>
                <p className="r">
                  <Art k="cap" />
                  GHOST 帽子<em>¥4,500</em>
                </p>
              </div>
            </li>
            <li>
              <div>
                <h3>扭蛋又扭到同一款</h3>
                <p>隨機周邊可以一款一款記數量。有幾個能拿去跟人交換，看一眼就知道。</p>
              </div>
              <div className="mini">
                <p className="r">
                  <Art k="gacha" />A 款
                  <TwCounter label="A 款" start={3} />
                </p>
                <p className="r">
                  <Art k="gacha" />B 款
                  <TwCounter label="B 款" start={0} />
                </p>
              </div>
            </li>
            <li>
              <div>
                <h3>朋友喊「幫我帶一個」</h3>
                <p>整份清單用連結丟過去，大家看同一份。你已經買了什麼，只有你自己看得到。</p>
              </div>
              <div className="mini">
                <p className="r">
                  <Art k="tee" />
                  你的畫面<em>已入手 8 / {n}</em>
                </p>
                <p className="r">
                  <Art k="tee" />
                  朋友的畫面<em style={{ color: "#51456f" }}>只有周邊和價格</em>
                </p>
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
            {[
              ["12/26", "星期六"],
              ["12/27", "星期日"],
            ].map(([d, w]) => (
              <div className="tk" key={d}>
                <b>{d}</b>
                <p>
                  {w}
                  <span>15:00 開放入場</span>
                  <span>18:00 開演</span>
                </p>
              </div>
            ))}
          </div>
          <dl className="facts">
            <div>
              <dt>現場周邊幾點開賣？</dt>
              <dd>
                主辦單位還沒公布品項、價格和販售時間。出發前看一下<Ext href={VENUE_SITE}>台北場官方網站</Ext>。
              </dd>
            </div>
            <div>
              <dt>巡演限定 T 恤</dt>
              <dd>GHOST WORLD TOUR TEE，¥5,500。日本官方網路商店 12/24 台灣時間 18:00 開賣，數量有限。能不能寄到台灣，下單前請先跟官網確認。</dd>
            </div>
            <div>
              <dt>價格哪裡來的？</dt>
              <dd>
                日圓定價來自<Ext href={t.source.url}>米津玄師官方網站</Ext>，{checked} 確認。同款不同色算 1 款，滿額贈的購物袋不算在內。
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="faq">
        <div className="in">
          <h2>下手之前</h2>
          <div className="d">
            {twFaq(fx).map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>
                  {f.a}
                  {f.fx && (
                    <>
                      匯率來源：<Ext href={FX_SOURCE_URL}>ExchangeRate-API</Ext>。
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="end">
        <div className="in">
          <span className="m" aria-hidden="true">
            <MascotSvg size={190} />
          </span>
          <h2>
            荷包，
            <br />
            準備好了嗎？
          </h2>
          <p>進大巨蛋之前，先把清單排好。</p>
          <TwListLink placement="tw_final" className="go pk">
            打開 GHOST 周邊清單
          </TwListLink>
        </div>
      </section>

      <div className="foot">
        <div className="in">
          <nav aria-label="語言與相關連結">
            {LOCALES.map((l) => (
              <a key={l} href={`/mochico?lang=${LOCALE_PARAM[l]}`} hrefLang={LOCALE_HTML_LANG[l]} lang={LOCALE_HTML_LANG[l]} aria-current={l === "zh-TW" ? "page" : undefined}>
                {LOCALE_LABEL[l]}
              </a>
            ))}
            <a href="/mochico/terms" hrefLang="ja">
              使用條款（日文）
            </a>
            <a href="/mochico/privacy" hrefLang="ja">
              隱私權政策（日文）
            </a>
          </nav>
          <p>
            Mochico 是 ToolBoxJP 製作的追星周邊管理工具，和米津玄師本人、REISSUE RECORDS、主辦單位都沒有關係。頁面上的周邊圖案是我們自己畫的示意圖，實際商品請看官方網站。
          </p>
        </div>
      </div>
    </div>
  );
}
