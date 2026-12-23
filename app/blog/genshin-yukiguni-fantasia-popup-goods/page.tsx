import { ShoppingBag, Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import {
  Bubble,
  Card,
  Checklist,
  H2,
  MochicoListCard,
  MochicoNudge,
  OfficialLinks,
  OshiArticleLayout,
  Sources,
  Stats,
  Tldr,
  Toc,
  oshiStyles as s,
  type TocItem,
} from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "genshin-yukiguni-fantasia-popup-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.genshin;
const TOUR = "原神「雪国からのファンタジア」";
const SITE = "https://yukigunikara-no-fantasia-yokohama-sapporo.com/";
const SHOP = "https://event.sukiplus.com/genshin-2026";
const PRESS = "https://prtimes.jp/main/html/rd/p/000000483.000096124.html";

/** 見出し行つきの表。1列目を行見出しにする */
function Table({ label, head, rows }: { label: string; head: string[]; rows: string[][] }) {
  return (
    <div className={s.tableWrap} role="region" aria-label={label} tabIndex={0}>
      <table className={s.table}>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([first, ...rest]) => (
            <tr key={first}>
              <th scope="row">{first}</th>
              {rest.map((c, i) => (
                <td key={i} style={/^[\d,]+円$/.test(c) ? { whiteSpace: "nowrap" } : undefined}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


export const metadata = mochicoArticleMeta(post, [
  "原神 雪国からのファンタジア グッズ",
  "原神 ポップアップ 横浜 整理券",
  "原神 札幌三越 グッズ",
  "原神 みらいチューブ 一日乗車券",
  "雪国からのファンタジア 通販",
]);

const TOC: TocItem[] = [
  { id: "schedule", label: "3会場の日程と営業時間" },
  { id: "entry", label: "入場整理券の取り方と注意" },
  { id: "goods", label: "グッズの値段と購入制限" },
  { id: "limited", label: "先行・限定の商品はどこで買える？" },
  { id: "bonus", label: "購入特典（12月と1月で違う）" },
  { id: "online", label: "通販の期間と届く時期" },
  { id: "rally", label: "スタンプラリー" },
  { id: "items", label: "持ち物チェックリスト" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="lala"
      heading={
        <>
          原神「雪国からの<span style={{ whiteSpace: "nowrap" }}>ファンタジア」</span>
          <mark>グッズ</mark>
        </>
      }
      heroLead="横浜と札幌で開催中の原神イベント「雪国からのファンタジア in Yokohama & Sapporo」。POP UP STORE のグッズの値段と購入制限、入場整理券、会場ごとの限定商品と特典、通販の期間を、公式サイトからまとめました。"
      stickers={["横浜WP 〜12/29", "札幌三越 〜1/11", "みらいチューブ 1/3〜16", "全日予約制"]}
      unofficialNote="この記事は、公式イベントサイト、SUKI+PLUS、COGNOSPHERE の発表をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。COGNOSPHERE・DeNA とは関係ありません。出かける前に必ず公式の最新情報を確認してください（2026年12月23日時点）。"
    >
      <Tldr
        items={[
          <>会場は、横浜ワールドポーターズ（〜12/29）、札幌三越（〜1/11）、みなとみらい駅みらいチューブ（1/3〜1/16）</>,
          <>入場は<strong>全日予約制（先着順）</strong>。1枠で入れるのは申し込んだ本人だけ</>,
          <><strong>5分遅れると入れません</strong>。予約のキャンセルや変更もできない</>,
          <>通販は <strong>1/16(土) 23:59</strong> まで。届くのは2027年4月下旬ごろ以降</>,
          <>サコッシュ付きの一日乗車券（2,500円）は、みらいチューブだけの商品</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign={SLUG} placement="intro" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="schedule" num={1}>
        3会場の日程と営業時間
      </H2>
      <Table
        label="POP UP STOREの日程"
        head={["会場", "期間", "営業時間"]}
        rows={[
          ["横浜ワールドポーターズ 6F イベントホールA", "12/16(水)〜12/29(火)", "10:00〜20:00（最終日は17:00まで）"],
          ["札幌三越 本館8F", "12/22(火)〜1/11(月)", "10:20〜18:50（1/1は休み）"],
          ["みなとみらい駅「みらいチューブ」", "1/3(日)〜1/16(土)", "10:00〜19:00（最終日は17:00まで）"],
        ]}
      />
      <p className={s.tableNote}>札幌三越は、12/31と1/11が16:50まで、1/2が17:50までです。みらいチューブは地下3階の改札の外にあります。出典：公式イベントサイト（2026年12月23日確認）。</p>

      <H2 id="entry" num={2}>
        入場整理券の取り方と注意
      </H2>
      <p>
        整理券は公式イベントサイトから申し込みます。受付は12/7(月) 12:00に始まっていて、先着順です。<strong>HoYoverse通行証</strong>のアカウントが必要です。
      </p>
      <ul>
        <li>
          <strong>1枠で1名だけ。</strong>子どもも含めて、同行者は一緒に入れません。全員がそれぞれのアカウントで申し込みます。
        </li>
        <li>入場できる時間から5分たつと入れません。</li>
        <li>日時の変更とキャンセルはできません。別の日がよければ、その枠を新しく申し込みます。</li>
        <li>整理券をほかの人に譲ることはできません。</li>
        <li>並べるのは、入場時間の60分前からです。横浜の10:00の枠は9:30から、札幌の10:20の枠は10:00の開店後に8階で受付が始まります。</li>
      </ul>
      <Card kind="info" label="みらいチューブの早い枠">
        <p>公式サイトのみらいチューブの欄にも、10:00〜10:30の枠は9:30から受付と書かれています。残りの枠数は、この記事では確認していません。申込ページで確認してください。</p>
      </Card>

      <H2 id="goods" num={3}>
        グッズの値段と購入制限
      </H2>
      <p>値段はすべて税込です。「上限」は、会場で1人が買える数です。通販の上限は、公式の商品一覧に書かれていませんでした。</p>
      <h3>1種類ずつ選べるグッズ</h3>
      <Table
        label="選べるグッズの値段"
        head={["グッズ", "値段", "種類", "会場の上限"]}
        rows={[
          ["アクリルスタンド", "1,980円", "2種", "各5個"],
          ["オイルインアクリルブロック", "3,500円", "2種", "各5個"],
          ["ラメアクリルコースター", "1,100円", "2種", "各5個"],
          ["アクリルキーホルダー", "660円", "6種", "各5個"],
          ["ゆらゆらアクリルキーホルダー", "880円", "6種", "各5個"],
          ["グリッター缶バッジ", "600円", "6種", "各5個"],
          ["ホログラム缶バッジセット（2個入り）", "1,200円", "1種", "5個"],
          ["ホログラムダイカットステッカーセット（6枚入り）", "1,760円", "1種", "5個"],
          ["クリアファイル", "550円", "3種", "各5個"],
          ["メタリック色紙", "990円", "1種", "5個"],
          ["ダイカットクッション", "2,750円", "6種", "各5個"],
          ["ビッグスクエアタオル", "4,400円", "3種", "各5個"],
          ["マルチプレイマット", "3,850円", "1種", "5個"],
          ["パーカー", "8,500円", "2種", "各1枚"],
        ]}
      />
      <h3>トレーディング商品（1個だとランダム）</h3>
      <Table
        label="トレーディング商品の値段"
        head={["グッズ", "1個", "全種セット", "会場の上限"]}
        rows={[
          ["アクリルブロック（6種）", "990円", "5,940円", "30個／5BOX"],
          ["駅員風ネームプレート（6種）", "660円", "3,960円", "30個／5BOX"],
          ["箔押し乗車券風カード（6種）", "550円", "3,300円", "30枚／5BOX"],
          ["定期券風カード（6種）", "440円", "2,640円", "30枚／5BOX"],
          ["スキショットカードプラス（5種）", "550円", "2,750円", "25枚／5BOX"],
        ]}
      />
      <p className={s.tableNote}>出典：公式イベントサイトの会場別の商品一覧（2026年12月23日確認）。混雑などで上限が変わることがあります。</p>
      <Bubble>トレーディング商品のセットは、1個ずつ全種類の数だけ買うのと同じ値段。会場では交換も禁止されているから、全部ほしい人はセットが確実だよ。</Bubble>
      <Card kind="caution" label="会場で買ったネームプレートの交換">
        <p>
          会場で売られた「駅員風ネームプレート」のヴォジャニーツァの絵柄に、印刷の誤りがありました（髪の影がない）。会場で買った人は、<strong>1/31(日) まで</strong>メールで交換を申し込めます。レシートと写真が必要なので、捨てずに残してください。通販の商品は対象外です。手順は
          <a href={SHOP} target="_blank" rel="noopener noreferrer">
            SUKI+PLUS の案内
          </a>
          で確認できます。
        </p>
      </Card>
      <p>買いたいものにチェックを入れると、合計が出ます。種類がいくつもあるものは、1種類分の値段です。</p>
      <GoodsBudget items={list.items} listHref={list.listUrl ?? "/mochico"} listLabel="このリストを Mochico で使う（無料）" campaign={SLUG} />

      <H2 id="limited" num={4}>
        先行・限定の商品はどこで買える？
      </H2>
      <Table
        label="先行・限定の商品"
        head={["グッズ", "値段", "買える場所", "上限"]}
        rows={[
          ["B2タペストリー（1種）", "3,850円", "横浜ワールドポーターズ先行・通販", "1個"],
          ["トートバッグ（2種）", "2,420円", "横浜ワールドポーターズ先行・通販", "各1個"],
          ["アクリルマグネット（6種）", "700円", "札幌三越先行・通販", "各1個"],
          ["サコッシュ付きみなとみらい線一日乗車券（6種）", "2,500円", "みらいチューブだけ", "各1個"],
          ["アイスキューブセット（6個）", "4,400円", "通販だけ", "記載なし"],
          ["BIGアクリルスタンド（2種）", "3,850円", "通販だけ", "記載なし"],
          ["パブミラー（1種）", "18,700円", "通販だけ", "記載なし"],
        ]}
      />
      <p className={s.tableNote}>「上限」は会場で1人が買える数です。</p>
      <Card kind="info" label="一日乗車券は駅の窓口では買えません">
        <p>POP UP STORE だけの販売で、みなとみらい線の駅窓口では扱っていません。公式は、売れ行きを駅に問い合わせないよう案内しています。整理券がないと、買いに行っても入れません。</p>
      </Card>

      <H2 id="bonus" num={5}>
        購入特典（12月と1月で違う）
      </H2>
      <Table
        label="購入特典"
        head={["買う場所", "条件（1会計・税込）", "もらえるもの"]}
        rows={[
          ["横浜ワールドポーターズ・札幌三越（12月中）", "5,000円ごと", "ショッパー＋箔押しポストカード1枚（6種からランダム）"],
          ["みらいチューブ・札幌三越（1月）", "3,000円ごと", "ミニステッカー3枚（6種からランダム）"],
          ["通販", "3,000円ごと", "箔押しポストカード 等身1枚（2種からランダム）"],
        ]}
      />
      <p>どれもなくなり次第終了です。絵柄は選べません。</p>
      <Stats
        items={[
          { num: "5,000円", label: "12月の会場で特典1セット" },
          { num: "3,000円", label: "1月の会場で特典1セット" },
          { num: "3,000円", label: "通販で特典1枚" },
        ]}
      />

      <H2 id="online" num={6}>
        通販の期間と届く時期
      </H2>
      <ul>
        <li>
          期間：<strong>2026年12月16日(水) 10:00〜2027年1月16日(土) 23:59</strong>
        </li>
        <li>お店：SUKI+PLUS（スキプラ）Online Shop</li>
        <li>届く時期：2027年4月下旬ごろ以降、順番に発送</li>
        <li>送料：全国一律770円（離島を除く）。8,800円以上で無料</li>
        <li>予約商品をまとめて注文すると、いちばん遅い商品に合わせて発送されます。</li>
      </ul>
      <p>会場で売り切れた商品も、通販では十分な在庫を用意できると公式が案内しています。遠くの人や、整理券が取れなかった人は通販が確実です。</p>

      <H2 id="rally" num={7}>
        スタンプラリー
      </H2>
      <Table
        label="スタンプラリーの日程"
        head={["場所", "期間", "景品の交換場所"]}
        rows={[
          ["横浜 第1弾", "12/16(水)〜12/29(火)", "横浜ワールドポーターズ 6F"],
          ["横浜 第2弾", "1/3(日)〜1/16(土)", "みらいチューブ"],
          ["札幌", "12/22(火)〜1/16(土)", "COCONO SUSUKINO 4F（10:00〜20:00、12/31は18:00まで、1/1は休み）"],
        ]}
      />
      <p className={s.tableNote}>どれも6か所を回り、スタンプを全部集めるとイラストカード（裏面にゲームのアイテムコード）が1枚もらえます。台紙は各スタンプの場所にあります。横浜は、各期間の最終日の受付が17:00までです。スタンプの場所と、施設ごとの営業時間は公式イベントサイトで確認してください。</p>

      <H2 id="items" num={8}>
        持ち物チェックリスト
      </H2>
      <Checklist
        title="POP UP STORE の持ち物"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "スマホ（入場の二次元コード）", why: "使えるのは申し込んだ本人だけ" },
          { must: true, text: "HoYoverse通行証のログイン情報", why: "会場で困らないように確認しておく" },
          { must: true, text: "買うもののメモ", why: "上限の数も書いておく" },
          { text: "モバイルバッテリー", why: "スタンプラリーも回るなら" },
          { text: "大きめの袋", why: "1月は特典がショッパーではなくステッカー" },
          { text: "防寒着", why: "外を歩く時間が長い" },
        ]}
      />

      <MochicoListCard items={list.items} campaign={SLUG} placement="footer" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} note="種類がいくつもあるグッズは、1種類分の値段で入れています。会場ごとに買えないものもあるので、上の表と見くらべてください。" />

      <MochicoNudge title="買うものを先に決めておく" campaign={SLUG}>
        <p>Mochico（モチコ）は、グッズをイベントごとに記録できる無料のツールです。会場で買うものと通販で頼むものを決めておくと、同じものを2回買う失敗を減らせます。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: SITE, title: "公式イベントサイト（整理券・会場案内）", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: SHOP, title: "SUKI+PLUS（通販・商品一覧）", icon: <ShoppingBag size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: SITE, label: "「雪国からのファンタジア」公式イベントサイト（日程・整理券・会場別の商品と上限・特典・スタンプラリー）2026年12月23日確認" },
          { href: SHOP, label: "SUKI+PLUS 特設ページ（通販の期間・発送・ネームプレートの交換）2026年12月23日確認" },
          { href: PRESS, label: "COGNOSPHERE の発表（イベントの概要・一日乗車券）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
