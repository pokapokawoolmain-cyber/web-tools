// シンガポール版の紹介ページ（/mochico/sg）と一覧（/mochico/sg/list）の共通の枠
//   見出しの書体は英数字だけに絞った Sofia Sans Extra Condensed（SIL OFL）
import localFont from "next/font/local";
import "./sg.css";

const head = localFont({ src: "./_fonts/sofia-xcond-900-subset.woff2", variable: "--msg-head", weight: "900", display: "swap", adjustFontFallback: false });

export default function SgLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="en-SG" className={head.variable}>
      {children}
    </div>
  );
}
