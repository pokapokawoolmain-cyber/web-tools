import Link from "next/link";
import { ShoppingBag, Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Checklist, Facts, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Timeline, Tldr, Toc, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, DontMiss, HeroNumbers, ListCta, PriceTable, sumItems } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "ff40th-exhibition-tokyo-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.ff40;
const items = list.items;
const TOTAL = sumItems(items);

export const metadata = mochicoArticleMeta(post, ["FF40周年 グッズ", "FF展 グッズ 値段", "ファイナルファンタジー 40周年 展 東京国立博物館", "FF40周年記念展 チケット", "FF展 購入制限", "終わりなきファンタジーの世界 グッズ", "FF 表慶館 グッズ"]);

const TOC: TocItem[] = [
  { id: "route", label: "展示が先、グッズは最後" },
  { id: "ticket", label: "いつ行く？ 前期・後期と夜の開館" },
  { id: "price", label: "主なグッズ33種の価格表" },
  { id: "art", label: "見返り美人とセフィロス。特別コレクション76点" },
  { id: "course", label: "5,000円・1万円・パーティーコース" },
  { id: "rule", label: "袋は5円、配送はなし" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="ff40"
      heading={
        <>
          FF40周年記念展の<mark style={{ whiteSpace: "nowrap" }}>主なグッズ33種</mark>と、買い忘れないまわり方
        </>
      }
      heroLead={`上野の表慶館に、40年分のクリスタルが集まります。公式のグッズサイトに並ぶのは142点。この記事では主な33種と、日本美術×FFの特別コレクションの価格をまとめました。売り場に入れるのは1回の入館で1度きり。展示を先に見るのが正解です。`}
      stickers={["1/8(金)〜4/4(日)", "東京国立博物館 表慶館", "オリジナルは各1個", "QR決済は不可"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          countLabel="主なグッズ"
          totalNote="種類を選べる商品は1種類だけ買ったときの計算です"
          days={[
            { label: "早割チケットの締切まで", at: "2027-01-07T23:59:00+09:00", dateLabel: "1/7(木) 23:59" },
            { label: "開幕まで", at: "2027-01-08T09:30:00+09:00", dateLabel: "1/8(金) 9:30" },
            { label: "前期の最終日まで", at: "2027-02-14T17:00:00+09:00", dateLabel: "2/14(日) 17:00" },
            { label: "閉幕まで", at: "2027-04-04T17:00:00+09:00", dateLabel: "4/4(日) 17:00" },
          ]}
        />
      }
      unofficialNote="この記事は、展覧会の公式サイトとグッズの特設サイト、紹介記事をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。スクウェア・エニックス、東京国立博物館とは関係ありません（2027年1月1日、開幕前の時点）。"
    >
      {list.listUrl && (
        <ListCta href={list.listUrl} campaign={SLUG} placement="intro" title="冒険の前に、持ちものを決めよう" button="FF展のリストを開く">
          「欲しい」を押すと合計がその場でわかります。1人1個までの商品から、先にチェックしておきましょう。
        </ListCta>
      )}
      <Tldr
        items={[
          <>売り場は<strong>入館した当日だけ</strong>。一度入ると<strong>展示には戻れない</strong>ので、見終えてから買う</>,
          <>会計は1回だけ。オリジナルは<strong>各1個</strong>、トレーディングは1BOXまで</>,
          <>支払いは現金、クレジットカードの一括、交通系IC。<strong>QRコード決済は使えない</strong></>,
          <>早割は<strong>1/7(木)23:59まで</strong>。一般は3,500円が3,200円に</>,
        ]}
      />
      <Toc items={TOC} />
      <H2 id="route" num={1}>
        展示が先、グッズは最後
      </H2>
      <p>売り場は表慶館の中ではなく、<strong>平成館前の広場</strong>にあります。入館した人に渡される利用券で1回だけ入れて、会計も1回。そこから展示へは戻れません。</p>
      <Timeline
        items={[
          { date: "入館の前", text: <>ロッカーやトイレを済ませておく。入館できるのは閉館の30分前まで</> },
          { date: "展示を見る", text: <>気になった作品と、ほしいグッズをメモ</> },
          { date: "グッズ売り場へ", text: <>ここから先は戻れない。会計は1回</>, hot: true },
          { date: "帰る前に", text: <>チョコボのキッチンカー「CHOCOBO DRIVE-IN」も会場に登場</> },
        ]}
      />
      <Bubble>入館は閉館30分前までだけど、ぎりぎりだと展示もグッズも駆け足になるよ。買いもの用に1時間は残しておきたいな。</Bubble>
      <H2 id="ticket" num={2}>
        いつ行く？ 前期・後期と夜の開館
      </H2>
      <Facts
        items={[
          { label: "会期", children: <>1/8(金)〜4/4(日)。前期は2/14(日)まで、後期は2/16(火)から</> },
          { label: "時間", children: <>9:30〜17:00。金・土曜と1/10(日)・3/21(日)は20:00まで</> },
          { label: "休み", children: <>月曜日と、1/12(火)・3/23(火)。1/11・2/22・3/22・3/29の月曜は開館</> },
          { label: "入場枠", children: <>日にちと時間帯の指定制。午前は9:30〜13:30、午後は13:30〜16:30（夜間開館の日は19:30まで）</> },
          { label: "入場特典", children: <>カード全6種。期間ごとに2種のうち1枚がランダム</> },
        ]}
      />
      <div className={s.tableWrap} role="region" aria-label="FF40周年記念展のチケット" tabIndex={0}>
        <table className={`${s.table} ${s.tableFit}`}>
          <thead>
            <tr>
              <th scope="col"></th>
              <th scope="col">早割（1/7まで）</th>
              <th scope="col">通常</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">一般</th>
              <td>3,200円</td>
              <td>3,500円</td>
            </tr>
            <tr>
              <th scope="row">学生</th>
              <td>2,400円</td>
              <td>2,700円</td>
            </tr>
            <tr>
              <th scope="row">子ども</th>
              <td>1,100円</td>
              <td>1,300円</td>
            </tr>
            <tr>
              <th scope="row">グッズつき「+9999カンスト」</th>
              <td>13,199円</td>
              <td>13,499円</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>グッズの種類が前期と後期で入れ替わるかは、確認できていません。会場の建物や行き方は<Link href="/blog/tokyo-national-museum-hyokeikan-guide">表慶館のガイド</Link>へ。</p>
      <H2 id="price" num={3}>
        主なグッズ33種の価格表
      </H2>
      <PriceTable
        caption="FF40周年記念展の主なグッズ"
        items={items}
        groups={[
          {
            title: "オリジナル：本・着る（各1個まで）",
            rows: [
              { name: "公式図録" },
              { name: "公式ブックレット", note: "これだけ3個まで" },
              { name: "キャップ タイトルロゴ（FFI）" },
              { name: "キャップ ジョブマスター" },
              { name: "グラフィカルシャツ サイファー vs オーディン" },
              { name: "MA-1ジャケット 神羅カンパニー" },
            ],
          },
          {
            title: "オリジナル：飾る・使う（各1個まで）",
            rows: [
              { name: "ぬいぐるみ ギルガメッシュ達磨" },
              { name: "アクリルブックエンド パロム＆ポロム" },
              { name: "名台詞 バランスゲーム" },
              { name: "マルチケース モグオのセーブブック" },
              { name: "ジョッキ ケフカ" },
              { name: "耳かき ユウナの杖" },
              { name: "ワールドマップ マグネットコースター", note: "FFVI〜XI・6種から選ぶ" },
              { name: "バスパウダーセット" },
              { name: "正宗 ロングバームクーヘン" },
            ],
          },
          {
            title: "オリジナル：トレーディング（1BOXまで）",
            rows: [
              { name: "トレーディングキーホルダー WIRE FRAME", note: "6種" },
              { name: "トレーディングキーホルダー BOSS COLLECTION", note: "7種" },
              { name: "トレーディングミラーアクリルマグネット FFI〜VIII", note: "8種" },
              { name: "トレーディングミラーアクリルマグネット FFIX〜XVI", note: "8種" },
              { name: "トレーディングクリスタル型アクリルキーホルダー", note: "10種" },
            ],
          },
          {
            title: "先行販売（3個または3BOXまで）",
            rows: [
              { name: "40周年ぬいぐるみ チョコボ" },
              { name: "40周年ぬいぐるみ モーグリ" },
              { name: "パッケージアートTシャツ", note: "FFI〜XVI・16種から選ぶ" },
              { name: "文字デザイン湯飲み", note: "ジョブ・召喚獣" },
              { name: "クリアしおりセット" },
              { name: "ステッカーセット" },
              { name: "チョコインクッキー" },
              { name: "ミュージックコレクションキーチェーン", note: "16種" },
              { name: "アクリルキーホルダーコレクション", note: "16種" },
              { name: "黒執事×FF キャンバスパネル" },
              { name: "黒執事×FF ミニアクリルブロック", note: "A〜Fから選ぶ" },
              { name: "黒執事×FF トレーディング缶バッジ", note: "18種" },
              { name: "黒執事×FF トレーディングアクリルチャーム", note: "18種" },
            ],
          },
        ]}
      />
      <p className={s.tableNote}>価格はグッズの特設サイトと紹介記事で確認しました（税込、2027年1月1日）。142点のうち、主な33種を載せています。商品名は、見分けやすいように短くしたものがあります。</p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={list.listUrl ?? "/mochico"} listLabel="買うものを Mochico で管理する" campaign={SLUG} />
      <ArticleAd />
      <H2 id="art" num={4}>
        見返り美人とセフィロス。特別コレクション76点
      </H2>
      <p>
        国宝や浮世絵のとなりに、召喚獣が並びます。東京国立博物館の収蔵品とFFを組み合わせた特別コレクションは76点。こちらも各1個までです。
      </p>
      <Facts
        items={[
          { label: "Tシャツ 各5,500円", children: <>見返り美人×セフィロス、江戸兵衛×ギルガメッシュ、江戸三美人×ティファ・エアリス・ライトニング、孔雀明王×ジョシュア、神奈川沖浪裏×FFIX</> },
          { label: "埴輪のぬいぐるみ", children: <>埴輪サボテンダー 2,200円、埴輪オーディン 6,600円</> },
          { label: "飾る", children: <>掛け軸風タペストリー 2,420円、アクリルブロック 1,210〜2,420円、ギャラリーカード 550円</> },
          { label: "使う", children: <>トートバッグ 4,400円、マウスパッド 5,500円、手ぬぐい・巾着・ポーチ 各1,650円</> },
          { label: "スカジャン（受注）", children: <>27,500円が2種、36,300円が1種</> },
        ]}
      />
      <p>上の表や予算チェックには、特別コレクションを入れていません。買う予定の分は足して考えてください。</p>
      <H2 id="course" num={5}>
        5,000円・1万円・パーティーコース
      </H2>
      <Course label="5,000円ほど" title="はじまりのパーティー" items={items} lines={[{ name: "公式ブックレット" }, { name: "ワールドマップ マグネットコースター" }, { name: "トレーディングクリスタル型アクリルキーホルダー" }]}>
        薄くて軽いものだけで組みました。上野を歩いて回る日に向いています。
      </Course>
      <Course label="1万円ほど" title="展示の記憶を、本棚へ" items={items} lines={[{ name: "公式図録" }, { name: "アクリルブックエンド パロム＆ポロム" }, { name: "耳かき ユウナの杖" }]}>
        図録を、石化したパロムとポロムが支えてくれます。図録は重いので、かばんに余裕を。
      </Course>
      <Course label="ぬいぐるみ3匹" title="チョコボとモーグリと達磨" items={items} lines={[{ name: "40周年ぬいぐるみ チョコボ" }, { name: "40周年ぬいぐるみ モーグリ" }, { name: "ぬいぐるみ ギルガメッシュ達磨" }]}>
        ギルガメッシュ達磨は1人1個まで。チョコボとモーグリは3個まで買えます。
      </Course>
      <H2 id="rule" num={6}>
        袋は5円、配送はなし
      </H2>
      <Facts
        items={[
          { label: "支払い", children: <>現金、クレジットカード（一括）、交通系IC。QRコード決済は使えません</> },
          { label: "買いもの袋", children: <>1枚5円</> },
          { label: "配送・取り置き", children: <>どちらもありません。大きな商品も持ち帰りです</> },
          { label: "BOXで買うとき", children: <>全種類がそろうとは限りません</> },
          { label: "買えなかったとき", children: <>一部の商品には、後日の通販や事後販売があります</> },
          { label: "音声ガイド", children: <>「SOUND WALK」1,800円。AIを使った体験には、スマホに Gemini のアプリが必要です</> },
        ]}
      />
      <DontMiss
        items={[
          { tag: "1/7", title: "早割は23:59まで", text: <>一般なら1人300円、2人で600円。浮いた分でコースターに近づきます。</> },
          { tag: "2/14", title: "前期はこの日まで", text: <>2/15は休館で、後期は2/16から。入場特典のカードも期間で変わります。</> },
          { tag: "会計", title: "やり直しはきかない", text: <>会計は1回の入場につき1回。並ぶ前に、リストをもう一度見てください。</> },
        ]}
      />
      <Checklist
        title="売り場に入る前の確認"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "展示を全部見たか", why: "グッズ売り場からは戻れない" },
          { must: true, text: "現金・カード・交通系IC", why: "QRコード決済は不可" },
          { must: true, text: "1個までの商品に漏れがないか", why: "会計は1回だけ" },
          { text: "図録やジャケットが入る大きめの袋" },
          { text: "頼まれた分を買えるか", why: "オリジナルは1人1個" },
        ]}
      />
      {list.listUrl && (
        <ListCta href={list.listUrl} campaign={SLUG} placement="footer" title="142点の中から選んだものを、セーブする" button="FF展のリストで記録する">
          買ったら「持ってる」を押すだけ。後期にもう一度行くときの、買い足しメモにもなります。
        </ListCta>
      )}
      <MochicoNudge title="冒険の記録を、グッズで残す" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、イベントごとにグッズを記録できる無料のツールです。上野では、2/16から松坂屋で<Link href="/blog/twisted-wonderland-exhibition-ueno-goods">ツイステッドワンダーランド展</Link>も始まります。
        </p>
      </MochicoNudge>
      <OfficialLinks
        items={[
          { href: "https://www.jp.square-enix.com/ff40th/exhibition/", title: "展覧会の公式サイト", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://ff40th-exhibition-goods.com/", title: "グッズの特設サイト", icon: <ShoppingBag size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://www.jp.square-enix.com/ff40th/exhibition/", label: "FF40周年記念展 公式サイト（会期・時間・チケット・入場特典、2027年1月1日確認）" },
          { href: "https://ff40th-exhibition-goods.com/", label: "グッズ特設サイト（商品・購入制限・売り場の利用方法・支払い、2027年1月1日確認）" },
          { href: "https://jp.finalfantasy.com/40th_news/2001079/", label: "FINAL FANTASY 40周年のお知らせ（2027年1月1日確認）" },
          { href: "https://flamelitt.com/articles/ff40th-exhibition-goods-palom-porom-bookend-price-tickets/", label: "flamelitt（グッズの価格の紹介記事、2027年1月1日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
