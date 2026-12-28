"use client";
// ============================================================
// 要件フォーム（§5 / CEO Product Direction）
//
// schema.ts の定義から描画する。項目を足すときこのファイルは触らない。
//
// CEO Direction の要点:
//   ここは顧客が実際の業務データを提出する画面。
//   商品ページだけ綺麗で、ここが管理画面に見える状態にしない。
//   同じ Clean / Calm / Professional / Safe を維持する。
//
// UXの判断:
//   - 節ごとに1画面。1ページに全項目を出すと確実に離脱する。
//   - 入力の目的（なぜ聞くのか）を必要な箇所に短く添える。
//   - 大量のファイル提出は Desktop 推奨である旨を正直に案内する（§17）。
//   - サンプルCSVを添付すると列名を自動で読み取る（顧客の入力を減らす）。
// ============================================================
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2, Plus, Upload, X } from "lucide-react";
import {
  CRITERION_SEPARATOR,
  FIELDS,
  SECTIONS,
  fieldsOf,
  validateAnswers,
  type RequirementsField,
} from "@/lib/pro/requirements/schema";
import { STANDARD_LIMITS } from "@/lib/pro/product";
import { parseCsv } from "@/lib/pro/engine/csv";
import { trackProRequirementsComplete, trackProRequirementsStart } from "@/lib/analytics/track";
import {
  Container,
  PRIMARY_BUTTON,
  QUIET_BUTTON,
  SECONDARY_BUTTON,
  SURFACE,
  TEXT,
} from "./ui";

type Answers = Record<string, string | string[]>;

interface UploadedFile {
  id: string;
  name: string;
  sizeBytes: number;
}

/**
 * 節ごとの「なぜ聞くのか」。
 * 業務データを出してもらう以上、目的が分からない質問を並べない。
 */
const SECTION_PURPOSE: Record<string, string> = {
  environment: "納品するツールが、お使いのパソコンで確実に動くようにするためです。",
  input: "毎月あつかうファイルの形を正確に把握し、読み取り処理を合わせるためです。",
  current_work: "いまの手順のどこを置きかえるのかを、認識のずれなく確定するためです。",
  rules: "ここでの取り決めが、そのまま集計結果の数字を左右します。",
  output: "納品する集計表の形を確定します。",
  verification: "完成したツールが正しいかを、お客様の数字で検証するためです。",
};

export function RequirementsForm({
  token,
  initialAnswers,
  initialFiles,
}: {
  token: string;
  initialAnswers: Answers;
  initialFiles: UploadedFile[];
}) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>(initialAnswers);
  const [files, setFiles] = useState<UploadedFile[]>(initialFiles);
  const [issues, setIssues] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    trackProRequirementsStart();
  }, []);

  const section = SECTIONS[step];
  const sectionFields = fieldsOf(section.id);
  const isLast = step === SECTIONS.length - 1;

  const setValue = (id: string, value: string | string[]) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
    setIssues((prev) => {
      if (!prev[id]) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  /** この節の必須項目だけを検証する。次の節の未入力で止めない。 */
  const validateSection = (): boolean => {
    const all = validateAnswers(answers);
    const ids = new Set(sectionFields.map((f) => f.id));
    const here = all.filter((i) => ids.has(i.fieldId));
    if (here.length === 0) return true;
    setIssues(Object.fromEntries(here.map((i) => [i.fieldId, i.message])));
    return false;
  };

  const next = () => {
    if (!validateSection()) return;
    setStep((s) => Math.min(SECTIONS.length - 1, s + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const back = () => {
    setStep((s) => Math.max(0, s - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submit = async () => {
    const all = validateAnswers(answers);
    if (all.length > 0) {
      setIssues(Object.fromEntries(all.map((i) => [i.fieldId, i.message])));
      // 最初に問題がある節へ戻す。どこが悪いのか分からない状態にしない。
      const firstField = FIELDS.find((f) => f.id === all[0].fieldId);
      const sectionIndex = SECTIONS.findIndex((s) => s.id === firstField?.section);
      if (sectionIndex >= 0) setStep(sectionIndex);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const response = await fetch(`/api/pro/orders/${token}/requirements`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.message ?? "送信に失敗しました。");
        if (Array.isArray(data.issues)) {
          setIssues(
            Object.fromEntries(
              (data.issues as { fieldId: string; message: string }[]).map((i) => [i.fieldId, i.message])
            )
          );
        }
        setSubmitting(false);
        return;
      }

      const criteria = Array.isArray(answers.expected_results) ? answers.expected_results.length : 0;
      trackProRequirementsComplete({ fileCount: files.length, criteriaCount: criteria });
      router.push(`/orders/${token}`);
    } catch {
      setError("通信に失敗しました。");
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      <Container className="py-10 sm:py-14">
        {/* 進捗 */}
        <div className="mb-9">
          <div className="mb-2.5 flex items-center justify-between gap-4">
            <p className={`text-[13px] ${TEXT.muted}`}>
              <span className="tabular-nums font-medium">{step + 1}</span>
              <span className={TEXT.meta}> / {SECTIONS.length}</span>
            </p>
            <a
              href={`/orders/${token}`}
              className={`text-[13px] ${TEXT.muted} hover:text-slate-900 hover:underline`}
            >
              ご注文ページへ戻る
            </a>
          </div>
          <div
            className="h-1 w-full overflow-hidden rounded-full bg-slate-200"
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={SECTIONS.length}
            aria-valuenow={step + 1}
            aria-label="記入の進捗"
          >
            <div
              className="h-full bg-blue-700 transition-all duration-300"
              style={{ width: `${((step + 1) / SECTIONS.length) * 100}%` }}
            />
          </div>
        </div>

        <h1
          className={`text-[22px] sm:text-[24px] font-semibold tracking-tight ${TEXT.heading} mb-2.5`}
        >
          {section.title}
        </h1>
        <p className={`text-[14.5px] leading-[1.85] ${TEXT.body} mb-2`}>{section.description}</p>
        {SECTION_PURPOSE[section.id] && (
          <p className={`text-[13.5px] leading-[1.8] ${TEXT.muted} mb-9`}>
            {SECTION_PURPOSE[section.id]}
          </p>
        )}

        <div className="space-y-8">
          {sectionFields.map((field) => (
            <Field
              key={field.id}
              field={field}
              value={answers[field.id]}
              issue={issues[field.id]}
              onChange={(v) => setValue(field.id, v)}
            />
          ))}

          {/* 入力ファイルの節にだけ、ファイル提出欄を出す。 */}
          {section.id === "input" && (
            <FileUploader
              token={token}
              files={files}
              onChange={setFiles}
              onColumnsDetected={(columns) => {
                // 既に手入力がある場合は上書きしない。
                const current = answers.columns;
                const hasValue = Array.isArray(current) ? current.length > 0 : Boolean(current);
                if (!hasValue) setValue("columns", columns);
              }}
            />
          )}
        </div>

        {error && (
          <p
            role="alert"
            className="mt-7 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] leading-[1.75] text-red-800"
          >
            {error}
          </p>
        )}

        <div className={`mt-10 flex items-center justify-between gap-4 border-t ${SURFACE.border} pt-6`}>
          <button type="button" onClick={back} disabled={step === 0} className={QUIET_BUTTON}>
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            戻る
          </button>

          {isLast ? (
            <button
              type="button"
              onClick={submit}
              disabled={submitting}
              className={PRIMARY_BUTTON}
            >
              {submitting && <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />}
              この内容で送信する
            </button>
          ) : (
            <button type="button" onClick={next} className={SECONDARY_BUTTON}>
              次へ
            </button>
          )}
        </div>

        {isLast && (
          <p className={`mt-3 text-right text-[13px] ${TEXT.muted}`}>
            送信後に内容をご確認いただく画面が出ます。この時点ではまだ制作は始まりません。
          </p>
        )}
      </Container>
    </div>
  );
}

// ------------------------------------------------------------
// 個別フィールド
// ------------------------------------------------------------

const INPUT_BASE =
  "w-full rounded-lg border bg-white px-4 py-3 text-[15px] text-slate-900 placeholder:text-slate-400 " +
  "focus:outline-none focus:ring-1 transition-colors";

function Field({
  field,
  value,
  issue,
  onChange,
}: {
  field: RequirementsField;
  value: string | string[] | undefined;
  issue?: string;
  onChange: (value: string | string[]) => void;
}) {
  const describedBy = [field.help ? `${field.id}-help` : null, issue ? `${field.id}-error` : null]
    .filter(Boolean)
    .join(" ");

  const inputClass = `${INPUT_BASE} ${
    issue
      ? "border-red-400 focus:border-red-500 focus:ring-red-500"
      : `${SURFACE.border} focus:border-blue-700 focus:ring-blue-700`
  }`;

  return (
    <div>
      <label htmlFor={field.id} className={`block text-[15px] font-medium ${TEXT.heading} mb-1`}>
        {field.label}
        {!field.required && (
          <span className={`ml-2 text-[12.5px] font-normal ${TEXT.meta}`}>任意</span>
        )}
      </label>
      {field.help && (
        <p id={`${field.id}-help`} className={`text-[13px] leading-[1.8] ${TEXT.muted} mb-3`}>
          {field.help}
        </p>
      )}

      {field.type === "single" && (
        <div className="space-y-2" role="radiogroup" aria-labelledby={field.id}>
          {field.options?.map((opt) => {
            const active = value === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChange(opt.value)}
                aria-pressed={active}
                className={`w-full rounded-lg border px-4 py-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 ${
                  active
                    ? "border-blue-700 bg-blue-50"
                    : `${SURFACE.border} bg-white hover:border-slate-400 hover:bg-slate-50`
                }`}
              >
                <span className={`block text-[14.5px] leading-[1.6] ${TEXT.heading}`}>
                  {opt.label}
                </span>
                {opt.hint && (
                  <span className={`mt-1 block text-[12.5px] leading-[1.7] ${TEXT.muted}`}>
                    {opt.hint}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {field.type === "multi" && (
        <div className="flex flex-wrap gap-2">
          {field.options?.map((opt) => {
            const selected = Array.isArray(value) && value.includes(opt.value);
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  const current = Array.isArray(value) ? value : [];
                  onChange(selected ? current.filter((v) => v !== opt.value) : [...current, opt.value]);
                }}
                aria-pressed={selected}
                className={`rounded-lg border px-4 py-2.5 text-[14px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 ${
                  selected
                    ? "border-blue-700 bg-blue-50 font-medium text-blue-900"
                    : `${SURFACE.border} bg-white ${TEXT.body} hover:border-slate-400 hover:bg-slate-50`
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      )}

      {field.type === "text" && (
        <input
          id={field.id}
          type="text"
          value={typeof value === "string" ? value : ""}
          placeholder={field.placeholder}
          aria-describedby={describedBy || undefined}
          aria-invalid={Boolean(issue)}
          onChange={(e) => onChange(e.target.value)}
          className={inputClass}
        />
      )}

      {field.type === "number" && (
        <input
          id={field.id}
          type="number"
          inputMode="numeric"
          min={field.min}
          max={field.max}
          value={typeof value === "string" ? value : ""}
          aria-describedby={describedBy || undefined}
          aria-invalid={Boolean(issue)}
          onChange={(e) => onChange(e.target.value)}
          className={inputClass}
        />
      )}

      {field.type === "textarea" && (
        <textarea
          id={field.id}
          rows={5}
          value={typeof value === "string" ? value : ""}
          placeholder={field.placeholder}
          aria-describedby={describedBy || undefined}
          aria-invalid={Boolean(issue)}
          onChange={(e) => onChange(e.target.value)}
          className={`${inputClass} resize-y leading-[1.85]`}
        />
      )}

      {field.type === "columns" && (
        <ColumnsField value={Array.isArray(value) ? value : []} onChange={onChange} id={field.id} />
      )}

      {field.type === "criteria" && (
        <CriteriaField value={Array.isArray(value) ? value : []} onChange={onChange} />
      )}

      {issue && (
        <p id={`${field.id}-error`} role="alert" className="mt-2 text-[13px] text-red-700">
          {issue}
        </p>
      )}
    </div>
  );
}

/** 列名の入力。1行1列で受け取り、配列として保持する。 */
function ColumnsField({
  value,
  onChange,
  id,
}: {
  value: string[];
  onChange: (v: string[]) => void;
  id: string;
}) {
  return (
    <div>
      <textarea
        id={id}
        rows={6}
        value={value.join("\n")}
        placeholder={"売上日\n店舗名\n商品コード\n売上金額"}
        onChange={(e) => onChange(e.target.value.split("\n").map((s) => s.trim()).filter(Boolean))}
        className={`${INPUT_BASE} ${SURFACE.border} focus:border-blue-700 focus:ring-blue-700 resize-y font-mono text-[14px] leading-[1.8]`}
      />
      {value.length > 0 && (
        <p className={`mt-2 text-[12.5px] ${TEXT.muted}`}>
          {value.length}件の列名を読み取っています。
        </p>
      )}
    </div>
  );
}

/**
 * Expected Result の入力（§10）。
 * 「説明」と「期待する値」を必ず組で取る。
 * 説明だけでは照合できず、値だけでは何の値か分からないため。
 */
function CriteriaField({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const rows = value.map((v) => {
    const [description, expectedValue] = v.split(CRITERION_SEPARATOR);
    return { description: description ?? "", expectedValue: expectedValue ?? "" };
  });

  const update = (index: number, key: "description" | "expectedValue", next: string) => {
    const copy = [...rows];
    copy[index] = { ...copy[index], [key]: next };
    onChange(copy.map((r) => `${r.description}${CRITERION_SEPARATOR}${r.expectedValue}`));
  };

  const add = () => onChange([...value, `${CRITERION_SEPARATOR}`]);
  const remove = (index: number) => onChange(value.filter((_, i) => i !== index));

  return (
    <div className="space-y-3">
      <div className={`rounded-lg border ${SURFACE.border} ${SURFACE.subtle} px-4 py-3`}>
        <p className={`text-[13px] leading-[1.8] ${TEXT.muted}`}>
          例：「2026年5月の売上合計」に対して「1,234,560」のように、
          すでに手作業で出している数字をご記入ください。
          納品前に、この値とツールの実行結果を1件ずつ照合してご報告します。
        </p>
      </div>

      {rows.map((row, i) => (
        <div key={i} className="flex items-start gap-2">
          <div className="flex-1 min-w-0">
            <label className="sr-only" htmlFor={`criterion-desc-${i}`}>
              確認する項目の説明
            </label>
            <input
              id={`criterion-desc-${i}`}
              type="text"
              value={row.description}
              placeholder="例: 2026年5月の売上合計"
              onChange={(e) => update(i, "description", e.target.value)}
              className={`${INPUT_BASE} ${SURFACE.border} focus:border-blue-700 focus:ring-blue-700 py-2.5 text-[14px]`}
            />
          </div>
          <div className="w-32 shrink-0">
            <label className="sr-only" htmlFor={`criterion-value-${i}`}>
              期待する値
            </label>
            <input
              id={`criterion-value-${i}`}
              type="text"
              value={row.expectedValue}
              placeholder="1,234,560"
              onChange={(e) => update(i, "expectedValue", e.target.value)}
              className={`${INPUT_BASE} ${SURFACE.border} focus:border-blue-700 focus:ring-blue-700 py-2.5 text-right text-[14px] tabular-nums`}
            />
          </div>
          <button
            type="button"
            onClick={() => remove(i)}
            aria-label={`${i + 1}行目を削除`}
            className="mt-1 shrink-0 rounded-lg p-2.5 text-slate-500 transition-colors hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
          >
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={add}
        className={`inline-flex items-center gap-2 rounded-lg border border-dashed ${SURFACE.border} px-4 py-2.5 text-[14px] ${TEXT.body} transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700`}
      >
        <Plus aria-hidden="true" className="h-4 w-4" />
        確認したい数字を追加
      </button>
    </div>
  );
}

// ------------------------------------------------------------
// ファイル提出
// ------------------------------------------------------------

function FileUploader({
  token,
  files,
  onChange,
  onColumnsDetected,
}: {
  token: string;
  files: UploadedFile[];
  onChange: (files: UploadedFile[]) => void;
  onColumnsDetected: (columns: string[]) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const upload = async (selected: FileList | null) => {
    if (!selected || selected.length === 0) return;
    setUploading(true);
    setMessage(null);

    // 最初の1ファイルから列名を読み取って入力の手間を減らす。
    // 読めなくてもアップロード自体は続行する。
    try {
      const bytes = new Uint8Array(await selected[0].arrayBuffer());
      const parsed = parseCsv(bytes);
      if (parsed.header.length > 0) onColumnsDetected(parsed.header);
    } catch {
      // 列名の自動読み取りは補助機能。失敗しても何も言わない。
    }

    const form = new FormData();
    for (const file of Array.from(selected)) form.append("file", file);
    form.append("kind", "customer_input");

    try {
      const response = await fetch(`/api/pro/orders/${token}/files`, { method: "POST", body: form });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setMessage(data.message ?? "アップロードに失敗しました。");
      } else {
        onChange([...files, ...(data.saved as UploadedFile[])]);
        const rejected = (data.rejected ?? []) as { name: string; message: string }[];
        if (rejected.length > 0) {
          setMessage(rejected.map((r) => `${r.name}: ${r.message}`).join(" / "));
        }
      }
    } catch {
      setMessage("通信に失敗しました。");
    }
    setUploading(false);
  };

  const remove = async (id: string) => {
    await fetch(`/api/pro/orders/${token}/files/${id}`, { method: "DELETE" });
    onChange(files.filter((f) => f.id !== id));
  };

  return (
    <div>
      <p className={`text-[15px] font-medium ${TEXT.heading} mb-1`}>
        サンプルファイル
        <span className={`ml-2 text-[12.5px] font-normal ${TEXT.meta}`}>任意</span>
      </p>
      <p className={`text-[13px] leading-[1.8] ${TEXT.muted} mb-3`}>
        実際の形式がわかるCSVを添付いただけると、列名を自動で読み取ります。
      </p>

      {/* 何を受け取り、どう扱うのかを、アップロードの前に示す */}
      <dl className={`rounded-lg border ${SURFACE.border} ${SURFACE.subtle} divide-y divide-slate-200 mb-4`}>
        {[
          ["対応形式", "CSV / TSV / テキスト（.csv .tsv .txt）"],
          ["容量の上限", `1ファイル ${STANDARD_LIMITS.maxFileSizeMb}MB まで`],
          ["何に使うか", "ファイルの形式を読み取り、処理と動作確認に使用します"],
          ["どう扱われるか", "ご注文ごとに分けて保管し、外部のAIサービスへ送信しません"],
          ["個人情報", "お名前・取引先名などは別の文字に置きかえてかまいません"],
        ].map(([label, value]) => (
          <div key={label} className="grid gap-0.5 px-4 py-2.5 sm:grid-cols-[130px_1fr] sm:gap-4">
            <dt className={`text-[12.5px] ${TEXT.muted}`}>{label}</dt>
            <dd className={`text-[13px] leading-[1.7] ${TEXT.body}`}>{value}</dd>
          </div>
        ))}
      </dl>

      <label
        className={`flex cursor-pointer items-center justify-center gap-2.5 rounded-lg border border-dashed ${SURFACE.border} px-4 py-6 text-[14.5px] ${TEXT.body} transition-colors hover:border-slate-400 hover:bg-slate-50`}
      >
        {uploading ? (
          <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
        ) : (
          <Upload aria-hidden="true" className="h-4 w-4 text-slate-500" />
        )}
        {uploading ? "アップロードしています…" : "CSVファイルを選ぶ"}
        <input
          type="file"
          multiple
          accept=".csv,.tsv,.txt"
          className="sr-only"
          onChange={(e) => upload(e.target.files)}
          disabled={uploading}
        />
      </label>

      {/* §17: モバイルで無理をさせない。正直に案内する。 */}
      <p className={`mt-2.5 text-[12.5px] leading-[1.7] ${TEXT.muted}`}>
        ファイルを何個も選ぶ場合は、パソコンからの操作をおすすめします。
      </p>

      {message && (
        <p role="alert" className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-[13px] text-amber-900">
          {message}
        </p>
      )}

      {files.length > 0 && (
        <ul className={`mt-4 divide-y divide-slate-200 rounded-lg border ${SURFACE.border}`}>
          {files.map((f) => (
            <li key={f.id} className="flex items-center gap-3 px-4 py-3">
              <span className={`min-w-0 flex-1 truncate text-[14px] ${TEXT.body}`}>{f.name}</span>
              <span className={`shrink-0 text-[12.5px] tabular-nums ${TEXT.meta}`}>
                {Math.max(1, Math.round(f.sizeBytes / 1024)).toLocaleString("ja-JP")} KB
              </span>
              <button
                type="button"
                onClick={() => remove(f.id)}
                aria-label={`${f.name} を削除`}
                className="shrink-0 rounded-lg p-2 text-slate-500 transition-colors hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
