# Product #01 — 販売開始セットアップ手順

EC / CSV 月次締めオートパック（59,800円）を本番で販売開始するために、
**人間が行う必要がある設定**をまとめる。コード側は実装済み。

対象読者: CEO（このリポジトリの開発は行っていない前提で、迷わない粒度で書く）。

---

## 現在の状態（2026-11-30 更新）

| 項目 | 状態 |
|---|---|
| 商品ページ・診断・デモ | 実装済み |
| 注文・要件・ファイル提出・顧客確認・QA・納品・修正受付・削除依頼 | 実装済み・E2E 51項目PASS |
| 決済（Stripe Checkout） | **実装済み**。`pro:stripe-test` 37項目PASS。**本番キー未設定**のため現在は MOCK |
| 決済完了通知（Webhook） | **実装済み**。支払い後にブラウザを閉じられても注文が作られる |
| 注文データの保存先（Supabase） | **実装済み**。ローカルのSupabaseで E2E 51項目PASS。**本番 `toolboxjp-production` にテーブル作成済み（2026-11-30）**・公開鍵から読めないことを本番で確認済み |
| 法務表示 | **実装済み**: `/services/ec-csv-monthly-close/tokushoho`・`/terms`、お申し込み画面の同意欄。返金条件は **CEO承認済み（2026-11-30）** |

**残りはすべて「人がする設定」だけ。** コードの変更は不要。

---

## STEP0: 返金・キャンセル条件の承認（CEO判断） — 承認済み（2026-11-30）

`lib/pro/commerce.ts` の `refund` の次の内容で承認済み（特商法表記・利用規約・同意欄の全部に同じ文が出る）。文言を変える場合は再承認が必要。

1. 仕様に同意する前 → 連絡でキャンセル・全額返金
2. 標準の範囲に収まらず制作できない → 全額返金
3. 当方都合で納期＋5営業日を過ぎる／保証期間の不具合を直せない → 全額返金
4. 仕様に同意し制作開始後のお客様都合 → 原則不可
5. 重複請求など当方原因・法令上の権利は制限の対象外
6. 返金は元の決済手段へ。返金手数料は当方負担

販売事業者の表記（氏名・屋号・連絡先・所在地の開示方法）は、SNS Starter Kit で承認済みのものをそのまま使っている。

---

## STEP1: Supabase（注文データの保存先）

**決定（2026-11-30 CEO）: SNS Starter Kit と同じ本番プロジェクト `toolboxjp-production`（ref `jxhvakzqtxocxwrdpyiw`・東京）に同居させる。**
テーブル名は `pro_` で始まり、SNS Kit の `sns_starter_kit_reservations` とは衝突しない。権限は service role のみ。
接続先・鍵は SNS Kit と同じ値になる（`PRO_SUPABASE_URL` = `SNS_KIT_SUPABASE_URL`、`PRO_SUPABASE_SERVICE_ROLE_KEY` = `SNS_KIT_SUPABASE_SERVICE_ROLE_KEY`）。

**適用済み（2026-11-30）。** 作業は不要。記録:

- `supabase db query --linked -f supabase/migrations/0001_pro_orders.sql` で適用（既存の `sns_starter_kit_reservations`・`sns-kit-delivery*` は変更なし）。
- 確認結果: 3テーブルとも RLS 有効・ポリシー無し、権限は service_role のみ、`pro-order-files` は非公開。
- 公開鍵（anon）での確認: 3テーブルとも `permission denied`、ストレージへのアップロードは拒否、一覧は空。
- 接続先・鍵は SNS Kit で設定済みの値をそのまま使う（新しく発行しない）。

やり直す場合は、同じ SQL を Supabase の `SQL Editor` で実行しても安全（`if not exists`・`on conflict do nothing`）。

> service role key はRLSをすべて無視できる。`NEXT_PUBLIC_` を付けず、Vercelの環境変数にだけ入れる。

---

## STEP2: Stripe（本番決済）

SNS Starter Kit で使っている Stripe アカウントをそのまま使える（同じアカウントで売っても、他商品の決済IDでこの商品の注文は作れないようにしてある）。

1. Stripe ダッシュボード → 開発者 → APIキー で本番の秘密キー（`sk_live_...`）を用意する。
   制限付きキー（`rk_live_...`）にする場合は「Checkout Sessions: 書き込み」を許可する。
2. 開発者 → Webhook → エンドポイントを追加
   - URL: `https://www.toolboxjp.com/api/pro/webhooks/stripe`
   - イベント: `checkout.session.completed`
   - 作成後の「署名シークレット」（`whsec_...`）を控える。
3. 支払い方法はカードのみ（コンビニ払い等は使わない設定にしてある）。

> 先に `sk_test_...` と テスト用の `whsec_...` で試すと、注文は `testMode: true` として記録され本番売上と区別される。

---

## STEP3: 環境変数の設定（Vercel）

`Vercel Dashboard → Project → Settings → Environment Variables → Production`

| 変数名 | 値 | 必須 |
|---|---|---|
| `PRO_STORE` | `supabase` | ✅ |
| `PRO_SUPABASE_URL` | `SNS_KIT_SUPABASE_URL` と同じ値 | ✅ |
| `PRO_SUPABASE_SERVICE_ROLE_KEY` | `SNS_KIT_SUPABASE_SERVICE_ROLE_KEY` と同じ値 | ✅ |
| `PRO_PAYMENT_PROVIDER` | `stripe` | ✅ |
| `STRIPE_SECRET_KEY` | STEP2の秘密キー | ✅ |
| `STRIPE_WEBHOOK_SECRET` | STEP2の署名シークレット | ✅ |
| `PRO_PAYMENT_SECRET` | 32文字以上のランダム文字列 | ✅ |
| `PRO_OPS_PASSWORD` | 制作運用コンソールの合言葉（8文字以上） | ✅ |
| `PRO_SALES_MODE` | `open` | ✅ |
| `PRO_MAX_CONCURRENT_ORDERS` | `2` | |

`PRO_PAYMENT_SECRET` の作り方（ターミナルで実行）:

```bash
openssl rand -base64 32
```

> `PRO_OPS_PASSWORD` が未設定だと、制作運用コンソールは**常にアクセスを拒否する**。
> 環境変数を変えたら、Vercel で再デプロイ（Redeploy）すると反映される。

---

## STEP4: 販売の停止・再開（CEOが自分で操作できる）

ページを編集する必要はない。環境変数を変えるだけで即座に切り替わる。

| やりたいこと | 設定 |
|---|---|
| 通常どおり販売する | `PRO_SALES_MODE=open` |
| 一時停止する（再開予定あり） | `PRO_SALES_MODE=paused` |
| 受付を止める（再開未定） | `PRO_SALES_MODE=closed` |
| 同時受注数の上限を変える | `PRO_MAX_CONCURRENT_ORDERS=3` など |

停止中も診断は受けられ、「対応可能だが現在は受付停止中」と正しく表示される。
進行中の注文が上限に達した場合は、**自動的に**購入ボタンが止まる。

---

## STEP5: 法務表示（実装済み）

- 特定商取引法に基づく表記: `/services/ec-csv-monthly-close/tokushoho`
- サービス利用規約（範囲・納期・保証・返金・データの扱い）: `/services/ec-csv-monthly-close/terms`
- お申し込み画面で、上の2つへの同意がないと支払いへ進めない
- 文言はすべて `lib/pro/commerce.ts` の1か所で管理している

---

## STEP6: 公開前の最終確認

```bash
npm run pro:qa          # 処理エンジンとセキュリティの自動確認（13項目）
npm run pro:stripe-test # Stripe決済・Webhook署名の確認（31項目・実キー不要）
npm run pro:perf    # 性能実測
npm run build       # ビルド確認
```

本番デプロイ後:

1. `/services/ec-csv-monthly-close` を開き、「テストモードです」の表示が
   **消えている**ことを確認する（`sk_live_` のときだけ消える）。
2. 実際に1件購入し、Stripe の決済ページ → 完了画面 → ご注文ページまで進むことを確認。
   確認後、`/pro/ops` で注文をキャンセルし、Stripe ダッシュボードから返金する。
3. Stripe ダッシュボードの Webhook 画面で、配信が成功（200）していることを確認。
4. `/pro/ops` を開き、合言葉で入れることを確認。
5. GA4のRealtimeで `pro_product_view` が記録されることを確認。

---

## STEP7: GA4カスタムディメンションの登録

`docs/REVENUE_0_SETUP.md` のSTEP2と同じ画面
（GA4管理画面 → プロパティ → データ表示 → カスタム定義）で、
次のパラメータを**イベントスコープ**で追加する。

| 表示名 | イベントパラメータ |
|---|---|
| Pro Diagnosis Status | `diagnosis_status` |
| Pro Purchase Enabled | `purchase_enabled` |
| Pro Test Mode | `test_mode` |
| Pro Revision Kind | `revision_kind` |
| Pro Demo | `demo_id` |

カスタム**指標**（イベントスコープ）:

| 表示名 | パラメータ | 用途 |
|---|---|---|
| Pro Diagnosis Elapsed | `elapsed_ms` | 診断の実所要時間。コピー表記の判断に使う |
| Pro Lead Time Hours | `lead_time_hours` | 決済から納品までの実測。納期表記の検証に使う |

登録日以降のイベントにしか反映されないため、**公開後なるべく早く**登録すること。

---

## 日々の運用

### 注文が入ったら

1. `/pro/ops` を開く（合言葉が必要）。
2. 顧客が仕様を確認済み（`CONFIRMED`）になったら「制作を開始」。
3. 制作後、「QA結果を記録」から10項目を記録する。
   - PASSにするには「何を確認したか」の記述が必須。
   - 期待値との照合は、実測値を `AC-01=1234560` の形式で入力すると
     **サーバー側が顧客の申告値と突き合わせて判定する**（自己申告は不可）。
4. QAが全項目PASSしたら「納品準備へ」。
5. 納品物をアップロードすると、顧客の注文ページに表示される。

### 顧客ファイルの削除依頼が来たら

保管期間は90日。期間内の削除依頼は、注文ページのファイル一覧から
顧客自身が削除できる（納品物を除く）。

---

## 既知の制限

- **Excel（.xlsx）の入出力は未対応**。動作確認が取れていないため、
  商品ページにも「現在は対応していないもの」として明示している。
  （`xlsx` ライブラリに未修正の脆弱性があることも判断材料にしている）
- **Safari は未検証**。Chrome / Edge のみ動作確認済み。
- 納品物・要件のメール通知は未実装。注文ページのURLでのやり取りになる。
  お客様が完了画面を見ずに閉じた場合（Webhookで注文が作られた場合）は、
  `/pro/ops` に注文が出るので、お客様のメールアドレスへ注文ページのURLを手動で送る。
- 保管期限切れファイルの自動削除バッチは未実装
  （期限のデータは持っており、`pro_files.expires_at` で抽出できる）。
  販売開始から90日後までに実装するか、手動で削除する。
- 返金は Stripe ダッシュボードから手動で行う（アプリからの自動返金はない）。
