// モチコ 韓国版の紹介ページ本体（탑꾸＝トップローダー飾り）。動く部分だけ KrBoard（クライアント）に分けている
import Link from "next/link";
import { MascotSvg } from "@/lib/mochico/icon-render";
import { formatFx, fxRateLabel, FX_SOURCE_URL, type FxInfo } from "@/lib/mochico/i18n/fx";
import { KR_DAYS, KR_FAQ, KR_GOODS, KR_LIST_PATH, KR_PATH, KR_SHOW_URL, KR_TEE_URL } from "@/lib/mochico/fan-kr";
import { KrStickerDefs, type ArtKey } from "./GoodsStickers";
import { KrMascot, KrSticker } from "./KrSticker";
import { GachaCount, KrBoard } from "./KrBoard";
import { CtaTrack } from "./CtaTrack";

const out = { target: "_blank", rel: "noopener noreferrer" } as const;

/** 色がとろけて次の場面へ流れ込む境目 */
const Drip = ({ color }: { color: string }) => (
  <div className="drip" aria-hidden="true">
    <svg viewBox="50 0 1150 130" preserveAspectRatio="none">
      <path fill={color} d="M0 0H1200V52c0 36-70 36-70 0v-8c0-26-54-26-54 0v44c0 40-86 40-86 0V50c0-26-60-26-60 0v14c0 30-72 30-72 0V46c0-24-52-24-52 0v58c0 36-88 36-88 0V52c0-26-62-26-62 0v22c0 34-78 34-78 0V48c0-24-56-24-56 0v36c0 38-84 38-84 0V50c0-26-58-26-58 0v10c0 30-74 30-74 0V46c0-24-50-24-50 0v50c0 36-86 36-86 0V52c0-26-60-26-60 0v16c0 30-60 30-60 0Z" />
    </svg>
  </div>
);

export function KrHeader() {
  return (
    <header className="top">
      <div className="in">
        <Link href={KR_PATH} className="brand">
          <MascotSvg size={32} />
          <b>Mochico</b>
        </Link>
        <a className="lang" href="#foot">한국어</a>
      </div>
    </header>
  );
}

export function KrFooter() {
  return (
    <footer className="foot" id="foot">
      <div className="in">
        <nav aria-label="언어와 관련 링크">
          <a href="/mochico?lang=ja" lang="ja" hrefLang="ja">日本語</a>
          <a href="/mochico/tw" lang="zh-Hant-TW" hrefLang="zh-TW">繁體中文</a>
          <a href={KR_PATH} aria-current="true">한국어</a>
          <a href="/mochico?lang=en" lang="en" hrefLang="en">English</a>
          <a href="/mochico?lang=ko">Mochico 전체 소개</a>
          <a href="/mochico/terms" hrefLang="ja">이용약관(일본어)</a>
          <a href="/mochico/privacy" hrefLang="ja">개인정보 처리방침(일본어)</a>
        </nav>
        <p>
          Mochico는 ToolBoxJP가 만든 굿즈 관리 도구예요. 요네즈 켄시, REISSUE RECORDS, 공연 주최사와는 관계가 없어요. 굿즈 그림은 직접 그린 이미지이고, 실제 상품은 공식 사이트에서 확인해 주세요.
        </p>
      </div>
    </footer>
  );
}

export function KrLanding({ fx }: { fx: FxInfo }) {
  const n = KR_GOODS.length;
  const won = (art: ArtKey) => formatFx(KR_GOODS.find((g) => g.art === art)!.yen, fx);
  const name = (art: ArtKey) => KR_GOODS.find((g) => g.art === art)!.name;
  const rate = `¥1,000 = 약 ${fxRateLabel(fx).split(" = ")[1]}`;
  return (
    <>
      <KrHeader />
      <KrStickerDefs />
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
        <symbol id="kr-mascot" viewBox="0 0 18 17"><MascotSvg size={18} /></symbol>
      </svg>
      <section className="play" id="play">
        <div className="in">
          <div className="hd">
            <p className="when"><i>1.14 · 16 · 17</i>인스파이어 아레나</p>
            <h1><span>요네즈 켄시 GHOST 굿즈</span>다 사면 얼마?</h1>
          </div>
          <KrBoard goods={KR_GOODS} perYen={fx.perYen} listPath={KR_LIST_PATH} />
        </div>
      </section>

      <Drip color="#ffb8dc" />
      <section className="use">
        <div className="in">
          <h2>덕질은 계획적으로.<em>지름은 충동적으로.</em></h2>
          <ul>
            <li>
              <div>
                <h3>안 산 것만 보기</h3>
                <p>줄 서서 헷갈릴 일 없어요. ‘미보유’만 켜면 남은 것만 보여요.</p>
              </div>
              <div>
                <p className="r"><KrSticker art="towel" />{name("towel")}<em>{won("towel")}</em></p>
                <p className="r"><KrSticker art="cap" />{name("cap")}<em>{won("cap")}</em></p>
              </div>
            </li>
            <li>
              <div>
                <h3>가챠 중복, 교환각</h3>
                <p>같은 게 또 나왔다면 개수만 눌러 두세요. 교환할 수 있는 게 몇 개인지 바로 보여요.</p>
              </div>
              <div>
                <div className="r"><KrSticker art="gacha" />A 타입<GachaCount label="A 타입" start={3} /></div>
                <div className="r"><KrSticker art="gacha" />B 타입<GachaCount label="B 타입" start={0} /></div>
              </div>
            </li>
            <li>
              <div>
                <h3>“내 것도 사다 줘”</h3>
                <p>리스트를 링크로 보내면 모두 같은 목록을 봐요. 내가 뭘 샀는지는 나만 보여요.</p>
              </div>
              <div>
                <p className="r"><KrSticker art="tee" />내 화면<em>보유 8/{n}</em></p>
                <p className="r"><KrSticker art="tee" />친구 화면<em>굿즈와 가격만</em></p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <Drip color="#2f4bff" />
      <section className="info">
        <div className="in">
          <h2>인스파이어, 딱 사흘.</h2>
          <div className="days">
            {KR_DAYS.map(([iso, d, w]) => <p key={iso}><b>{d}</b>{w}</p>)}
          </div>
          <dl className="facts">
            <div>
              <dt>내한 MD는 언제 나와요?</dt>
              <dd>판매 시간과 원화 가격은 아직 공개 전이에요. <a href={KR_SHOW_URL} {...out}>라이브네이션 코리아</a> 공지를 확인해 주세요. 예매처에는 공연장이 NAVER Arena at INSPIRE로 나와 있기도 해요.</dd>
            </div>
            <div>
              <dt>월드투어 티셔츠</dt>
              <dd>공식이 월드투어 공연장에서 판다고 밝힌 굿즈예요. ¥5,500이고, <a href={KR_TEE_URL} {...out}>일본 공식 온라인 스토어</a>에서도 12/24 19:00부터 한정 수량으로 팔아요. 1인 3장까지. 한국에서 받으려면 배송 대행이 필요해요.</dd>
            </div>
            <div>
              <dt>가격 출처</dt>
              <dd><a href="https://reissuerecords.net/goods/" {...out}>요네즈 켄시 공식 사이트</a>의 엔화 가격이에요(12/23 확인). 색상만 다른 상품은 1종으로 셌고, 사은품 쇼핑백은 뺐어요.</dd>
            </div>
          </dl>
        </div>
      </section>

      <Drip color="#c8ff2e" />
      <section className="faq">
        <div className="in">
          <h2>지르기 전에</h2>
          {KR_FAQ(rate, fx.date).map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>
                {f.a}
                {f.fx && <> 환율 출처: <a href={FX_SOURCE_URL} {...out}>ExchangeRate-API</a></>}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="end">
        <div className="in">
          <KrMascot />
          <h2>텅장 될 준비 됐어?</h2>
          <p>줄 서기 전에, 리스트부터.</p>
          <CtaTrack className="go" href={KR_LIST_PATH}>GHOST 굿즈 리스트 열기</CtaTrack>
        </div>
      </section>
      <KrFooter />
    </>
  );
}
