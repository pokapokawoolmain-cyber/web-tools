// 台湾版の紹介ページ（/mochico/tw）と繁体字の一覧（/mochico/tw/list）の共通の枠
//   見出しの書体は、使う文字だけに絞ったもの（Bowlby One・LXGW Marker Gothic。どちらも SIL OFL）。
//   見出しの文言を変えたら、書体も作り直す（足りない文字は端末の書体で表示される）
import localFont from "next/font/local";
import "./tw.css";

const num = localFont({
  src: "./_fonts/bowlby-one-subset.woff2",
  variable: "--mtw-num",
  display: "swap",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+20, U+24, U+2b-39, U+41, U+4e, U+53-55, U+a5, U+2013" }],
});
const hand = localFont({ src: "./_fonts/lxgw-marker-gothic-subset.woff2", variable: "--mtw-hand", display: "swap", adjustFontFallback: false });

export default function TwLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="zh-Hant-TW" className={`${num.variable} ${hand.variable}`}>
      {children}
    </div>
  );
}
