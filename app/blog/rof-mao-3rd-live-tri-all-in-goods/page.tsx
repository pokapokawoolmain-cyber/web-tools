import Link from "next/link";
import { Music, ShoppingBag, Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Checklist, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Timeline, Tldr, Toc, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, DontMiss, HeroNumbers, ListCta, PriceTable, SumRows, expectedDraws, priceOf, sumItems, yen, type PriceGroup } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "rof-mao-3rd-live-tri-all-in-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.rofmao;
const items = list.items;
const LIST_URL = list.listUrl!;
const p = (name: string) => priceOf(items, name);

export const metadata = mochicoArticleMeta(post, [
  "ROF-MAO 3rd LIVE グッズ",
  "ROF-MAO グッズ 価格",
  "ROF-MAO TRI Λll IN",
  "ろふまお 3rdライブ グッズ",
  "ROF-MAO 事前受注 いつまで",
  "ROF-MAO 物販",
  "にじさんじ ライブグッズ 2027",
  "GMOアリーナさいたま ROF-MAO",
]);

const TOTAL = sumItems(items);
const COOKIE = "おみやげクッキー";
const STORE_TOTAL = TOTAL - p(COOKIE);
const MEMBER_ITEMS = ["Tシャツ", "エコバッグ", "モチーフチャーム", "アクリルスタンド", "にじぱぺっと", "タオルホルダー", "缶バッジセット", "ステッカーセット", "クリアファイル＆ミニポスター"];
const MEMBER = MEMBER_ITEMS.reduce((a, n) => a + p(n), 0);
const CARD = p("ランダムフォト風カード");
const cardDraws = Math.round(expectedDraws(9));
// 3人分＋ランダム全9種（重複なしの最少）まで
const EVERY_VERSION = TOTAL + MEMBER * 2 + CARD * 8;
const bookmarks = (n: number) => Math.min(20, Math.floor(n / 3000));

const TOC: TocItem[] = [
  { id: "deadline", label: "12/31 23:59までにやること" },
  { id: "course", label: "1万円・3万円・全点コース" },
  { id: "bias", label: "推し1人分・3人分の計算" },
  { id: "random", label: "ランダムカード全9種の現実" },
  { id: "miss", label: "見逃しやすい順のチェック" },
  { id: "price", label: "全16点の価格表" },
  { id: "day", label: "当日の動き方とチケット" },
];

const THREE = "全3種（加賀美ハヤト／不破湊／甲斐田晴）";
const PRICE_GROUPS: PriceGroup[] = [
  {
    title: "ライバー別（全3種）",
    rows: [
      { name: "Tシャツ", note: "身丈73・身幅55cm。寸法の案内は1種類" },
      { name: "エコバッグ", note: "約34×52cm" },
      { name: "モチーフチャーム", note: "約8×18cm" },
      { name: "アクリルスタンド", note: "本体 約5×14.7cm以内" },
      { name: "にじぱぺっと", note: "本体 約8×11cm" },
      { name: "タオルホルダー" },
      { name: "缶バッジセット", note: "1種2個セット・約57mm" },
      { name: "ステッカーセット", note: "1種4枚セット" },
      { name: "クリアファイル＆ミニポスター", note: "A4サイズのポスターつき" },
    ],
  },
  {
    title: "3人共通（全1種）",
    rows: [
      { name: "パーカー", note: "着丈72・身幅62cm。寸法の案内は1種類" },
      { name: "ペンライト", note: "公演中は点灯を控える。単4電池3本" },
      { name: "箔押しアクリルパネル", note: "約14.8×21cm" },
      { name: "ショルダーバッグ", note: "本体 約26×16×11.5cm" },
      { name: "マフラータオル", note: "約112×20cm" },
    ],
  },
  { title: "ランダム（1回分の価格）", rows: [{ name: "ランダムフォト風カード", note: "全9種。1会計40点まで" }] },
  { title: "オフィシャルストアでは取り扱いなし", rows: [{ name: COOKIE, note: "10個入り。ステッカー・巾着つき" }] },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="rofmao"
      heading={
        <>
          ROF-MAO 3rd LIVE <mark style={{ whiteSpace: "nowrap" }}>グッズ全16点</mark>の価格と予算
        </>
      }
      heroLead="年が明けたら、もう注文できない。ROF-MAO 3rd LIVE「TRI Λll IN」のグッズの事前受注は、12/31(木) 23:59で終わります。全16点で46,500円、推し1人分なら18,100円。除夜の鐘より先に、カートを決めよう。"
      stickers={["受注 12/31 23:59まで", "5/16 GMOアリーナさいたま", "推し1人分 18,100円", "購入特典あり"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          totalNote={`ストアの事前受注で買える15点なら ${yen(STORE_TOTAL)}`}
          days={[
            { label: "事前受注の締切まで", at: "2026-12-31T23:59:00+09:00", dateLabel: "12/31(木) 23:59 まで" },
            { label: "開演まで", at: "2027-05-16T18:00:00+09:00", dateLabel: "5/16(日) 18:00 開演" },
          ]}
        />
      }
      unofficialNote="この記事は、にじさんじ公式サイトの公演ページ、ANYCOLOR の発表、にじさんじオフィシャルストアの情報をもとに、ToolBoxJP 編集部がまとめた非公式のガイドです。運営会社・出演者とは関係ありません（2026年12月27日時点）。"
    >
      <ListCta href={LIST_URL} campaign={SLUG} placement="intro" title="オールインする前に、合計だけ見ておこう" button="16点からカートの中身を決める">
        全16点が値段つきで並んだリストです。欲しいものに「欲しい」を付けると、自分の合計がその場で出ます。推しのTシャツにチャームを足したら？ パーカーを入れたら？ 締切の前に、注文する中身を固められます。
      </ListCta>

      <Tldr
        items={[
          <>
            <strong>事前受注は 12/31(木) 23:59 まで</strong>。上限つきなので、すでに在庫なしの種類もある
          </>,
          <>
            全16点で {yen(TOTAL)}。ライバー別の9点を推し1人分そろえると <strong>{yen(MEMBER)}</strong>
          </>,
          <>
            <strong>ペンライトは公演中に点けられない</strong>。会場では、入場特典のブレスレットライトが光る
          </>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="deadline" num={1}>
        12/31 23:59までにやること
      </H2>
      <Timeline
        items={[
          { date: "〜12/31(木) 23:59", text: <><strong>にじさんじオフィシャルストアで事前受注</strong>（上限つき）</>, hot: true },
          { date: "4月中旬以降", text: "順次発送。複数の商品を頼むと、全部そろってからの発送" },
          { date: "5/16(日)", text: "公演当日。会場でもグッズを販売（時間などは未発表）" },
        ]}
      />
      <Card kind="caution" label="もう「在庫なし」の種類があります">
        <p>
          12/27 に公式ストアを確認したところ、<strong>エコバッグとモチーフチャームの、加賀美ハヤト・甲斐田晴の2種が「在庫なし」</strong>の表示でした。上限つきの受注販売なので、ほかの商品も締切より前に終わることがあります。会場販売の在庫は別に用意すると案内されています。
        </p>
      </Card>
      <p>
        注文するときの落とし穴は2つ。<strong>ROF-MAO 3rd LIVE 以外の商品とは一緒に注文できません</strong>。それから、公演日までに確実に届けられる数には限りがある、と案内されています。5/16に着て行きたい・持って行きたいものほど早めに。
      </p>

      <H2 id="course" num={2}>
        1万円・3万円・全点コース
      </H2>
      <p>どれも事前受注で買える商品だけで組みました（送料は別）。税込3,000円ごとに、特典のダイカットしおり（全6種ランダム）が1枚付きます。</p>
      <Course
        label="1万円コース"
        title="推しを着て、推しを飾る"
        items={items}
        lines={[
          { name: "Tシャツ", note: "推しの1種" },
          { name: "モチーフチャーム", note: "推しの1種（在庫なしの種類あり）" },
          { name: "アクリルスタンド", note: "推しの1種" },
          { name: "缶バッジセット", note: "推しの2個セット" },
        ]}
      >
        足すとぴったり1万円。特典のしおりは{bookmarks(10000)}枚です。チャームが在庫なしなら、同じくらいの価格のエコバッグ（2,500円）や、にじぱぺっと（1,700円）と入れ替えを。
      </Course>
      <Course
        label="3万円コース"
        title="推し1人分を全部＋3人のライブの記念"
        items={items}
        lines={[
          ...MEMBER_ITEMS.map((name) => ({ name })),
          { name: "箔押しアクリルパネル", note: "3人共通" },
          { name: "ショルダーバッグ", note: "3人共通" },
          { name: "マフラータオル", note: "3人共通" },
          { name: "ランダムフォト風カード", note: "1回分" },
        ]}
      >
        こちらも、ぴったり3万円。推しのグッズ9点をコンプリートして、しおりは{bookmarks(30000)}枚。いちばん「オールイン」らしい買い方です。加賀美ハヤト・甲斐田晴の分は、エコバッグとチャームが12/27時点で在庫なしなので、その2点（4,800円）は会場販売の発表を待つことになります。
      </Course>
      <h3>全点コンプリート</h3>
      <SumRows
        rows={[
          { label: "事前受注で買える15点", note: `しおり${bookmarks(STORE_TOTAL)}枚`, value: STORE_TOTAL },
          { label: "おみやげクッキー", note: "オフィシャルストアでは取り扱いなし", value: p(COOKIE) },
          { label: "全16点を1つずつ", value: TOTAL, strong: true },
        ]}
      />
      <p>
        3人分のライバー別グッズと、ランダムカード全9種（ダブりなしの最少）まで含めると <strong>{yen(EVERY_VERSION)}</strong>。3人まとめて推す人の、本当のゴールはここです。
      </p>

      <ListCta href={LIST_URL} campaign={SLUG} placement="inline" title="「ぴったり1万円」を、自分の推しで作る" button="コースを組み替えて計算する">
        チャームをやめてぱぺっとにしたら、あと何が入る？ チェックを付け替えるだけで合計が変わります。注文が済んだら「持ってる」にしておけば、会場で買い足すものだけが残ります。
      </ListCta>

      <H2 id="bias" num={3}>
        推し1人分・3人分の計算
      </H2>
      <p>加賀美ハヤト・不破湊・甲斐田晴の3種があるのは、この9点です。</p>
      <SumRows
        rows={[
          ...MEMBER_ITEMS.map((name) => ({ label: name, value: p(name) })),
          { label: "推し1人分（9点）", value: MEMBER, strong: true },
          { label: "3人全員分（27点）", value: MEMBER * 3, strong: true },
        ]}
      />
      <p>
        3人分をそろえたいけれど予算は抑えたい、という人は<strong>アクリルスタンド3人分で {yen(p("アクリルスタンド") * 3)}</strong>。3人が机の上に並びます。
      </p>

      <ArticleAd />

      <H2 id="random" num={4}>
        ランダムカード全9種の現実
      </H2>
      <p>
        ランダム商品は「ランダムフォト風カード」（{yen(CARD)}・全9種）の1つだけ。1枚は手軽でも、全部そろえるとなると話が変わります。
      </p>
      <SumRows
        rows={[
          { label: "9回で全種（ダブりなし）", note: "かなりの強運", value: CARD * 9 },
          { label: `平均では約${cardDraws}回`, note: "どれも同じ確率で出ると仮定した計算", value: CARD * cardDraws, strong: true },
          { label: "1会計の上限 40点", value: CARD * 40 },
        ]}
      />
      <p>出る確率、1回に入っている枚数、箱での販売は案内がありません。最後の1〜2種は、友だちとの交換を前提にするのが現実的です。</p>
      <Bubble>注文が届くのは4月中旬から。会場に行く前にダブりを確認しておけば、当日の交換がスムーズだよ。</Bubble>

      <H2 id="miss" num={5}>
        見逃しやすい順のチェック
      </H2>
      <DontMiss
        items={[
          { tag: "点灯NG", title: "公式ペンライトも、公演中は点けない", text: <>入場特典の<strong>無線制御ブレスレットライト</strong>を使った演出があるため、公式グッズを含めて点灯を控えるよう案内されています。{yen(p("ペンライト"))}のペンライトは、配信の視聴や会場での記念撮影に。</> },
          { tag: "ストアになし", title: "おみやげクッキーは事前受注で買えない", text: "オフィシャルストアでは取り扱いがない商品です。会場でいつ・何時から買えるかは、まだ発表がありません。会場の客席では開けずに、持ち帰って楽しむよう案内されています。" },
          { tag: "特典が違う", title: "ストアは3,000円ごと、会場は5,000円以上", text: "ストアは税込3,000円ごとに「ダイカットしおり」（全6種ランダム・1会計20枚まで）。会場は1会計5,000円以上で「特典ショッパー」1点。どちらも、なくなり次第終了です。" },
          { tag: "5点まで", title: "ほとんどの商品は5点まで", text: "種類がある商品は1種ごとに5点まで。缶バッジセットは1種40点まで、ランダムフォト風カードは1会計40点までです。" },
        ]}
      />

      <H2 id="price" num={6}>
        全16点の価格表
      </H2>
      <PriceTable caption="ROF-MAO 3rd LIVE - TRI Λll IN 公式グッズ" items={items} groups={PRICE_GROUPS} />
      <p className="text-sm">
        価格・種類・大きさは <a href="https://www.anycolor.co.jp/news/6zi4drot90d7" target="_blank" rel="noopener noreferrer">ANYCOLOR の発表</a>によるものです（2026年12月27日確認）。ライバー別は{THREE}。
      </p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={LIST_URL} listLabel="選んだら Mochico に残す" campaign={SLUG} />

      <H2 id="day" num={7}>
        当日の動き方とチケット
      </H2>
      <p>
        公演は<strong>2027年5月16日(日)、GMOアリーナさいたま。開場16:30・開演18:00</strong>です。
      </p>
      <Card kind="memo" label="会場販売で、まだ分からないこと">
        <p>
          当日の会場販売は発表済みですが、<strong>販売時間、整理券、購入制限、支払い方法、チケットなしで買えるかは未発表</strong>です。どうしても欲しいものは、締切までに事前受注で押さえるほうが確実です。
        </p>
      </Card>
      <ul>
        <li>スーツケースなどの大きな荷物は、持ち込みも預かりもできません</li>
        <li>メッセージボードや横断幕、ライブグッズ以外の鳴り物は使えません</li>
        <li>途中で退場すると、再入場できません</li>
        <li>入場のとき、チケットの名義と身分証の名前を確認します</li>
      </ul>
      <h3>チケットは3月から</h3>
      <Timeline
        items={[
          { date: "3/17(水) 12:00〜3/31(水) 23:59", text: "シリアル先行（抽選）。EP「RUN IT BACK」の初回生産分に入っているコードで申し込む", hot: true },
          { date: "4/5(月) 12:00〜4/14(水) 23:59", text: "ファンクラブ先行（抽選）" },
          { date: "4/19(月) 12:00〜4/25(日) 23:59", text: "イープラス先行（抽選）" },
          { date: "5/8(土) 12:00〜", text: "一般販売（先着）" },
        ]}
      />
      <p>S席 15,500円、A席 13,500円（税込）で、ブレスレットライト付き。1人2枚までです。デジタル版のEPには、シリアルが付きません。</p>
      <Checklist
        title="12/31までのチェック"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "欲しいものの在庫を公式ストアで見る", why: "在庫なしの種類が出ている" },
          { must: true, text: "ROF-MAO 3rd LIVE の商品だけでカートを作る", why: "ほかの商品とは一緒に注文できない" },
          { text: "合計を3,000円の倍数に近づける", why: "特典のしおりが3,000円ごとに1枚" },
          { text: "4月中旬以降に受け取れる住所か確かめる", why: "引っ越しの予定がある人は注意" },
        ]}
      />

      <ListCta href={LIST_URL} campaign={SLUG} placement="footer" title="年越しの前に、カートを決めきろう" button="ROF-MAOのグッズリストを開く">
        締切は 12/31(木) 23:59。注文したものに印を付けておけば、5/16の会場では「あと何を買うか」だけを見ればOKです。クッキーの買い忘れも防げます。
      </ListCta>
      <MochicoNudge title="にじさんじのグッズ、まとめて記録" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、ライブごとにグッズを記録できる無料のツールです。同じにじさんじのライブは <Link href="/blog/voltaction-evolve-goods">VOLTACTION のグッズ</Link>、はじめての人は <Link href="/blog/vtuber-live-goods-guide">VTuberライブのグッズの買い方</Link> もどうぞ。
        </p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://shop.nijisanji.jp/TAG_1318", title: "にじさんじオフィシャルストア（事前受注は12/31まで）", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://www.nijisanji.jp/events/rof-mao_3rdlive/", title: "公演ページ（チケット・注意事項）", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://www.anycolor.co.jp/news/6zi4drot90d7", title: "ANYCOLOR の発表（EP・ライブ・グッズの詳細）", icon: <Music size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://www.anycolor.co.jp/news/6zi4drot90d7", label: "ANYCOLOR「ROF-MAO EP『RUN IT BACK』発売・3rdライブ開催決定」（2026年12月27日確認）" },
          { href: "https://www.nijisanji.jp/events/rof-mao_3rdlive/", label: "にじさんじ公式サイト「ROF-MAO 3rd LIVE - TRI Λll IN」（2026年12月27日確認）" },
          { href: "https://shop.nijisanji.jp/TAG_1318", label: "にじさんじオフィシャルストア「ROF-MAO 3rd LIVE」（2026年12月27日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
