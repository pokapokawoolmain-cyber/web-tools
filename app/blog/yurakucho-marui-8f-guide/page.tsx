import Link from "next/link";
import { Ticket, MapPin } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Facts, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Tldr, Toc, VenueBasics, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { VenueRoute } from "../_components/oshi/VenueRoute";

const SLUG = "yurakucho-marui-8f-guide";
const post = getBlogPost(SLUG)!;

export const metadata = mochicoArticleMeta(post, ["有楽町マルイ 8階 イベント", "有楽町マルイ 行き方", "有楽町マルイ 営業時間", "有楽町マルイ ポップアップ 2027", "有楽町マルイ 原画展", "有楽町マルイ ロッカー"]);

const TOC: TocItem[] = [
  { id: "access", label: "有楽町駅の目の前、上がるのは8階まで" },
  { id: "time", label: "店は20時まで、8階は19時まで" },
  { id: "bag", label: "荷物と支払いで気をつけること" },
  { id: "live", label: "1月の8階は、原画展とPOP UP" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      heading={
        <>
          <mark>有楽町マルイ 8階</mark>イベント会場の行き方と、時間の注意
        </>
      }
      heroLead={`駅から1分。原画展やPOP UPの常連なら、何度も上がることになる8階です。迷う場所ではないからこそ、気をつけたいのは時間。店が開いていても、8階のイベントは先に終わることがあります。`}
      stickers={["会場ガイド", "JR有楽町駅 約1分", "8階", "イベントは19:00まで"]}
      unofficialNote="この記事は、観光案内サイトと、8階で開かれるイベントの公式サイトをもとに ToolBoxJP 編集部がまとめた非公式のガイドです。有楽町マルイの公式サイトは編集部の環境から読めなかったため、館内の設備は確認できていません。運営会社とは関係ありません。図は編集部が作った簡略図です（2027年1月1日時点）。"
    >
      <Tldr
        items={[
          <>JR<strong>有楽町駅から約1分</strong>。銀座駅からは約7分</>,
          <>1月の8階イベントは<strong>11:00〜19:00</strong>。店の閉店時間より早く終わる</>,
          <>館内のロッカーは確認できていない。<strong>大きな荷物は先に預けて</strong></>,
        ]}
      />
      <Toc items={TOC} />
      <H2 id="access" num={1}>
        有楽町駅の目の前、上がるのは8階まで
      </H2>
      <VenueRoute
        venue="有楽町マルイ 8階"
        place="千代田区有楽町2-7-1"
        stops={[
          { from: "有楽町駅", line: "JR", time: "徒歩 約1分", how: "駅のすぐ前", main: true },
          { from: "有楽町駅", line: "東京メトロ 有楽町線", time: "徒歩 約5分", how: "地下から地上へ" },
          { from: "銀座駅", line: "東京メトロ", time: "徒歩 約7分", how: "銀座の買いものの前後に" },
        ]}
        note="徒歩の時間は観光案内サイトの目安です。"
      />
      <p>時間指定のイベントでは、駅からの1分より、エレベーターを待つ時間のほうが長いかもしれません。指定時刻の10分前には館内に着いておきましょう（編集部の目安です）。</p>
      <H2 id="time" num={2}>
        店は20時まで、8階は19時まで
      </H2>
      <div className={s.tableWrap} role="region" aria-label="時間のちがい" tabIndex={0}>
        <table className={`${s.table} ${s.tableFit}`}>
          <thead>
            <tr>
              <th scope="col"></th>
              <th scope="col">時間</th>
              <th scope="col">注意</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">有楽町マルイの店</th>
              <td>11:00〜20:00</td>
              <td>2023年6月時点の案内</td>
            </tr>
            <tr>
              <th scope="row">松井優征 原画展（8階）</th>
              <td>11:00〜19:00</td>
              <td>最終入場は18:30</td>
            </tr>
            <tr>
              <th scope="row">レイアース POP UP（8階）</th>
              <td>11:00〜19:00</td>
              <td>入場無料・予約なし</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>「仕事のあとに寄れる」と思っても、原画展は18:30を過ぎると入れません。平日の夜に行く人は、退勤の時間から逆算を。</p>
      <ArticleAd />
      <H2 id="bag" num={3}>
        荷物と支払いで気をつけること
      </H2>
      <Facts
        items={[
          { label: "ロッカー", children: <>館内にあるかどうかは確認できていません。東京駅から来る人は、東京駅で預けてから向かうと身軽です</> },
          { label: "支払い", children: <>エポスカードで払うと特典が増えるイベントがあります。原画展では、しおりがもう1枚もらえます</> },
        ]}
      />
      <Bubble>原画展は会計が原則1回だけ。8階まで上がる前に、買うものをスマホのメモに残しておくと、売り場であわてないよ。</Bubble>
      <H2 id="live" num={4}>
        1月の8階は、原画展とPOP UP
      </H2>
      <ul>
        <li>
          <strong>松井優征 原画展 ～The Appeal of Human～ 1/15(金)〜24(日)</strong>：入場2,200円。東京の新発売19点の価格は「<Link href="/blog/matsui-yusei-exhibition-tokyo-goods">松井優征 原画展 東京のグッズ</Link>」へ。
        </li>
        <li>
          <strong>魔法騎士レイアース POP UP STORE 1/15(金)〜31(日)</strong>：8階のSUKI PLACE6で11:00〜19:00、入場無料。価格は「<Link href="/blog/rayearth-popup-yurakucho-2027-goods">レイアース POP UPのグッズ</Link>」へ。
        </li>
      </ul>
      <MochicoNudge title="8階で買ったグッズを、イベントごとに残す" campaign={SLUG}>
        <p>「Mochico（モチコ）」は、イベントごとにグッズを写真つきで一覧にして、持っているものをタップで記録できるアプリです。</p>
      </MochicoNudge>
      <OfficialLinks
        items={[
          { href: "https://matsuiyuseigengaten.anicarm.com/", title: "松井優征 原画展 公式サイト", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://visit-chiyoda.tokyo/app/spot/detail/870", title: "有楽町マルイの案内（千代田区観光協会）", icon: <MapPin size={18} strokeWidth={2} /> },
        ]}
      />
      <VenueBasics
        venue="有楽町マルイ 8階"
        checked="2027年1月1日（紹介サイトの情報）"
        rows={[
          { label: "場所", value: "千代田区有楽町2-7-1" },
          { label: "営業時間", value: "店は11:00〜20:00（2023年6月時点）。8階のイベントは別の時間" },
          { label: "クローク", value: "未確認" },
          { label: "コインロッカー", value: "未確認" },
          { label: "トイレ", value: "未確認" },
          { label: "物販（次のイベント）", value: "松井優征 原画展。会計は原則1回、後日の配送はなし" },
        ]}
      />
      <Sources
        items={[
          { href: "https://visit-chiyoda.tokyo/app/spot/detail/870", label: "千代田区観光協会（住所・駅からの時間・営業時間、2027年1月1日確認）" },
          { href: "https://matsuiyuseigengaten.anicarm.com/", label: "松井優征 原画展 公式サイト（会期・時間・会計、2027年1月1日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
