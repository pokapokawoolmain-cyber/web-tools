// 韓国版の紹介ページ（/mochico/kr）と韓国語の一覧（/mochico/kr/list）の共通の枠
//   見出しの書体は、使う文字だけに絞った Bagel Fat One（SIL OFL）。
//   見出し・ボタンの文言を変えたら、書体も作り直す（足りない文字は端末の書体で表示される）
import localFont from "next/font/local";
import "./kr.css";

const head = localFont({ src: "./_fonts/bagel-fat-one-subset.woff2", variable: "--mkr-head", display: "swap", adjustFontFallback: false });

export default function KrLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="ko" className={head.variable}>
      {children}
    </div>
  );
}
