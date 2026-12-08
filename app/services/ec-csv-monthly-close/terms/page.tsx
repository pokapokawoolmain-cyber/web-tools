import type { Metadata } from "next";
import { SELLER, TERMS_EFFECTIVE_DATE, TEXT, TOKUSHOHO_PATH } from "@/lib/pro/commerce";
import { PRO_BASE_PATH, STANDARD_EXCLUDES, standardIncludes } from "@/lib/pro/product";
import { LegalSection, LegalShell } from "@/components/sns-starter-kit/legal/LegalShell";

export const metadata: Metadata = {
  title: { absolute: "サービス利用規約｜EC / CSV 月次締めオートパック | ToolBoxJP" },
  description: "EC / CSV 月次締めオートパックのサービス利用規約です。サービスの範囲・納期・保証・返金・お預かりするデータの取り扱いを定めます。",
  alternates: { canonical: `https://www.toolboxjp.com${PRO_BASE_PATH}/terms` },
};

const UL = ({ items }: { items: readonly React.ReactNode[] }) => (
  <ul className="list-disc pl-5 space-y-1">
    {items.map((x, i) => (
      <li key={i}>{x}</li>
    ))}
  </ul>
);

export default function ProTermsPage() {
  return (
    <LegalShell
      title="サービス利用規約"
      updated={TERMS_EFFECTIVE_DATE}
      backHref={PRO_BASE_PATH}
      backLabel="EC / CSV 月次締めオートパック"
    >
      <p>
        この規約は、{SELLER.name}（以下「当方」）が提供する「{TEXT.product}」（以下「本サービス」）のお申し込みと利用に適用されます。お申し込みの手続きを完了した方（以下「お客様」）は、この規約に同意したものとします。ToolBoxJP の無料ツールの利用規約とは別のものです。
      </p>

      <LegalSection title="第1条（サービスの内容）">
        <p>{TEXT.form}</p>
        <p>本サービスに含まれるものは次のとおりです。</p>
        <UL items={standardIncludes()} />
        <p>次のものは本サービスに含まれません。</p>
        <UL items={STANDARD_EXCLUDES} />
        <p>{TEXT.env}</p>
      </LegalSection>

      <LegalSection title="第2条（契約の成立）">
        <p>お客様が支払い画面でお申し込みを確定し、決済が完了した時点で、契約が成立します。決済が完了しなかった場合、契約は成立しません。</p>
      </LegalSection>

      <LegalSection title="第3条（進め方）">
        <p>本サービスは、打ち合わせを行わず、ご注文ページ上のやり取りで進めます。</p>
        <UL
          items={[
            "お客様は、ご注文ページで作成するツールの内容をご記入いただき、実際の形式がわかるファイルを提出します。",
            "当方は、ご記入内容から仕様と受け入れ基準（期待値）を組み立て、ご注文ページに提示します。",
            "お客様が仕様に同意された時点で、制作を開始します。同意されるまで制作は始まりません。",
            "当方は、合意した受け入れ基準との照合を含む動作確認を行ったうえで、ご注文ページから納品します。",
          ]}
        />
      </LegalSection>

      <LegalSection title="第4条（納期）">
        <p>{TEXT.deliveryTiming}</p>
        <p>{TEXT.businessDays}</p>
        <p>{TEXT.deliveryMethod}</p>
      </LegalSection>

      <LegalSection title="第5条（不具合の修正）">
        <p>{TEXT.warranty}</p>
        <p>不具合のご申告は、ご注文ページの修正受付からお願いします。</p>
      </LegalSection>

      <LegalSection title="第6条（キャンセル・返金）">
        <UL items={TEXT.refund} />
      </LegalSection>

      <LegalSection title="第7条（お預かりするデータの取り扱い）">
        <UL items={TEXT.data} />
        <p>
          この条に定めのない事項は、ToolBoxJP の
          <a href="/privacy" className="underline underline-offset-2">プライバシーポリシー</a>
          によります。
        </p>
      </LegalSection>

      <LegalSection title="第8条（お客様に守っていただくこと）">
        <UL
          items={[
            "第三者の権利を侵害するデータ、法令に違反するデータを提出しないこと。",
            "ご注文ページのURLを第三者に公開しないこと（URLを知っている人は、ご注文の内容を閲覧できます）。",
            "納品されたツールを、お客様の業務以外の目的で第三者へ販売・配布しないこと。",
          ]}
        />
      </LegalSection>

      <LegalSection title="第9条（成果物の権利）">
        <p>納品したツールは、お客様の業務のために、期間の制限なく利用・改変できます。ツールの汎用的な部分（集計の仕組みなど）の権利は当方に留保され、当方は他のサービスにも利用できます。ただし、お客様のデータや、お客様の業務に固有の設定は、他のお客様のために利用しません。</p>
      </LegalSection>

      <LegalSection title="第10条（責任の範囲）">
        <p>集計結果は、お客様ご自身で内容をご確認のうえご利用ください。本サービスは会計・税務上の判断を行うものではありません。</p>
        <p>本サービスに関してお客様に損害が生じた場合の当方の責任は、法令の定めるところによります。</p>
      </LegalSection>

      <LegalSection title="第11条（規約の変更）">
        <p>当方は、必要に応じてこの規約を変更できます。変更後の規約は、このページに掲載した時点から効力を生じます。ただし、変更前に成立した契約には、お客様に不利な変更を適用しません。</p>
      </LegalSection>

      <LegalSection title="第12条（準拠法）">
        <p>この規約は、日本法に準拠します。</p>
      </LegalSection>

      <LegalSection title="お問い合わせ">
        <p>
          <a href="/contact" className="underline underline-offset-2">お問い合わせフォーム</a>
          （お問い合わせの種類は「その他」を選び、ご注文ページのURLを添えてください。販売事業者の情報は
          <a href={TOKUSHOHO_PATH} className="underline underline-offset-2">特定商取引法に基づく表記</a>
          をご覧ください）
        </p>
      </LegalSection>
    </LegalShell>
  );
}
