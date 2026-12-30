import Link from "next/link";
import { Megaphone, ShoppingBag, Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { clusterLanguages } from "@/lib/overseas/alternates";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Checklist, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Timeline, Tldr, Toc, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, DontMiss, HeroNumbers, ListCta, PriceTable, SumRows, expectedDraws, priceOf, sumItems, yen, type PriceGroup } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";
import { TravelFrame } from "@/components/affiliate/frames";

const SLUG = "bts-arirang-japan-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.bts;
const items = list.items;
const LIST_URL = list.listUrl!;
const p = (name: string) => priceOf(items, name);

export const metadata = mochicoArticleMeta(post, [
  "BTS ARIRANG グッズ",
  "BTS 日本公演 グッズ 価格",
  "BTS グッズ 2027",
  "BTS 札幌 グッズ",
  "BTS 国立競技場 グッズ",
  "BTS うちわ 値段",
  "BTS ARIRANG 物販",
  "BTS ベアブリック 1000%",
], clusterLanguages("bts-arirang-japan"));

const BEAR = "BTS × BE@RBRICK 1000% (BTS)";
const TOTAL = sumItems(items);
const TOTAL_NO_BEAR = TOTAL - p(BEAR);
const CITY = p("Tour Jersey_Japan") + p("Slogan Towel_Japan") + p("Local Pins_Japan");
const UCHIWA = p("Image Picket Ver.2（うちわ）");
const MEMBER = p("Metal Keyring") + p("S/S Jersey (Blue)") + UCHIWA;
const CHARM = p("Metal Charm (Random)");
const BANDANA = p("Bandana (Random)");
// 種類のある商品を全種類そろえたとき（ランダムは重複なしの最少額・サイズは1つ）
const EVERY_VERSION = TOTAL_NO_BEAR + CITY + p("Metal Keyring") * 6 + p("S/S Jersey (Blue)") * 6 + UCHIWA * 7 + CHARM * 8 + BANDANA * 2;
const charmDraws = Math.round(expectedDraws(9));

const TOC: TocItem[] = [
  { id: "now", label: "いま買える？ 販売の状況" },
  { id: "city", label: "HOKKAIDO版とTOKYO版がある3点" },
  { id: "bias", label: "推し1人分・7人分の計算" },
  { id: "course", label: "1万円・3万円・全点コース" },
  { id: "random", label: "ランダム2点の現実" },
  { id: "miss", label: "見逃しやすい順のチェック" },
  { id: "price", label: "全24点の価格表" },
  { id: "day", label: "公演日程と当日の動き方" },
];

const SIZE = "S／M／L／XL";
const MEMBERS = "メンバー別 全7種（RM／Jin／SUGA／j-hope／Jimin／V／Jung Kook）";
const PRICE_GROUPS: PriceGroup[] = [
  {
    title: "HOKKAIDO／TOKYO の2版",
    rows: [
      { name: "Tour Jersey_Japan", note: "日本限定・全2種" },
      { name: "Slogan Towel_Japan", note: "日本限定・全2種" },
      { name: "Local Pins_Japan", note: "日本限定・全2種" },
    ],
  },
  {
    title: "メンバー別",
    rows: [
      { name: "S/S Jersey (Blue)", note: MEMBERS },
      { name: "Metal Keyring", note: MEMBERS },
      { name: "Image Picket Ver.2（うちわ）", note: "BTS＋メンバー別 全8種" },
    ],
  },
  {
    title: "アパレル",
    rows: [
      { name: "Stadium Jacket_Japan", note: `日本限定。${SIZE}。1人1点まで` },
      { name: "Denim Shirt", note: SIZE },
      { name: "Hoodie (Blue)", note: SIZE },
      { name: "Zip-up Crop Hoodie (Black)", note: SIZE },
      { name: "L/S Crop T-Shirt (Off-white)", note: SIZE },
      { name: "L/S Layered T-Shirt (Black)", note: SIZE },
      { name: "S/S T-Shirt (White)", note: SIZE },
      { name: "S/S T-Shirt_Japan (Blue)", note: `日本限定。${SIZE}` },
      { name: "S/S T-Shirt_Japan (Black)", note: `日本限定。${SIZE}` },
      { name: "S/S Crop T-Shirt (Black)", note: SIZE },
      { name: "Ball Cap (Gray)" },
    ],
  },
  {
    title: "雑貨",
    rows: [{ name: "Big Towel" }, { name: "Rain Poncho" }, { name: "Strap Keyring" }, { name: "Tote Bag" }],
  },
  {
    title: "ランダム（1回分の価格）",
    rows: [
      { name: "Bandana (Random)", note: "全3種（レッド／ブルー／ブラック）" },
      { name: "Metal Charm (Random)", note: "全9種（メンバーシルエット7種＋ロゴ2種）" },
    ],
  },
  { title: "BE@RBRICK", rows: [{ name: BEAR, note: "再販売。1人1点まで・ほかの商品と同時に買えない" }] },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="bts"
      heading={
        <>
          BTS ARIRANG 日本公演 <mark style={{ whiteSpace: "nowrap" }}>グッズ全24点</mark>の価格と予算
        </>
      }
      heroLead="全24点、合計258,000円。そのうち88,000円は、たった1体のBE@RBRICK。HOKKAIDOとTOKYOで版が分かれるグッズが3つ、推し1人分なら12,600円。札幌と国立競技場の9公演へ、財布の作戦をいま立てよう。"
      stickers={["札幌 3/27・28", "国立競技場 4/8〜28", "日本限定あり", "推し1人分 12,600円"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          totalNote={`BE@RBRICK 1000%（${yen(p(BEAR))}）を除くと 23点・${yen(TOTAL_NO_BEAR)}`}
          days={[
            { label: "札幌公演の初日まで", at: "2027-03-27T17:00:00+09:00", dateLabel: "3/27(土) 17:00 開演" },
            { label: "東京公演の初日まで", at: "2027-04-08T18:00:00+09:00", dateLabel: "4/8(木) 18:00 開演" },
            { label: "最終公演まで", at: "2027-04-28T16:00:00+09:00", dateLabel: "4/28(水) 16:00 開演" },
          ]}
        />
      }
      unofficialNote="この記事は、BTS JAPAN OFFICIAL FANCLUB の公式サイトと公演の特設サイトの発表をもとに、ToolBoxJP 編集部がまとめた非公式のガイドです。アーティスト・主催者とは関係ありません（2026年12月27日時点）。"
    >
      <ListCta href={LIST_URL} campaign={SLUG} placement="intro" title="ARMYの「どれにしよう」を、合計金額つきで" button="24点から自分のセットリストを組む">
        全24点が値段つきで並んだリストです。「欲しい」を押していくだけで、自分の合計がその場で出ます。推しのキーリングを足したらいくら？ ジャージをやめたら？ POP-UPの発表が来る前に、答えを出しておけます。
      </ListCta>

      <Tldr
        items={[
          <>
            <strong>事前予約は 12/23(水) 18:00 で終了</strong>。いまは買えません。POP-UPと会場販売は「予定」とだけ発表され、日程・場所は未発表です
          </>,
          <>
            HOKKAIDO版とTOKYO版があるのは3点。1都市分で <strong>{yen(CITY)}</strong>、両方で {yen(CITY * 2)}
          </>,
          <>
            推し1人分（キーリング・ジャージ・うちわ）は <strong>{yen(MEMBER)}</strong>、7人分で {yen(MEMBER * 7)}
          </>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="now" num={1}>
        いま買える？ 販売の状況
      </H2>
      <p>
        先に、いちばん大事なことから。<strong>2026年12月27日の時点で、このグッズを公式に買える場所はありません。</strong>次の販売の発表を待つ期間です。
      </p>
      <Timeline
        items={[
          { date: "12/16(水) 12:00", text: "BTS Weverse Shop で事前予約販売が始まる（国内発送のみ）" },
          { date: "12/23(水) 18:00", text: <strong>事前予約販売が終了</strong> },
          { date: "未発表", text: <><strong>POP-UP・会場販売</strong>。公式は予定していると発表。詳細は「後日お知らせ」で、一部の商品は取り扱いなし</>, hot: true },
          { date: "3月中旬〜", text: "予約した分を順次発送。3/27(土) の北海道公演までに届く予定（BE@RBRICK は3月下旬から）" },
        ]}
      />
      <Card kind="caution" label="どの商品が会場に並ぶかは、まだ分からない">
        <p>
          POP-UPや会場で取り扱わない商品があることは発表されていますが、<strong>どれが対象かは公表されていません</strong>。この記事は、日程・場所・取り扱い商品が発表されたら更新します。
        </p>
      </Card>

      <H2 id="city" num={2}>
        HOKKAIDO版とTOKYO版がある3点
      </H2>
      <p>
        このツアーの日本公演を「形」で残せるのが、都市の名前が入ったこの3点。どれも<strong>日本限定</strong>で、HOKKAIDO と TOKYO の2種類があります。
      </p>
      <SumRows
        rows={[
          { label: "Tour Jersey_Japan", note: "会場に着て行ける、都市の版", value: p("Tour Jersey_Japan") },
          { label: "Slogan Towel_Japan", note: "都市の記念を、手に持てる形で", value: p("Slogan Towel_Japan") },
          { label: "Local Pins_Japan", note: "全24点でいちばん安い価格帯。ご当地の1つ", value: p("Local Pins_Japan") },
          { label: "1都市分", note: "HOKKAIDO だけ、または TOKYO だけ", value: CITY, strong: true },
          { label: "2都市分", note: "両方の版をそろえる", value: CITY * 2, strong: true },
        ]}
      />
      <Card kind="memo" label="「札幌でしか買えない」とは、まだ言えない">
        <p>
          事前予約では、HOKKAIDO版もTOKYO版も同じ Weverse Shop で選べました。<strong>会場でその都市の版だけを売るのか、両方を売るのかは未発表</strong>です。札幌と東京の片方しか行かない人は、会場販売の発表で必ず確認を。
        </p>
      </Card>

      <H2 id="bias" num={3}>
        推し1人分・7人分の計算
      </H2>
      <p>メンバー別に選べるのは3点。推しのメンバー版を着て、カバンに付けて、手に持つ。そのフルセットがこの金額です。</p>
      <SumRows
        rows={[
          { label: "S/S Jersey (Blue)", note: "全7種", value: p("S/S Jersey (Blue)") },
          { label: "Metal Keyring", note: "全7種", value: p("Metal Keyring") },
          { label: "Image Picket Ver.2（うちわ）", note: "BTS＋メンバー別 全8種", value: UCHIWA },
          { label: "推し1人分", value: MEMBER, strong: true },
          { label: "7人全員分", note: `さらにグループのうちわ1枚を足すと ${yen(MEMBER * 7 + UCHIWA)}`, value: MEMBER * 7, strong: true },
        ]}
      />
      <p>
        ジャージを外して<strong>キーリングとうちわだけなら、推し1人で {yen(p("Metal Keyring") + UCHIWA)}、7人で {yen((p("Metal Keyring") + UCHIWA) * 7)}</strong>。「箱推しだけどジャージ7枚は無理」という人の現実的な落としどころです。
      </p>
      <Bubble>推しが1人に決まらないなら、うちわは「BTS」の1枚も選べるよ。{yen(UCHIWA)}で7人ぶん応援できるね。</Bubble>

      <H2 id="course" num={4}>
        1万円・3万円・全点コース
      </H2>
      <p>価格は全部、上の24点から足したもの。次に買えるチャンスが来たとき、迷う時間を減らすための3つの案です。</p>
      <Course
        label="1万円コース"
        title="推しを持って、都市を残す"
        items={items}
        lines={[
          { name: "Slogan Towel_Japan", note: "行く都市の版" },
          { name: "Tote Bag", note: "買ったものの持ち帰りにも" },
          { name: "Metal Keyring", note: "推しのメンバー" },
          { name: "Image Picket Ver.2（うちわ）", note: "推しのメンバー" },
          { name: "Local Pins_Japan", note: "行く都市の版" },
        ]}
      >
        都市の版を2点と、推しを2点。1万円でも「日本公演」と「推し」の両方が残ります。
      </Course>
      <Course
        label="3万円コース"
        title="推しのジャージで、その日を完成させる"
        items={items}
        lines={[
          { name: "S/S Jersey (Blue)", note: "推しのメンバー" },
          { name: "Tour Jersey_Japan", note: "行く都市の版" },
          { name: "Rain Poncho", note: "東京公演は会場で傘が使えない" },
          { name: "Slogan Towel_Japan", note: "行く都市の版" },
          { name: "Metal Keyring", note: "推しのメンバー" },
          { name: "Image Picket Ver.2（うちわ）", note: "推しのメンバー" },
          { name: "Bandana (Random)", note: "1回分" },
          { name: "Local Pins_Japan", note: "行く都市の版" },
        ]}
      >
        メンバー別3点と都市の版3点を全部入れて、3万円を切ります。傘が使えない国立競技場に向けて、ポンチョも入れました。
      </Course>
      <section>
        <h3>全点コンプリート</h3>
        <SumRows
          rows={[
            { label: "23点（BE@RBRICK を除く）", value: TOTAL_NO_BEAR },
            { label: BEAR, note: "1点だけで、全体のおよそ3分の1", value: p(BEAR) },
            { label: "全24点を1つずつ", value: TOTAL, strong: true },
          ]}
        />
        <p>
          ここまでは「1商品につき1つ」の金額です。2都市の版、7人分のキーリングとジャージ、うちわ8種、ランダムの全種類（重複なしの最少）までそろえると、<strong>BE@RBRICK なしで {yen(EVERY_VERSION)}、ありで {yen(EVERY_VERSION + p(BEAR))}</strong>。これが今回の沼の底です。
        </p>
      </section>

      <ListCta href={LIST_URL} campaign={SLUG} placement="inline" title="このコース、推しで組み直すといくら？" button="推しの分だけ選んで合計を見る">
        「バンダナはやめる」「ジャージよりフーディ」。自分のコースは、チェックを付けたり外したりすればすぐ計算できます。買ったものに「持ってる」を付ければ、24点中いくつ集まったかも分かります。
      </ListCta>

      <ArticleAd />

      <H2 id="random" num={5}>
        ランダム2点の現実
      </H2>
      <p>
        開ける瞬間はいちばん楽しくて、財布にはいちばん怖い2つ。<strong>Metal Charm は全9種（1回 {yen(CHARM)}）、Bandana は全3種（1回 {yen(BANDANA)}）</strong>です。
      </p>
      <SumRows
        rows={[
          { label: "Metal Charm 全9種・ダブりなし", note: "9回で全部そろう、奇跡の場合", value: CHARM * 9 },
          { label: `Metal Charm 全9種・平均では約${charmDraws}回`, note: "どれも同じ確率で出ると仮定した計算", value: CHARM * charmDraws, strong: true },
          { label: "Bandana 全3種・ダブりなし", value: BANDANA * 3 },
        ]}
      />
      <p>
        事前予約では、どちらも<strong>1人10点まで</strong>でした。つまり Metal Charm は、上限まで買っても1人で全9種がそろうとは限りません。推しのシルエット1つが目当てなら、最初から交換も考えておくと気が楽です。
      </p>
      <p className="text-sm">出る確率と、箱（BOX）での販売があるかは、公式に発表がありません。</p>

      <H2 id="miss" num={6}>
        見逃しやすい順のチェック
      </H2>
      <DontMiss
        items={[
          { tag: "会計が別", title: "BE@RBRICK 1000% は、ほかの商品と一緒に買えない", text: <>事前予約では1人1点まで・同時購入不可でした。{yen(p(BEAR))}の決済が単独で必要になります。</> },
          { tag: "1点まで", title: "Stadium Jacket_Japan は1人1点", text: <>日本限定で {yen(p("Stadium Jacket_Japan"))}。サイズ違いで試すことができないので、手持ちの上着を先に測っておくのが安全です。</> },
          { tag: "日本限定", title: "「_Japan」が付くのは6点", text: "Tour Jersey、Slogan Towel、Local Pins、S/S T-Shirt（Black と Blue）、Stadium Jacket。S/S T-Shirt の White には付いていません。" },
          { tag: "未発表", title: "会場・POP-UPで扱わない商品がある", text: "どれが対象かは公表されていません。本命が決まっている人ほど、発表の第一報を見逃さないように。" },
        ]}
      />
      <p>上の購入制限は事前予約のときのもの（そのほかは1商品3点まで、版やメンバーごとに3点まで）です。会場やPOP-UPの制限は未発表です。</p>

      <H2 id="price" num={7}>
        全24点の価格表
      </H2>
      <PriceTable caption="BTS WORLD TOUR 'ARIRANG' IN JAPAN 公式グッズ" items={items} groups={PRICE_GROUPS} />
      <p className="text-sm">
        商品名・種類・購入制限は<a href="https://bts-official.jp/news/afc18f057ed8" target="_blank" rel="noopener noreferrer">公式のお知らせ（2026年12月15日）</a>、価格は Weverse Shop の販売期間中の表示によるものです。会場での価格は未発表です。
      </p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={LIST_URL} listLabel="選んだら Mochico に残す" campaign={SLUG} />

      <H2 id="day" num={8}>
        公演日程と当日の動き方
      </H2>
      <h3>札幌：大和ハウス プレミストドーム（札幌ドーム）</h3>
      <ul>
        <li>3/27(土) 開場15:00・開演17:00</li>
        <li>3/28(日) 開場14:00・開演16:00</li>
      </ul>
      <h3>東京：MUFGスタジアム（国立競技場）</h3>
      <ul>
        <li>4/8(木)・10(土)・11(日)・24(土)・25(日)・27(火) 開場15:00・開演18:00</li>
        <li>4/28(水) 開場13:00・開演16:00</li>
      </ul>
      <TravelFrame slug={post.slug} />
      <Card kind="caution" label="応援グッズと持ち物の公式ルール">
        <ul>
          <li>うちわ・ライトスティックは<strong>胸の高さ</strong>で使う</li>
          <li>BTS公式以外の、光や音の出るグッズは使えない</li>
          <li>
            <strong>東京公演は傘の使用禁止</strong>。アリーナ席は水以外の飲食物の持ち込みもできない
          </li>
          <li>カメラや撮影機能つきの双眼鏡、レコーダーは持ち込めない</li>
        </ul>
      </Card>
      <p>
        <strong>会場販売の時間・場所・整理券・支払い方法・チケットなしで買えるかは、すべて未発表</strong>です。「前回はこうだった」で動くと外れることがあるので、発表を待ってから予定を組みましょう。
      </p>
      <h3>チケットの先行はこれから</h3>
      <Timeline
        items={[
          { date: "1/7(木) 13:00〜1/14(木) 23:59", text: "CD購入者先行（FC会員で、対象のアルバムを対象店で購入した人の抽選）", hot: true },
          { date: "1/27(水) 13:00〜2/1(月) 23:59", text: "FANCLUB会員先行（抽選）" },
          { date: "2/10(水) 13:00〜2/15(月) 23:59", text: "MOBILE会員先行（抽選）" },
        ]}
      />
      <p>
        料金は VVIP 65,000円、VIP 45,000円、SS 35,000円、S 25,000円、A 20,000円（東京のみ）。別に手数料がかかります。一般発売の日程は、特設サイトに記載がありません。
      </p>
      <Checklist
        title="いまのうちにできる準備"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "欲しいものと上限の金額を決めておく", why: "次の販売も数に限りがある可能性がある" },
          { text: "手持ちのTシャツ・上着の寸法を測る", why: "アパレルは S〜XL の4サイズ" },
          { text: "友だちとランダムの希望を共有しておく", why: "Metal Charm は9種。交換相手がいると強い" },
          { text: "東京公演に行くなら雨具を用意", why: "会場で傘は使えない" },
        ]}
      />

      <ListCta href={LIST_URL} campaign={SLUG} placement="footer" title="発表が来た日に、もう迷わない" button="BTSグッズのリストを開いておく">
        POP-UPも会場販売も、詳しい日程はこれから。欲しいものを決めておけば、発表の日にやることは「行くかどうか」だけです。当日は買えたものから「持ってる」に変えていけます。
      </ListCta>
      <MochicoNudge title="次のツアーのグッズも、同じ場所に" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、ライブごとにグッズを記録できる無料のツールです。チケットの準備は <Link href="/blog/live-ensei-checklist">遠征の持ち物チェックリスト</Link>、ランダムの整理は <Link href="/blog/random-goods-management">ランダムグッズの管理方法</Link> もどうぞ。海外から来る友だちには、<Link href="/blog/kr/bts-arirang-japan-concert-goods">韓国語版</Link>と<Link href="/blog/en/bts-arirang-japan-merch-tickets">英語版</Link>の記事もあります。
        </p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://bts-official.jp/news/afc18f057ed8", title: "公式グッズ 事前予約販売のお知らせ（受付終了）", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://www.hybejapan-concert.com/statics/bts_arirang_in_japan", title: "日本公演 特設サイト（日程・チケット・注意事項）", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://bts-official.jp/news", title: "BTS JAPAN OFFICIAL のお知らせ一覧", icon: <Megaphone size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://bts-official.jp/news/afc18f057ed8", label: "BTS JAPAN OFFICIAL「OFFICIAL MERCHANDISE 事前予約販売決定！」（2026年12月15日）" },
          { href: "https://bts-official.jp/news/c97a832ac90b", label: "BTS JAPAN OFFICIAL「公演追加開催決定！」（2026年12月14日）" },
          { href: "https://www.hybejapan-concert.com/statics/bts_arirang_in_japan", label: "公演特設サイト（2026年12月27日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
