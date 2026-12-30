import Link from "next/link";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import {
  ArticleAd,
  Bubble,
  Card,
  Figure,
  H2,
  MochicoNudge,
  OfficialLinks,
  OshiArticleLayout,
  Sources,
  Stats,
  Tldr,
  Toc,
  oshiStyles as s,
  type TocItem,
  VenueBasics,
} from "../_components/oshi/OshiArticle";
import { LIVE_LISTS } from "../_components/oshi/live-lists";
import { VenueStayFrame } from "@/components/affiliate/frames";

const post = getBlogPost("yoyogi-national-gymnasium-guide")!;

export const metadata = mochicoArticleMeta(post, [
  "代々木第一体育館 アクセス",
  "代々木第一体育館 座席",
  "代々木第一体育館 コインロッカー",
  "代々木第一体育館 原宿口",
  "国立代々木競技場 ライブ",
  "代々木第一体育館 見え方",
  "代々木第一体育館 駐車場",
]);

const TOC: TocItem[] = [
  { id: "data", label: "まずは基本データ（最大約1万2900席）" },
  { id: "access", label: "行き方：原宿駅・明治神宮前駅から徒歩約5分" },
  { id: "seat", label: "入口は「原宿口」と「渋谷口」。座席ブロックの読み方" },
  { id: "locker", label: "館内にロッカーはない。荷物の置き場所" },
  { id: "inside", label: "館内のトイレ・売店・授乳室" },
  { id: "parking", label: "車と自転車（駐輪場はなし）" },
];

/** 自作の図：最寄り駅と入口の位置関係（模式図） */
function AccessMap() {
  return (
    <svg viewBox="0 0 360 300" role="img" aria-labelledby="yg-title yg-desc">
      <title id="yg-title">代々木第一体育館と最寄り駅の位置関係（模式図）</title>
      <desc id="yg-desc">北に代々木公園と明治神宮、北東にJR原宿駅と東京メトロ明治神宮前〈原宿〉駅があり、どちらも徒歩約5分。代々木公園駅は北西で徒歩約10分、渋谷駅は南で徒歩約15分。第一体育館は東側に原宿口、西側に渋谷口、南側に正面入口と駐車場がある。</desc>
      <rect x="10" y="10" width="340" height="270" rx="16" fill="#f1f8fd" />
      <text x="336" y="30" fontSize="11" fontWeight="900" fill="#136c9c" textAnchor="end">
        ↑ 北
      </text>
      <rect x="24" y="22" width="190" height="70" rx="14" fill="#cfead2" />
      <text x="119" y="52" fontSize="11.5" fontWeight="800" fill="#2f6b3a" textAnchor="middle">
        代々木公園・明治神宮
      </text>
      <text x="119" y="70" fontSize="10" fill="#2f6b3a" textAnchor="middle">
        （原宿門から敷地へ）
      </text>
      <rect x="236" y="44" width="110" height="50" rx="10" fill="#0f2f57" />
      <text x="291" y="64" fontSize="11" fontWeight="900" fill="#fff" textAnchor="middle">
        JR原宿駅
      </text>
      <text x="291" y="82" fontSize="9.5" fill="#d7ecfa" textAnchor="middle">
        明治神宮前〈原宿〉駅
      </text>
      <rect x="18" y="104" width="94" height="40" rx="10" fill="#e0e7ff" />
      <text x="65" y="122" fontSize="10" fontWeight="900" fill="#26306b" textAnchor="middle">
        代々木公園駅
      </text>
      <text x="65" y="137" fontSize="9.5" fill="#26306b" textAnchor="middle">
        徒歩約10分
      </text>
      <ellipse cx="180" cy="170" rx="96" ry="40" fill="#1f8fc9" />
      <text x="180" y="168" fontSize="12.5" fontWeight="900" fill="#fff" textAnchor="middle">
        第一体育館
      </text>
      <text x="180" y="186" fontSize="9.5" fill="#e3f3fc" textAnchor="middle">
        スタンドは北と南
      </text>
      <circle cx="276" cy="170" r="8" fill="#ffb347" />
      <text x="290" y="166" fontSize="10.5" fontWeight="900" fill="#8a4b00">
        原宿口
      </text>
      <text x="290" y="181" fontSize="9.5" fill="#8a4b00">
        （ふだんの入口）
      </text>
      <circle cx="84" cy="170" r="8" fill="#9aa7b4" />
      <text x="70" y="196" fontSize="10.5" fontWeight="800" fill="#4d6478" textAnchor="middle">
        渋谷口
      </text>
      <path d="M291 94 C 300 120, 296 148, 284 162" stroke="#ff8a3d" strokeWidth="4" fill="none" strokeDasharray="2 7" strokeLinecap="round" />
      <text x="304" y="128" fontSize="10" fontWeight="800" fill="#c2410c">
        徒歩約5分
      </text>
      <rect x="126" y="220" width="108" height="26" rx="8" fill="#ffffff" stroke="#b9e1f6" />
      <text x="180" y="237" fontSize="10" fill="#4d6478" textAnchor="middle">
        正面入口・駐車場（南）
      </text>
      <rect x="250" y="236" width="96" height="36" rx="10" fill="#fde2e7" />
      <text x="298" y="252" fontSize="10.5" fontWeight="900" fill="#9b1c35" textAnchor="middle">
        渋谷駅
      </text>
      <text x="298" y="266" fontSize="9.5" fill="#9b1c35" textAnchor="middle">
        徒歩約15分（南）
      </text>
      <text x="24" y="270" fontSize="9.5" fill="#6b7f90">
        ※ 模式図。距離と形は正確ではありません
      </text>
    </svg>
  );
}

/** 自作の図：スタンドのブロック（原宿口から見て右が北） */
function SeatBlocks() {
  const blocks = ["A", "B", "C", "D", "E", "F", "G", "H", "J", "K", "L"];
  const W = 26;
  const x0 = 34;
  return (
    <svg viewBox="0 0 360 236" role="img" aria-labelledby="ys-title ys-desc">
      <title id="ys-title">代々木第一体育館 スタンドのブロックの並び（模式図）</title>
      <desc id="ys-desc">北と南のスタンドに1階席と2階席があり、ブロックは A から L（I はなし）。A から F は原宿口（東）に近く、F から L は渋谷口（西）に近い。原宿口から入ると右が北、左が南。中央はアリーナで、席の配置は公演ごとに変わる。</desc>
      <text x="180" y="18" fontSize="11" fontWeight="900" fill="#0f2f57" textAnchor="middle">
        北スタンド（1階・2階）
      </text>
      {blocks.map((b, i) => (
        <g key={`n${b}`}>
          <rect x={x0 + (10 - i) * W} y="26" width={W - 3} height="26" rx="5" fill={i <= 5 ? "#1f8fc9" : "#7cc7e8"} />
          <text x={x0 + (10 - i) * W + (W - 3) / 2} y="44" fontSize="11" fontWeight="900" fill="#fff" textAnchor="middle">
            {b}
          </text>
        </g>
      ))}
      <rect x="34" y="62" width="283" height="80" rx="40" fill="#e8f5fc" stroke="#b9e1f6" />
      <text x="176" y="98" fontSize="12" fontWeight="900" fill="#136c9c" textAnchor="middle">
        アリーナ
      </text>
      <text x="176" y="116" fontSize="9.5" fill="#4d6478" textAnchor="middle">
        席の配置は公演ごとに変わる
      </text>
      {blocks.map((b, i) => (
        <g key={`s${b}`}>
          <rect x={x0 + (10 - i) * W} y="152" width={W - 3} height="26" rx="5" fill={i <= 5 ? "#ffb347" : "#ffd59a"} />
          <text x={x0 + (10 - i) * W + (W - 3) / 2} y="170" fontSize="11" fontWeight="900" fill="#5a3200" textAnchor="middle">
            {b}
          </text>
        </g>
      ))}
      <text x="180" y="196" fontSize="11" fontWeight="900" fill="#8a4b00" textAnchor="middle">
        南スタンド（1階・2階）
      </text>
      <text x="350" y="106" fontSize="10" fontWeight="900" fill="#c2410c" textAnchor="end">
        原宿口→
      </text>
      <text x="6" y="106" fontSize="10" fontWeight="800" fill="#4d6478">
        渋谷口
      </text>
      <text x="10" y="222" fontSize="9.5" fill="#6b7f90">
        ※ 模式図。I ブロックはなし。各ブロックの列はアリーナ側から1列目
      </text>
    </svg>
  );
}

const UPCOMING = [
  { date: "12/9(水)〜12/11(金)", name: "日向坂46「ひなくり2026」", href: "/blog/hinatazaka46-hinakuri-2026-goods", list: LIVE_LISTS.hinata.listUrl },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      heading={
        <>
          国立代々木競技場 第一体育館<mark>完全ガイド</mark>
        </>
      }
      heroLead="原宿駅から徒歩約5分。1964年の東京オリンピックのために建てられ、いまは国の重要文化財になった体育館です。館内にロッカーがないこの会場で、入口・座席・荷物をどうするかを図で説明します。"
      stickers={["🏛️ 重要文化財", "🚉 原宿駅 徒歩5分", "🪑 最大約1万2900席", "🧳 館内ロッカーなし"]}
      unofficialNote="この記事は、独立行政法人日本スポーツ振興センター（JSC）の国立代々木競技場の公式サイト、東京メトロの駅情報、来場者向けのアクセス解説などをもとに ToolBoxJP 編集部がまとめた非公式のガイドです。会場・主催者とは関係ありません。入場口や荷物の決まりは公演ごとに違います。出かける前に必ず各公演の公式案内を確認してください（2026年11月29日時点）。"
    >
      <p>
        渋谷区神南にある<strong>国立代々木競技場 第一体育館</strong>は、丹下健三の設計で1964年に建てられた、吊り屋根の大きな体育館。2018〜2019年に耐震改修を終え、2021年には国の重要文化財に指定されました。コンサートでは最大で約1万2900人が入ります。
      </p>
      <p>
        この会場で大事なのは、<span className={s.hl}>館内にコインロッカーがなく、駅のロッカーも昼過ぎには埋まりやすい</span>こと。荷物の置き場所は前もって決めておきましょう。
      </p>

      <Tldr
        items={[
          <>JR原宿駅・明治神宮前〈原宿〉駅から徒歩約5分。代々木公園駅は約10分、渋谷駅は約15分</>,
          <>ふだんの入口は東側の「原宿口」。スタンドは北と南に1階・2階、ブロックは A〜L（I はなし）</>,
          <>館内にロッカーはない。渋谷・新宿の大きなロッカーかホテルに預けるのが確実。駐輪場もない</>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="data" num={1}>
        まずは基本データ（最大約1万2900席）
      </H2>
      <Stats
        items={[
          { num: <>12,898<small>席</small></>, label: "合計（最大 12,934）" },
          { num: <>8,636<small>席</small></>, label: "1階・2階スタンド" },
          { num: <>4,124<small>席</small></>, label: "アリーナ（最大・公演ごとに変わる）" },
          { num: <>1964<small>年</small></>, label: "完成（2021年に重要文化財）" },
        ]}
      />
      <ul>
        <li>住所：東京都渋谷区神南2-1-1。車いす観覧席は104席（同伴者席を含む）です。</li>
        <li>アリーナの床はおよそ東西96m・南北47.7m。もとはアイスリンクやプールとしても使われていました。</li>
        <li>2026年10月から、敷地の通路（プロムナード）の改修工事で一部の通行が規制されています。当日は看板と係員の案内に従いましょう。</li>
      </ul>
      <h3>この冬の代々木第一体育館のライブとグッズリスト</h3>
      <div className={s.tableWrap} role="region" aria-label="この冬のライブ" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">日程</th>
              <th scope="col">ライブ</th>
              <th scope="col">グッズリスト</th>
            </tr>
          </thead>
          <tbody>
            {UPCOMING.map((u) => (
              <tr key={u.name}>
                <th scope="row">{u.date}</th>
                <td>
                  <Link href={u.href}>{u.name}</Link>
                </td>
                <td>{u.list ? <a href={u.list} rel="nofollow">Mochicoで開く</a> : "準備中"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <H2 id="access" num={2}>
        行き方：原宿駅・明治神宮前駅から徒歩約5分
      </H2>
      <Figure caption="編集部作成の模式図。徒歩時間は国立代々木競技場の公式サイトによります。">
        <AccessMap />
      </Figure>
      <div className={s.tableWrap} role="region" aria-label="最寄り駅" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">駅</th>
              <th scope="col">徒歩</th>
              <th scope="col">ひとこと</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">JR 原宿駅</th>
              <td>約5分</td>
              <td>いちばん分かりやすい。終演後は駅が混み、入場規制がかかることも</td>
            </tr>
            <tr>
              <th scope="row">東京メトロ 明治神宮前〈原宿〉駅</th>
              <td>約5分</td>
              <td>千代田線・副都心線。原宿駅の混雑を避けたいときに</td>
            </tr>
            <tr>
              <th scope="row">東京メトロ 代々木公園駅</th>
              <td>約10分</td>
              <td>千代田線。少し歩くぶん、帰りは比較的すいている</td>
            </tr>
            <tr>
              <th scope="row">渋谷駅</th>
              <td>約15分</td>
              <td>各線が集まる。大きなロッカーや飲食店が多い</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        原宿駅側から来ると、代々木公園の「原宿門」から敷地に入り、まっすぐ進むと第一体育館の<strong>原宿口</strong>です。原宿口の前の上り坂を上がると、南の2階席の入口があります。
      </p>
      <Card kind="info" label="エレベーターを使う人へ">
        <p>東京メトロの明治神宮前駅・代々木公園駅は、11月・12月にエレベーターの点検で止まる日が公表されています。ベビーカーや車いすの人は、行く前に東京メトロの駅ページを確認しましょう。</p>
      </Card>

      <VenueStayFrame slug={post.slug} />

      <H2 id="seat" num={3}>
        入口は「原宿口」と「渋谷口」。座席ブロックの読み方
      </H2>
      <Figure caption="編集部作成の模式図。ブロックの並びは国立代々木競技場の公式サイトの座席案内によります。">
        <SeatBlocks />
      </Figure>
      <ul>
        <li>
          <strong>原宿口（東）</strong>がふだんの入口。<strong>渋谷口（西）</strong>は第二体育館の正面の向かいにあり、公式は「出入りに使うことは少ない」としています。南側の正面入口は主に関係者用です。
        </li>
        <li>
          スタンドは北と南にあり、それぞれ1階と2階。<strong>原宿口から入ると右が北、左が南</strong>です。
        </li>
        <li>
          ブロックは <strong>A・B・C・D・E・F・G・H・J・K・L</strong>（I はありません）。1階の A〜F は原宿口に近く、F〜L は渋谷口に近い並びです。
        </li>
        <li>各ブロックの列は、アリーナ側から1列目・2列目…と数えます。</li>
        <li>アリーナ席と車いす席の配置は、公演ごとに主催者が決めます。</li>
      </ul>
      <Bubble>スタンドは楕円の形に沿って曲がっているから、真正面の席はほとんどないよ。ステージが東西どちらにあるかで、同じブロックでも見え方が大きく変わるんだ。</Bubble>

      <ArticleAd />

      <H2 id="locker" num={4}>
        館内にロッカーはない。荷物の置き場所
      </H2>
      <p>
        公式サイトには、館内のコインロッカーやクロークの案内がありません。来場者向けの解説でも「<strong>館内にロッカーはない</strong>」「原宿駅・明治神宮前駅のロッカーは昼過ぎにはほぼ埋まる」とされています。
      </p>
      <ul>
        <li>
          <strong>代々木公園駅</strong>：千代田線の改札を出てすぐのロッカー（11個）は、原宿・明治神宮前より空いていることがあると紹介されています。
        </li>
        <li>
          <strong>渋谷駅・新宿駅</strong>：大きなロッカーが多く、日帰りならいちばん確実です。
        </li>
        <li>
          <strong>ホテル</strong>：泊まるなら、チェックイン前でも荷物を預けられるか確認しておきましょう。
        </li>
      </ul>
      <Card kind="caution" label="荷物のルールは公演ごとに違う">
        <p>持ち込める荷物の大きさや、手荷物検査の有無は主催者が決めます。チケットの注意事項を必ず読んでおきましょう。</p>
      </Card>

      <H2 id="inside" num={5}>
        館内のトイレ・売店・授乳室
      </H2>
      <ul>
        <li>1階スタンドの後ろ、地下1階に北ロビー・南ロビーがあり、トイレと売店があります。</li>
        <li>軽食の「VORTEX」は南ロビー・北ロビー・東ランプにあります。公演の日は閉まっていることもあります。</li>
        <li>授乳室は北ロビー（地下1階）の東西に2室（女性専用）。多目的トイレは1階の東西にあります。</li>
        <li>周りは原宿・渋谷なので、食事は駅の近くで済ませてから向かうと楽です。</li>
      </ul>

      <H2 id="parking" num={6}>
        車と自転車（駐輪場はなし）
      </H2>
      <ul>
        <li>
          有料駐車場は<strong>164台</strong>（普通車のみ）。30分250円・現金のみ・最大料金なし。9:00〜23:30（最終入庫 22:30）。南門から入ります。
        </li>
        <li>催しによっては全部または一部が使えません。公演の日はあてにしない方が安全です。</li>
        <li>
          <strong>1階・2階の観客用の駐輪場はありません</strong>。バイク・トラック・バスも停められません。
        </li>
      </ul>
      <MochicoNudge title="代々木で買ったグッズを、公演ごとに残すなら">
        <p>「Mochico（モチコ）」は、ライブごとにグッズを写真つきで一覧にして、持っているものをタップで記録できるアプリです。「ひなくり2026」のグッズリストも公開中です。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://www.jpnsport.go.jp/yoyogi/access.html", title: "国立代々木競技場 アクセス", icon: "🚉" },
          { href: "https://www.jpnsport.go.jp/yoyogi/seat/1st/index.html", title: "第一体育館 座席案内", icon: "🪑" },
          { href: "https://www.jpnsport.go.jp/yoyogi/facility/parking.html", title: "駐車場のご案内", icon: "🅿️" },
        ]}
      />
      <VenueBasics
        venue="国立代々木競技場 第一体育館"
        checked="2026年12月4日"
        rows={[
            { label: "収容", value: "12,898席（最大12,934席）。アリーナは最大4,124席" },
            { label: "クローク", value: "公式に記載なし" },
            { label: "コインロッカー", value: "第一体育館のロッカーは公式に記載なし" },
            { label: "トイレ", value: "南北のロビー（地下1階）に売店とトイレ。多目的トイレは1階の東西2か所" },
            { label: "コンビニ", value: "館内のコンビニは公式に記載なし（軽食の売店 VORTEX など）" },
            { label: "退場", value: "規制退場の有無・所要時間は公式に記載なし（公演ごとの案内に従う）" },
            { label: "駐車場", value: "2026年12月1日付で「有料駐車場の全面貸切による一般利用の中止」のお知らせあり" },
            { label: "物販（これまでの例）", value: "日向坂46「ひなくり2026」は11:00から終演後30分ほど。会場受取もありました" },
        ]}
        binoculars={[
          { area: "アリーナ（フロア）", view: "前方は肉眼で十分。後方はモニター頼りに", mag: "肉眼〜6倍" },
          { area: "スタンド下段", view: "全体を見渡せる", mag: "6〜8倍" },
          { area: "スタンド上段・後方", view: "表情は見えにくい", mag: "8〜10倍" },
        ]}
      />

      <Sources
        items={[
          { href: "https://www.jpnsport.go.jp/yoyogi/access.html", label: "国立代々木競技場「アクセス」（最寄り駅と徒歩時間・駐輪場）" },
          { href: "https://www.jpnsport.go.jp/yoyogi/facility/1st.html", label: "国立代々木競技場「第一体育館」（席数・アリーナの広さ・ロビー・入口）" },
          { href: "https://www.jpnsport.go.jp/yoyogi/seat/1st/index.html", label: "国立代々木競技場「第一体育館 座席案内」（ブロック・列の数え方）" },
          { href: "https://www.jpnsport.go.jp/yoyogi/seat/1st/harajuku.html", label: "国立代々木競技場「原宿口からのご案内」" },
          { href: "https://www.jpnsport.go.jp/yoyogi/seat/1st/shibuya.html", label: "国立代々木競技場「渋谷口からのご案内」" },
          { href: "https://www.jpnsport.go.jp/yoyogi/facility/parking.html", label: "国立代々木競技場「駐車場」" },
          { href: "https://www.jpnsport.go.jp/yoyogi/history/index.html", label: "国立代々木競技場「歴史」（耐震改修・重要文化財）" },
          { href: "https://www.jpnsport.go.jp/yoyogi/info/2026/20261006_01.html", label: "国立代々木競技場「プロムナード改修工事に伴う通行規制について」" },
          { href: "https://www.tokyometro.jp/station/meiji-jingumae/index.html", label: "東京メトロ「明治神宮前〈原宿〉駅」" },
          { href: "https://senncom.jp/tokyo/yoyogi/", label: "Live&Access「代々木第一・第二体育館への行き方」（代々木公園駅のロッカー）" },
          { href: "https://nerutokonavi.com/venue-guide/yoyogi-daiichi-gymnasium/", label: "NERUTOKO「代々木競技場第一体育館完全ガイド」（ロッカー・原宿駅の混雑）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
