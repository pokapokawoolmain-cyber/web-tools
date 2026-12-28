"use client";
import { useState } from "react";
import Link from "next/link";
import { Send } from "lucide-react";
import { ForeignTransferNotice } from "@/components/sns-starter-kit/legal/ForeignTransferNotice";
import { INQUIRY_NOTICE_VERSION, INQUIRY_RECIPIENTS, INQUIRY_TEXT } from "@/lib/sns-starter-kit/foreign-transfer";

// =========================================================================
// お問い合わせフォーム（ToolBox 全体・SNS Starter Kit の正規の受付の入口。購入前の方も使える）
// - 送信の前に、外国にある事業者（Vercel・Supabase・Resend・Google）への提供の情報を示し、未チェックの欄で同意を取る
// - 送信は /contact/send（ACOS が受け付ける）。ACOS で同意と表示の版を確かめ、同意の記録を残してから販売者のメールへ送る
//   （未同意・不備なら送らない）。結果の画面は ACOS が返す
// - 以前の版は Google フォームへ仮の項目番号で送っており、内容が届いていなかった（2026-12-08 に作り直し）
// =========================================================================

const CATEGORY_OPTIONS: [string, string][] = [
  ["toolbox", "ToolBox のツールのご質問・不具合・ご要望"],
  ["sns-presale", "SNS Starter Kit 購入前のご質問"],
  ["sns-support", "SNS Starter Kit 購入後のサポート"],
  ["seller-info", "販売者の住所・電話番号の開示請求（特定商取引法）"],
  ["personal-data", "保有個人データの開示・訂正・利用停止等の請求"],
  ["other", "その他"],
];

const input =
  "w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-slate-800 dark:text-zinc-200 text-[14px] focus:outline-none focus:ring-2 focus:ring-blue-300 dark:focus:ring-blue-700";
const label = "block text-[13px] font-semibold text-slate-700 dark:text-zinc-300 mb-1.5";

export function ContactForm() {
  const [message, setMessage] = useState("");
  const [category, setCategory] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [sending, setSending] = useState(false);

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      <div className="bg-gradient-to-br from-slate-50 to-blue-50 dark:from-zinc-950 dark:to-zinc-900 border-b border-slate-100 dark:border-zinc-800">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
          <nav aria-label="パンくずリスト" className="mb-4 text-sm text-slate-500">
            <ol className="flex items-center gap-1">
              <li><Link href="/" className="hover:text-slate-700 dark:hover:text-slate-300">ToolBox</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-slate-700 dark:text-slate-300">お問い合わせ</li>
            </ol>
          </nav>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">お問い合わせ</h1>
          <p className="text-slate-500 dark:text-slate-400 text-[14px] leading-relaxed">
            ToolBox のツール、SNS Starter Kit（購入前・購入後）、販売者の住所・電話番号の開示請求、個人情報の開示等の請求を受け付けます。
            入力いただいたメールアドレスへご返信します。
          </p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
        <form method="post" action="/contact/send" onSubmit={() => setSending(true)} className="space-y-6">
          <input type="hidden" name="notice_version" value={INQUIRY_NOTICE_VERSION} />
          {/* ボット避け（人には見えない欄。入力があれば送らない） */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
            <label>
              ウェブサイト
              <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
            </label>
          </div>

          <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30 rounded-2xl p-4 text-[13px] text-amber-700 dark:text-amber-400">
            ⚠️ 税務・法務の個別のご相談には対応できません。専門家にお問い合わせください。鍵・パスワード・<code>.env.local</code> の中身は書かないでください。
          </div>

          <div>
            <label htmlFor="c-name" className={label}>お名前 <span className="text-red-500 ml-1">*</span></label>
            <input id="c-name" name="name" type="text" required maxLength={100} placeholder="山田 太郎" className={input} />
          </div>

          <div>
            <label htmlFor="c-email" className={label}>メールアドレス <span className="text-red-500 ml-1">*</span></label>
            <input id="c-email" name="email" type="email" required maxLength={254} placeholder="example@email.com" className={input} />
          </div>

          <div>
            <label htmlFor="c-category" className={label}>お問い合わせの種類 <span className="text-red-500 ml-1">*</span></label>
            <select id="c-category" name="category" required value={category} onChange={(e) => setCategory(e.target.value)} className={input}>
              <option value="">選択してください</option>
              {CATEGORY_OPTIONS.map(([v, t]) => (
                <option key={v} value={v}>{t}</option>
              ))}
            </select>
            {category === "seller-info" && (
              <p className="text-[12px] text-slate-500 dark:text-zinc-400 mt-1">購入の前後を問わずご請求いただけます。購入番号・決済の情報・本人確認書類は不要です。</p>
            )}
          </div>

          {(category === "sns-support" || category === "personal-data") && (
            <div>
              <label htmlFor="c-purchase" className={label}>購入番号（お持ちの場合）</label>
              <input id="c-purchase" name="purchase_id" type="text" maxLength={24} placeholder="SSK-20261201-ABC123" pattern="SSK-\d{8}-[0-9A-F]{6}" className={input} />
            </div>
          )}

          <div>
            <label htmlFor="c-message" className={label}>お問い合わせの内容 <span className="text-red-500 ml-1">*</span></label>
            <textarea
              id="c-message"
              name="message"
              required
              rows={6}
              maxLength={5000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="ご質問・ご要望の内容をお書きください。不具合のご報告は、お使いのブラウザ・端末も添えてください。"
              className={`${input} resize-none`}
            />
            <p className="text-[12px] text-slate-400 dark:text-zinc-500 mt-1">{message.length} / 5,000 文字</p>
          </div>

          <ForeignTransferNotice title="送信の前に：外国にある事業者への提供について" intro={INQUIRY_TEXT.intro} recipients={INQUIRY_RECIPIENTS} />

          <label className="flex items-start gap-3 cursor-pointer text-[14px] text-slate-700 dark:text-zinc-300">
            <input
              type="checkbox"
              name="consent"
              value="agree"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-1 w-5 h-5 accent-blue-600 cursor-pointer"
            />
            <span>
              {INQUIRY_TEXT.consentLabel}
              <span className="block text-[12px] text-slate-500 dark:text-zinc-400">
                （{INQUIRY_TEXT.refusalNote}ほかの取扱いは
                <Link href="/privacy" className="text-blue-600 dark:text-blue-400 hover:underline">プライバシーポリシー</Link>
                をご覧ください。）
              </span>
            </span>
          </label>

          <button
            type="submit"
            disabled={!agreed || sending}
            className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 dark:disabled:bg-zinc-700 text-white font-semibold text-[15px] transition-colors"
          >
            <Send className="w-4 h-4" />
            {sending ? "送信しています…" : "同意して送信する"}
          </button>
          <p className="text-[12px] text-slate-400 dark:text-zinc-500 text-center">ご返信は、入力いただいたメールアドレスへお送りします。</p>
        </form>
      </div>
    </div>
  );
}
