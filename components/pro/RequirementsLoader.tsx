"use client";
// ============================================================
// 要件フォームのデータ読み込み（Operation 04.1）
//
// 以前はページ（Server Component）が store から
// order.requirements と提出済みファイルを読んで props で渡していた。
// Vercel ではページとAPIが別インスタンスになり store を共有しないため、
// 取得経路を /api/pro/orders/[token] へ一本化する。
//
// フォーム本体（RequirementsForm）は変更していない。
// ============================================================
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { RequirementsForm } from "./RequirementsForm";
import { Container, TEXT } from "./ui";

type Answers = Record<string, string | string[]>;

interface UploadedFile {
  id: string;
  name: string;
  sizeBytes: number;
}

export function RequirementsLoader({ token }: { token: string }) {
  const [state, setState] = useState<"loading" | "ready" | "notfound" | "error">("loading");
  const [answers, setAnswers] = useState<Answers>({});
  const [files, setFiles] = useState<UploadedFile[]>([]);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const response = await fetch(`/api/pro/orders/${token}`, { cache: "no-store" });
        if (cancelled) return;

        if (response.status === 404) {
          setState("notfound");
          return;
        }
        const data = await response.json();
        if (cancelled) return;

        if (!response.ok || !data.ok) {
          setState("error");
          return;
        }

        setAnswers((data.order?.requirements ?? {}) as Answers);
        setFiles((data.files ?? []) as UploadedFile[]);
        setState("ready");
      } catch {
        if (!cancelled) setState("error");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [token]);

  if (state === "loading") {
    return (
      <Container className="py-20 text-center">
        <Loader2 aria-hidden="true" className="mx-auto mb-4 h-6 w-6 animate-spin text-slate-400" />
        <p className={`text-[14.5px] ${TEXT.muted}`}>読み込んでいます…</p>
      </Container>
    );
  }

  if (state === "notfound" || state === "error") {
    return (
      <Container className="py-14">
        <h1 className={`text-[22px] font-semibold tracking-tight ${TEXT.heading} mb-4`}>
          {state === "notfound" ? "ご注文が見つかりませんでした" : "読み込みに失敗しました"}
        </h1>
        <p className={`text-[15px] leading-[1.9] ${TEXT.body}`}>
          {state === "notfound"
            ? "URLが正しいかご確認ください。お申し込み完了画面に表示されたURLからお入りください。"
            : "通信に問題が発生しました。少し時間をおいて、ページを再読み込みしてください。"}
        </p>
      </Container>
    );
  }

  // 既存の記入内容があれば引き継いで再編集できる。
  return <RequirementsForm token={token} initialAnswers={answers} initialFiles={files} />;
}
