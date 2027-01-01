import Link from "next/link";
import { Store, Train } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Facts, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Tldr, Toc, VenueBasics, type TocItem } from "../_components/oshi/OshiArticle";
import { VenueRoute } from "../_components/oshi/VenueRoute";

const SLUG = "tokyo-station-ichiban-plaza-guide";
const post = getBlogPost(SLUG)!;

export const metadata = mochicoArticleMeta(post, ["いちばんプラザ 東京駅 行き方", "東京キャラクターストリート 行き方", "東京駅一番街 いちばんプラザ", "いちばんプラザ ポップアップ", "東京キャラクターストリート 改札外", "東京駅 八重洲地下中央口", "東京駅 手荷物預かり"]);

const TOC: TocItem[] = [
  { id: "access", label: "合言葉は「八重洲・地下・中央口」" },
  { id: "locker", label: "荷物は3つの預け方" },
  { id: "shop", label: "支払いと、館内の設備" },
  { id: "live", label: "1/8〜1/21は文豪ストレイドッグス" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      heading={
        <>
          東京駅<mark>いちばんプラザ</mark>の行き方：八重洲地下中央口からすぐ
        </>
      }
      heroLead={`東京駅でいちばん迷うのは、地上か地下か、改札の中か外か。いちばんプラザの答えは「地下1階、改札の外、八重洲側」です。この3つだけ覚えておけば、発車前の30分でも寄り道できます。`}
      stickers={["会場ガイド", "地下1階・改札の外", "八重洲地下中央口", "10:00〜20:30"]}
      unofficialNote="この記事は、東京駅一番街の公式サイトをもとに ToolBoxJP 編集部がまとめた非公式のガイドです。東京駅一番街の運営会社とは関係ありません。図は編集部が作った簡略図です（2027年1月1日時点）。"
    >
      <Tldr
        items={[
          <><strong>八重洲地下中央口</strong>の改札を出てすぐ。東京キャラクターストリートの中央</>,
          <><strong>改札の外</strong>にある。乗り換えの途中なら、一度出る必要がある</>,
          <>荷物は館内のロッカーか、東京駅の<strong>手荷物預かり</strong>へ</>,
        ]}
      />
      <Toc items={TOC} />
      <H2 id="access" num={1}>
        合言葉は「八重洲・地下・中央口」
      </H2>
      <VenueRoute
        venue="いちばんプラザ"
        place="東京駅一番街 B1 東京キャラクターストリート"
        stops={[
          { from: "JR 在来線のホーム", time: "八重洲地下中央口へ", how: "地下1階に下りてから改札を出る", main: true },
          { from: "新幹線のホーム", time: "八重洲側へ", how: "改札を出て、地下1階へ下りる" },
          { from: "丸の内側の出口", time: "八重洲側まで移動", how: "駅の反対側なので、時間に余裕を" },
        ]}
      />
      <p>
        案内板では「東京駅一番街」「東京キャラクターストリート」を探してください。いちばんプラザは、キャラクターの店が並ぶ通りの中ほどにある、期間限定のイベントの場所です。
      </p>
      <Card kind="caution" label="乗り換えの途中で寄る人へ">
        <p>改札の外にあるので、きっぷの種類によっては途中で出ると、そこで使い終わりになります。新幹線に乗る前か、降りて改札を出たあとに寄るのが分かりやすい順番です。</p>
      </Card>
      <H2 id="locker" num={2}>
        荷物は3つの預け方
      </H2>
      <Facts
        items={[
          { label: "館内のロッカー", children: <>東京駅一番街の中にあります。空きは「ロッカーコンシェルジュ」で確かめられます</> },
          { label: "手荷物預かり", children: <>東京駅では、佐川急便のサービスを利用できます</> },
          { label: "駅のロッカー", children: <>改札の中で預けると、外に出たあと取りに戻れないことがあります。預ける前に、改札の中か外かを確認しましょう</> },
        ]}
      />
      <Bubble>POP UPの通路は広くないから、キャリーケースは先に預けよう。両手が空くと、缶バッジも落ち着いて選べるね。</Bubble>
      <ArticleAd />
      <H2 id="shop" num={3}>
        支払いと、館内の設備
      </H2>
      <Facts
        items={[
          { label: "営業時間", children: <>東京キャラクターストリートは10:00〜20:30</> },
          { label: "支払い", children: <>クレジットカード、電子マネー、QRコード決済が使えます。期間限定の店は、店ごとの案内も確認を</> },
          { label: "授乳室", children: <>B1の付近に1か所</> },
        ]}
      />
      <H2 id="live" num={4}>
        1/8〜1/21は文豪ストレイドッグス
      </H2>
      <p>
        『文豪ストレイドッグス』“出張” POP UP SHOP ～黒の時代篇～が開かれます。<strong>1/8〜10の10:00〜13:00は整理券制</strong>、最終日は18:00まで。購入特典のステッカーは1/15に絵柄が替わります。グッズ27点の価格は「<Link href="/blog/bungo-stray-dogs-tokyo-station-popup-2027-goods">文スト POP UP SHOPのグッズ</Link>」へ。
      </p>
      <MochicoNudge title="期間限定の店で買ったグッズを残す" campaign={SLUG}>
        <p>「Mochico（モチコ）」は、イベントごとにグッズを写真つきで一覧にして、持っているものをタップで記録できるアプリです。</p>
      </MochicoNudge>
      <OfficialLinks
        items={[
          { href: "https://www.tokyoeki-1bangai.co.jp/access/", title: "アクセス（公式）", icon: <Train size={18} strokeWidth={2} /> },
          { href: "https://www.tokyoeki-1bangai.co.jp/tokyocharacterstreet/", title: "東京キャラクターストリート（公式）", icon: <Store size={18} strokeWidth={2} /> },
        ]}
      />
      <VenueBasics
        venue="東京駅 いちばんプラザ"
        checked="2027年1月1日"
        rows={[
          { label: "場所", value: "東京駅一番街 B1。東京キャラクターストリートの中央。改札の外" },
          { label: "営業時間", value: "10:00〜20:30（イベントの最終日などは変わる）" },
          { label: "手荷物預かり", value: "東京駅で佐川急便のサービスを利用できる" },
          { label: "コインロッカー", value: "館内にあり。「ロッカーコンシェルジュ」で空きを確認" },
          { label: "授乳室", value: "B1の付近に1か所" },
          { label: "支払い", value: "カード・電子マネー・QRコード決済" },
        ]}
      />
      <Sources
        items={[
          { href: "https://www.tokyoeki-1bangai.co.jp/access/", label: "東京駅一番街「アクセス」（改札からの道順、2027年1月1日確認）" },
          { href: "https://www.tokyoeki-1bangai.co.jp/faq/", label: "東京駅一番街「よくある質問」（ロッカー・手荷物・支払い、2027年1月1日確認）" },
          { href: "https://www.tokyoeki-1bangai.co.jp/serviceguide/", label: "東京駅一番街「サービス案内」（授乳室など、2027年1月1日確認）" },
          { href: "https://www.tokyoeki-1bangai.co.jp/tokyocharacterstreet/", label: "東京キャラクターストリート（営業時間、2027年1月1日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
