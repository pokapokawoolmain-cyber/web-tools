import Link from "next/link";
import { ShoppingBag, Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { TravelFrame } from "@/components/affiliate/frames";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Checklist, Facts, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Tldr, Toc, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, DontMiss, HeroNumbers, ListCta, PriceTable, priceOf, sumItems, yen } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "bruno-mars-romantic-tour-2027-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.brunomars;
const items = list.items;
const TOTAL = sumItems(items);
const p = (name: string) => priceOf(items, name);

export const metadata = mochicoArticleMeta(post, ["ブルーノ・マーズ グッズ 2027", "Bruno Mars グッズ 値段", "ブルーノ・マーズ 物販 時間", "ブルーノ・マーズ 京セラドーム グッズ", "ブルーノ・マーズ 東京ドーム グッズ", "The Romantic Tour Japan グッズ", "ブルーノ・マーズ ライトスティック"]);

const TOC: TocItem[] = [
  { id: "schedule", label: "6都市12公演、売り場は何時に開く？" },
  { id: "stage", label: "2時間前に開場、本人の登場は開演の45分後" },
  { id: "price", label: "全33点の価格表" },
  { id: "course", label: "5,000円・17,000円・3万円なら何が買える？" },
  { id: "rule", label: "売り場のルール：袋はなし、現金も少し" },
  { id: "limited", label: "ベルーナドームだけのブランケットと、16万5,000円の限定盤" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="brunomars"
      heading={
        <>
          <span style={{ whiteSpace: "nowrap" }}>Bruno Mars</span> 日本ドームツアーの<mark style={{ whiteSpace: "nowrap" }}>グッズ33点</mark>の価格と、6都市の物販時間
        </>
      }
      heroLead={`1月4日、名古屋から始まる「The Romantic Tour in Japan」。売り場が開く時間は、会場でも日でも違います。いちばん早い札幌は10:30、いちばん遅い大阪2日目は13:00。会場ごとの時間と、値段の目安を先に押さえましょう。`}
      stickers={["1/4(月)〜1/28(木)", "6都市12公演", "チケットなしで買える", "QR決済は案内なし"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          totalNote="DJ Pee .Wee の5点も含みます"
          days={[
            { label: "名古屋公演の初日まで", at: "2027-01-04T12:30:00+09:00", dateLabel: "1/4(月) 12:30" },
            { label: "札幌公演の初日まで", at: "2027-01-10T10:30:00+09:00", dateLabel: "1/10(日) 10:30" },
            { label: "埼玉公演の初日まで", at: "2027-01-15T12:00:00+09:00", dateLabel: "1/15(金) 12:00" },
            { label: "大阪公演の初日まで", at: "2027-01-19T12:00:00+09:00", dateLabel: "1/19(火) 12:00" },
            { label: "福岡公演の初日まで", at: "2027-01-23T12:00:00+09:00", dateLabel: "1/23(土) 12:00" },
            { label: "東京公演の初日まで", at: "2027-01-27T12:00:00+09:00", dateLabel: "1/27(水) 12:00" },
          ]}
        />
      }
      unofficialNote="この記事は、Live Nation Japan の公演ページと公式のグッズ画像をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。アーティスト、主催者、レーベルとは関係ありません（2027年1月1日時点）。"
    >
      {list.listUrl && (
        <ListCta href={list.listUrl} campaign={SLUG} placement="intro" title="開場の前に、買うものを決めておこう" button="グッズのリストを開く">
          「欲しい」を押すだけで合計がわかります。ドームの列に並ぶ前の予算決めにどうぞ。
        </ListCta>
      )}
      <Tldr
        items={[
          <>グッズ売り場の開始は、名古屋が<strong>12:30</strong>、札幌が<strong>10:30</strong>、福岡と東京が<strong>12:00</strong>。埼玉と大阪は日で違う</>,
          <>グッズだけなら<strong>チケットは不要</strong>。終演後も、並んでいる人がいなくなるまで販売</>,
          <>支払いは<strong>現金・カード・交通系IC・iD・QUICPay</strong>。QRコード決済は案内にない</>,
          <>Tシャツは8,000円、ライトスティックは6,000円。<strong>購入制限は当日の売り場で発表</strong></>,
        ]}
      />
      <Toc items={TOC} />
      <H2 id="schedule" num={1}>
        6都市12公演、売り場は何時に開く？
      </H2>
      <p>売り場の時間は、終わりが書かれていません。公演の後も、列がなくなるまで買えます。</p>
      <div className={s.tableWrap} role="region" aria-label="Bruno Mars 日本公演のグッズ販売開始時間" tabIndex={0}>
        <table className={`${s.table} ${s.tableFit}`}>
          <thead>
            <tr>
              <th scope="col">公演日と会場</th>
              <th scope="col">グッズ販売</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                1/4(月)・5(火)
                <br />
                <Link href="/blog/vantelin-dome-nagoya-guide">バンテリンドーム ナゴヤ</Link>
              </th>
              <td>
                <strong>12:30〜</strong>
                <br />
                開場16:00
                <br />
                開演18:00
              </td>
            </tr>
            <tr>
              <th scope="row">
                1/10(日)・11(月祝)
                <br />
                <Link href="/blog/yamato-house-premist-dome-guide">大和ハウス プレミストドーム</Link>
              </th>
              <td>
                <strong>10:30〜13:00と、開場後</strong>
                <br />
                開場14:00
                <br />
                開演16:00
              </td>
            </tr>
            <tr>
              <th scope="row">
                1/15(金)
                <br />
                <Link href="/blog/belluna-dome-guide">ベルーナドーム</Link>
              </th>
              <td>
                <strong>12:00〜</strong>
                <br />
                開場15:30
                <br />
                開演17:30
              </td>
            </tr>
            <tr>
              <th scope="row">
                1/16(土)
                <br />
                <Link href="/blog/belluna-dome-guide">ベルーナドーム</Link>
              </th>
              <td>
                <strong>11:30〜</strong>
                <br />
                開場15:00
                <br />
                開演17:00
              </td>
            </tr>
            <tr>
              <th scope="row">
                1/19(火)
                <br />
                <Link href="/blog/kyocera-dome-osaka-guide">京セラドーム大阪</Link>
              </th>
              <td>
                <strong>12:00〜</strong>
                <br />
                開場16:30
                <br />
                開演18:30
              </td>
            </tr>
            <tr>
              <th scope="row">
                1/20(水)
                <br />
                <Link href="/blog/kyocera-dome-osaka-guide">京セラドーム大阪</Link>
              </th>
              <td>
                <strong>13:00〜</strong>
                <br />
                開場16:30
                <br />
                開演18:30
              </td>
            </tr>
            <tr>
              <th scope="row">
                1/23(土)
                <br />
                <Link href="/blog/paypay-dome-fukuoka-guide">みずほPayPayドーム福岡</Link>
              </th>
              <td>
                <strong>12:00〜</strong>
                <br />
                開場15:00
                <br />
                開演17:00
              </td>
            </tr>
            <tr>
              <th scope="row">
                1/24(日)
                <br />
                <Link href="/blog/paypay-dome-fukuoka-guide">みずほPayPayドーム福岡</Link>
              </th>
              <td>
                <strong>12:00〜</strong>
                <br />
                開場14:30
                <br />
                開演16:30
              </td>
            </tr>
            <tr>
              <th scope="row">
                1/27(水)・28(木)
                <br />
                <Link href="/blog/tokyo-dome-guide">東京ドーム</Link>
              </th>
              <td>
                <strong>12:00〜</strong>
                <br />
                開場16:00
                <br />
                開演18:00
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>出典：Live Nation Japan の公演ページ（2027年1月1日確認）。会場名から、行き方とロッカーのガイドを開けます。</p>
      <Card kind="caution" label="名古屋は、開演が1時間早くなりました">
        <p>
          名古屋の2公演は、17:00開場・19:00開演から<strong>16:00開場・18:00開演</strong>に変わっています。前の時間のまま載せているサイトもあるので、手帳に書いた時間を見直してください。
        </p>
      </Card>
      <TravelFrame slug={post.slug} />
      <H2 id="stage" num={2}>
        2時間前に開場、本人の登場は開演の45分後
      </H2>
      <p>
        Live Nation は、Bruno Mars の登場を<strong>開演のおよそ45分後</strong>と案内しています。18:00開演なら18:45ごろ。最初にステージに立つのは、スペシャルゲストの DJ Pee .Wee（Anderson .Paak）です。
      </p>
      <Facts
        items={[
          { label: "開演のあとに買う", children: <>売り場は終演後も開きます。ただし、終わりの時間は「列がなくなるまで」で、売り切れの心配は残ります</> },
          { label: "一度出たら", children: <>再入場はできません。売り場へは入場の前に寄っておくと安心です</> },
          { label: "持ち物", children: <>写真つきの身分証明書は原本が必要です。コピーや画像は使えません</> },
          { label: "子ども", children: <>6歳未満は入場できません</> },
        ]}
      />
      <Bubble>DJ Pee .Weeのグッズも売り場に並ぶよ。Tシャツが6,000円、タオルが2,000円。Bruno本人のグッズより少し手ごろだよ。</Bubble>
      <H2 id="price" num={3}>
        全33点の価格表
      </H2>
      <PriceTable
        caption="The Romantic Tour in Japan"
        items={items}
        groups={[
          {
            title: "Bruno Mars：着る",
            rows: [
              { name: "ROMANTIC TOUR CITY Tシャツ", note: "S〜2XL" },
              { name: "TOUR THE ROMANTIC WHITE Tシャツ", note: "S〜2XL" },
              { name: "COLLAGE Tシャツ", note: "S〜2XL" },
              { name: "SILK SONIC ROMANTIC BLACK Tシャツ", note: "S〜2XL" },
              { name: "ANGEL BABY クロップトップ", note: "S〜XL" },
              { name: "ROSE BLACK ロングスリーブ", note: "S〜2XL" },
              { name: "ROMANTIC BLACK クルーネック", note: "S〜2XL" },
              { name: "AIRBRUSH BLACK ジップパーカー", note: "S〜2XL" },
              { name: "AIRBRUSH BLACK プルオーバーパーカー", note: "S〜2XL" },
              { name: "THE ROMANTIC RED パーカー", note: "S〜2XL" },
              { name: "RED VARSITY JACKET", note: "S〜2XL" },
            ],
          },
          {
            title: "Bruno Mars：会場で使う",
            rows: [
              { name: "ライトスティック", note: "ハート型" },
              { name: "タオル ホワイト" },
              { name: "タオル レッド" },
              { name: "バンダナ レッド" },
              { name: "バンダナ ブラック" },
              { name: "扇子" },
              { name: "レインポンチョ" },
            ],
          },
          {
            title: "Bruno Mars：小物",
            rows: [
              { name: "RED HAT", note: "キャップ" },
              { name: "HAT CREAM/RED", note: "キャップ" },
              { name: "BLACK DAD HAT", note: "キャップ" },
              { name: "ソックス ブラック" },
              { name: "トートバッグ ナチュラル" },
              { name: "トートバッグ ホワイト" },
              { name: "キーホルダー" },
              { name: "FUNKO", note: "フィギュア" },
              { name: "プログラム" },
              { name: "CITY POSTER", note: "会場の名前と日付入り・数量限定" },
            ],
          },
          {
            title: "DJ Pee .Wee",
            rows: [
              { name: "DJ Pee .Wee POSTER BLACK Tシャツ", note: "S〜XXL" },
              { name: "DJ Pee .Wee ROMANTIC TOUR JAPAN WHITE Tシャツ", note: "S〜XXL" },
              { name: "DJ Pee .Wee パーカー", note: "S〜XXL" },
              { name: "DJ Pee .Wee タオル" },
              { name: "DJ Pee .Wee キャップ" },
            ],
          },
        ]}
      />
      <p className={s.tableNote}>
        価格は Live Nation Japan の公式グッズ画像で確認しました（税込、2027年1月1日）。商品名は、見分けやすいように一部をカタカナにしています。「CITY POSTER」は6都市で絵柄が違い、どの都市の分も2,000円です。
      </p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={list.listUrl ?? "/mochico"} listLabel="買うものを Mochico で管理する" campaign={SLUG} />
      <ArticleAd />
      <H2 id="course" num={4}>
        5,000円・17,000円・3万円なら何が買える？
      </H2>
      <Course label="5,000円" title="1日を残す2点" items={items} lines={[{ name: "タオル レッド", note: "ホワイトも同じ価格" }, { name: "キーホルダー" }]}>
        荷物を増やしたくない人向け。会場で使えるタオルに、ふだん持ち歩けるキーホルダーを足しました。
      </Course>
      <Course label="17,000円" title="会場で光る、着る、振る" items={items} lines={[{ name: "ROMANTIC TOUR CITY Tシャツ" }, { name: "タオル レッド" }, { name: "ライトスティック", note: "ハート型" }]}>
        開場前にそろえておきたい3点です。Bruno MarsのTシャツは4種とも同じ8,000円。柄を先に決めておくと列で迷いません。
      </Course>
      <Course label="30,000円" title="冬のドームを、帰り道まで" items={items} lines={[{ name: "THE ROMANTIC RED パーカー" }, { name: "RED HAT" }, { name: "ライトスティック" }, { name: "プログラム" }]}>
        1月の遠征なら、パーカーは帰りの上着にもなります。かさばるので、入れて帰る袋を忘れずに。
      </Course>
      <p>
        いちばん高いのは、{yen(p("RED VARSITY JACKET"))}の RED VARSITY JACKET です。返品は不良品だけで、受け付けは当日中。サイズは買う前に確かめておきましょう。
      </p>
      <H2 id="rule" num={5}>
        売り場のルール：袋はなし、現金も少し
      </H2>
      <Facts
        items={[
          { label: "支払い", children: <>現金、クレジットカード（VISA・Mastercard・JCB・AMEX・Discover・Diners）、交通系IC、iD、QUICPay。カードは一括払いだけで、現金との併用はできません。会場で電子マネーのチャージもできないので、残高を確かめてから</> },
          { label: "買える数", children: <>購入制限がつく場合は、当日の売り場で発表されます</> },
          { label: "袋", children: <>会場では配られません。エコバッグを1枚持っていきましょう</> },
          { label: "徹夜", children: <>深夜や早朝から並ぶことは禁止されています</> },
          { label: "交換・返品", children: <>不良品だけ。買った当日に申し出ます</> },
          { label: "VIPチケットの特典", children: <>入場のときに受け取ります。埼玉だけは引換所での受け取りです</> },
        ]}
      />
      <H2 id="limited" num={6}>
        ベルーナドームだけのブランケットと、16万5,000円の限定盤
      </H2>
      <h3>埼玉は、来場者にブランケット</h3>
      <p>
        ベルーナドームの2公演では、来場者に<strong>特製ブランケット</strong>が配られます（PARTY BOXなど一部の席は対象外）。受け取れるのは公演の当日だけ。壁のないドームなので、1月の夜は膝にかけるものが1枚あるだけで違います。
      </p>
      <h3>ゴールド・エディションは1/4の正午から予約</h3>
      <p>
        ワーナーミュージックの「ゴールド・エディション」は<strong>165,000円</strong>。予約の受け付けは<strong>1月4日(月)12:00</strong>からです。会場のグッズ売り場とは別の商品なので、名古屋の列に並びながらの予約にならないよう、先にページを開いておきましょう。
      </p>
      <DontMiss
        items={[
          { tag: "1/4", title: "12:00に限定盤の予約、12:30に名古屋の売り場", text: <>30分差で2つが始まります。両方ねらう人は、予約を先に。</> },
          { tag: "当日", title: "購入制限は売り場の掲示で確認", text: <>頼まれた分をまとめて買えるとは限りません。優先順位を決めておきましょう。</> },
          { tag: "終演後", title: "残った列の人までは買える", text: <>混雑する帰りの電車をずらしたい人には、終演後の売り場も選択肢です。</> },
        ]}
      />
      <Checklist
        title="家を出る前の確認"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "写真つき身分証明書の原本", why: "コピーや画像は使えない" },
          { must: true, text: "カードか交通系ICと、予備の現金", why: "QRコード決済は案内にない" },
          { must: true, text: "行く日の売り場の時間", why: "大阪と埼玉は日で違う" },
          { text: "エコバッグ", why: "袋は配られない" },
          { text: "Tシャツやパーカーのサイズと柄" },
        ]}
      />
      {list.listUrl && (
        <ListCta href={list.listUrl} campaign={SLUG} placement="footer" title="6都市で、買ったものを忘れない" button="Bruno Marsのリストで記録する">
          会場で買ったら「持ってる」を押すだけ。何にいくら使ったかも残ります。
        </ListCta>
      )}
      <MochicoNudge title="ツアーのグッズを、公演ごとに残す" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、ライブごとにグッズを記録できる無料のツールです。同じ1月のドームツアーなら、<Link href="/blog/befirst-dome-tour-2027-goods">BE:FIRSTのグッズの記事</Link>もあります。
        </p>
      </MochicoNudge>
      <OfficialLinks
        items={[
          { href: "https://www.livenationhip.co.jp/all-events/bruno-mars-tickets-ae147754", title: "Live Nation Japan（公演・グッズの案内）", icon: <Ticket size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://www.livenationhip.co.jp/all-events/bruno-mars-tickets-ae147754", label: "Live Nation Japan「Bruno Mars」（公演時間・グッズ販売時間・支払い方法・注意事項、2027年1月1日確認）" },
          { href: "https://networksites.livenationinternational.com/networksites/apunvb3u/lineup_bm2027.jpg", label: "Live Nation Japan の公式グッズ画像（Bruno Mars、2027年1月1日確認）" },
          { href: "https://networksites.livenationinternational.com/networksites/lpmbgcow/lineup_signage.jpg", label: "Live Nation Japan の公式グッズ画像（CITY POSTER、2027年1月1日確認）" },
          { href: "https://networksites.livenationinternational.com/networksites/fy2pfbkn/lineup_djpeewee.png", label: "Live Nation Japan の公式グッズ画像（DJ Pee .Wee、2027年1月1日確認）" },
          { href: "https://networksites.livenationinternational.com/networksites/32gjk1yo/payment_method.jpg", label: "Live Nation Japan の支払い方法の案内（2027年1月1日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
