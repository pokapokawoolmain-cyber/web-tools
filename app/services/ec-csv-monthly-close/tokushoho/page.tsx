import type { Metadata } from "next";
import { SELLER, TERMS_EFFECTIVE_DATE, TERMS_PATH, TEXT } from "@/lib/pro/commerce";
import { PRO_BASE_PATH } from "@/lib/pro/product";
import { LegalShell, TermTable } from "@/components/sns-starter-kit/legal/LegalShell";

export const metadata: Metadata = {
  title: { absolute: "特定商取引法に基づく表記｜EC / CSV 月次締めオートパック | ToolBoxJP" },
  description: "EC / CSV 月次締めオートパックの販売に関する、特定商取引法に基づく表記です。",
  alternates: { canonical: `https://www.toolboxjp.com${PRO_BASE_PATH}/tokushoho` },
};

export default function ProTokushohoPage() {
  return (
    <LegalShell
      title="特定商取引法に基づく表記"
      updated={TERMS_EFFECTIVE_DATE}
      backHref={PRO_BASE_PATH}
      backLabel="EC / CSV 月次締めオートパック"
    >
      <TermTable
        rows={[
          ["販売事業者", SELLER.name],
          ["運営統括責任者", SELLER.representative],
          ["所在地", SELLER.addressNote],
          ["電話番号", SELLER.phoneNote],
          ["お問い合わせ先", <><a key="m" href="/contact" className="underline underline-offset-2">お問い合わせフォーム</a>（ご注文の前後を問いません。送信の前に、外国にある事業者への提供の情報をお示しし、同意をいただきます）</>],
          ["サービス名", TEXT.product],
          ["販売価格", TEXT.price],
          ["サービスの内容", TEXT.form],
          ["商品代金以外の必要料金", TEXT.external],
          ["支払方法", TEXT.payMethod],
          ["支払時期", TEXT.payTiming],
          ["領収書", TEXT.invoice],
          ["引渡時期", <>{TEXT.deliveryTiming}{TEXT.businessDays}</>],
          ["引渡方法", TEXT.deliveryMethod],
          ["動作環境", TEXT.env],
          ["不具合の修正（保証）", TEXT.warranty],
          [
            "キャンセル・返金",
            <ul key="r" className="list-disc pl-5 space-y-1">
              {TEXT.refund.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>,
          ],
          ["購入の確定前のキャンセル", TEXT.cancelBeforeConfirm],
          [
            "その他の条件",
            <a key="t" href={TERMS_PATH} className="underline underline-offset-2">サービス利用規約</a>,
          ],
        ]}
      />
    </LegalShell>
  );
}
