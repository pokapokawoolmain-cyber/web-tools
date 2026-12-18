"use client";
// ============================================================
// 決済完了（§4 / CEO Product Direction）
//
// 重要:
//   このページに到達したこと自体を「購入成立」にしない。
//   必ず /api/pro/checkout/verify を呼び、サーバー側で決済を確認し、
//   その応答をもって注文を確定させる。
//   purchase_success の計測も、検証が通ってから初めて送る。
//
// UXの狙い:
//   ご注文ページのURLが実質的な認証情報になるため、
//   「保存してください」を最も目立つ位置に置き、コピー手段も用意する。
// ============================================================
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, Copy, Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { trackProPurchaseSuccess } from "@/lib/analytics/track";
import { PRO_BASE_PATH } from "@/lib/pro/product";
import { Container, PRIMARY_BUTTON, SECONDARY_BUTTON, SURFACE, TEXT, TestModeNotice } from "./ui";

type State =
  | { kind: "verifying" }
  | { kind: "ok"; accessToken: string; amountJpy: number; testMode: boolean }
  | { kind: "error"; message: string };

export function CheckoutCompleteView() {
  const searchParams = useSearchParams();
  const [state, setState] = useState<State>({ kind: "verifying" });
  const [copied, setCopied] = useState(false);
  const ran = useRef(false);

  useEffect(() => {
    // 検証は1回だけ。StrictModeの二重実行で二重計測しない
    // （注文自体はサーバー側でも冪等に守られている）。
    if (ran.current) return;
    ran.current = true;

    const sessionId = searchParams.get("session");
    if (!sessionId) {
      setState({ kind: "error", message: "決済情報が見つかりませんでした。" });
      return;
    }

    (async () => {
      try {
        const response = await fetch("/api/pro/checkout/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId }),
        });
        const data = await response.json();
        if (!response.ok || !data.ok) {
          setState({ kind: "error", message: data.message ?? "決済を確認できませんでした。" });
          return;
        }

        setState({
          kind: "ok",
          accessToken: data.accessToken,
          amountJpy: data.amountJpy,
          testMode: data.testMode,
        });

        // 新規作成のときだけ計測する。リロードで売上が二重に立たないようにする。
        if (data.created) {
          trackProPurchaseSuccess({ amountJpy: data.amountJpy, testMode: data.testMode });
        }
      } catch {
        setState({ kind: "error", message: "通信に失敗しました。" });
      }
    })();
  }, [searchParams]);

  if (state.kind === "verifying") {
    return (
      <Container className="py-20 text-center">
        <Loader2 aria-hidden="true" className="mx-auto mb-4 h-6 w-6 animate-spin text-slate-400" />
        <p className={`text-[14.5px] ${TEXT.muted}`}>お支払いを確認しています…</p>
      </Container>
    );
  }

  if (state.kind === "error") {
    return (
      <div className="bg-white">
        <Container className="py-12 sm:py-16">
          <h1 className={`text-[22px] font-semibold tracking-tight ${TEXT.heading} mb-4`}>
            お支払いを確認できませんでした
          </h1>
          <p className={`text-[15px] leading-[1.9] ${TEXT.body} mb-3`}>{state.message}</p>
          <p className={`text-[14px] leading-[1.85] ${TEXT.muted} mb-8`}>
            お手数ですが、もう一度お試しください。
            すでにお支払いが完了している場合、二重に請求されることはありません。
          </p>
          <Link href={`${PRO_BASE_PATH}/checkout`} className={SECONDARY_BUTTON}>
            お申し込み画面へ戻る
          </Link>
        </Container>
      </div>
    );
  }

  const orderPath = `/orders/${state.accessToken}`;
  const orderUrl = typeof window !== "undefined" ? `${window.location.origin}${orderPath}` : orderPath;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(orderUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // クリップボードが使えない環境でも、URL自体は画面に表示されている。
    }
  };

  return (
    <div className="bg-white">
      <Container className="py-10 sm:py-14">
        <div
          aria-hidden="true"
          className="mb-6 grid h-11 w-11 place-items-center rounded-full border border-emerald-300 bg-emerald-50"
        >
          <Check className="h-5 w-5 text-emerald-700" strokeWidth={2.5} />
        </div>

        <h1 className={`text-[25px] font-semibold tracking-tight ${TEXT.heading} mb-4`}>
          お申し込みを承りました
        </h1>

        {state.testMode && <TestModeNotice className="mb-6" />}

        <p className={`text-[15.5px] leading-[1.9] ${TEXT.body} mb-9`}>
          続いて、作成するツールの内容をご記入ください。選択式が中心で、10分ほどで終わります。
        </p>

        {/* 注文URLは実質的な認証情報。最も強く保存を促す。 */}
        <section className={`rounded-xl border ${SURFACE.border} ${SURFACE.subtle} p-5 sm:p-6 mb-8`}>
          <h2 className={`text-[15px] font-semibold ${TEXT.heading} mb-2`}>
            このURLを保存してください
          </h2>
          <p className={`text-[13.5px] leading-[1.85] ${TEXT.muted} mb-4`}>
            お客様専用のご注文ページです。進行状況の確認・ファイルのご提出・納品物の受け取りは、
            すべてこのURLから行います。ブックマークに追加するか、ご自身宛てにメールでお送りください。
          </p>
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <code
              className={`flex-1 overflow-x-auto rounded-lg border ${SURFACE.border} bg-white px-3.5 py-2.5 font-mono text-[12.5px] ${TEXT.body}`}
            >
              {orderUrl}
            </code>
            <button type="button" onClick={copy} className={`${SECONDARY_BUTTON} shrink-0`}>
              {copied ? (
                <>
                  <Check aria-hidden="true" className="h-4 w-4" />
                  コピーしました
                </>
              ) : (
                <>
                  <Copy aria-hidden="true" className="h-4 w-4" />
                  URLをコピー
                </>
              )}
            </button>
          </div>
        </section>

        {/* 注文ページは GA4 を止めるため、全体を読み込み直す通常のリンクにする（lib/analytics/private-paths.ts） */}
        <a href={`${orderPath}/requirements`} className={`${PRIMARY_BUTTON} w-full sm:w-auto`}>
          内容の記入へ進む
        </a>
        <p className={`mt-3 text-[13px] ${TEXT.muted}`}>
          いますぐでなくてもかまいません。上のURLから、あとで再開できます。
        </p>
      </Container>
    </div>
  );
}
