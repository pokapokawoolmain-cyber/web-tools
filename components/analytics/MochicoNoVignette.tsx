"use client";
// ============================================================
// Mochico では全画面広告（AdSense のモバイル全画面・ビネット）だけを出さない
//   * AdSense 公式の方法：リンクに data-google-vignette="false" を付ける
//     https://support.google.com/adsense/answer/16853623
//   * 対象は「Mochico の画面にあるリンク」と「ほかのページから Mochico へ行くリンク」
//   * ほかの自動広告（記事内・画面下の帯など）と、ToolBox のほかのリンクはそのまま
//   * リンクを押した以外のきっかけ（タブに戻ったときなど）の全画面広告は、この属性では止まらない。
//     止めるには AdSense 管理画面の「オーバーレイ フォーマット」で設定する
// ============================================================
import { useEffect } from "react";
import { usePathname } from "next/navigation";

const ATTR = "data-google-vignette";
const MOCHICO_RE = /^\/mochico(\/|$)/;

export function MochicoNoVignette() {
  const pathname = usePathname();
  useEffect(() => {
    const here = MOCHICO_RE.test(pathname ?? "");
    const mark = () => {
      document.querySelectorAll<HTMLAnchorElement>("a[href]").forEach((a) => {
        const stop = here || (a.origin === location.origin && MOCHICO_RE.test(a.pathname));
        if (stop) {
          if (a.getAttribute(ATTR) !== "false") a.setAttribute(ATTR, "false");
        } else if (a.hasAttribute(ATTR)) a.removeAttribute(ATTR); // 共通のヘッダー等は画面を移っても残るので戻す
      });
    };
    mark();
    // あとから増えるリンク（メニュー・シートなど）にも付ける。1フレームに1回だけまとめて処理する
    let queued = 0;
    const mo = new MutationObserver(() => {
      if (queued) return;
      queued = requestAnimationFrame(() => {
        queued = 0;
        mark();
      });
    });
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["href"] });
    return () => {
      mo.disconnect();
      if (queued) cancelAnimationFrame(queued);
    };
  }, [pathname]);
  return null;
}
