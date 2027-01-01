// ========================================
// ブログ記事ごとのファビコン（/api/favicon?blog=<slug>）
//   1. BLOG_ICONS に記事ごとの指定があればそれ
//   2. 関連ツール（relatedToolId）があれば、そのツールと同じアイコン
//   3. カテゴリのアイコン
//   4. どれもなければ既定（ノート）
// 絵文字は使わず、ツールと同じ lucide の線画アイコンで統一する
// ========================================
import type { LucideIcon } from "lucide-react";
import {
  Music,
  Apple,
  BedDouble,
  BookOpen,
  Building2,
  Calculator,
  Candy,
  Coins,
  Crown,
  Droplet,
  FileText,
  Flower,
  Flower2,
  Ghost,
  Gift,
  GraduationCap,
  Hash,
  Heart,
  IdCard,
  Image as ImageIcon,
  ImagePlay,
  Landmark,
  ListChecks,
  Luggage,
  KeyRound,
  Gamepad2,
  Flame,
  Star,
  Gem,
  Mic,
  MapPin,
  Milk,
  MonitorPlay,
  NotebookPen,
  Orbit,
  Palette,
  PartyPopper,
  QrCode,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Snowflake,
  Sparkles,
  Sun,
  Table,
  Ticket,
  TreePine,
  Users,
  Waves,
  Wind,
  Zap,
  Briefcase,
  CopyX,
  Shuffle,
  Mail,
} from "lucide-react";
import { BLOG_POSTS } from "./blog-posts";
import { TOOL_ICONS } from "./tool-icons";

export type BlogIcon = { icon: LucideIcon; color: string };

const LIVE = "#f472b6"; // ピンク（ライブ・グッズ）
const VENUE = "#60a5fa"; // ブルー（会場ガイド）
const EVENT = "#fbbf24"; // アンバー（イベント）
const MOCHICO = "#a78bfa"; // バイオレット（Mochico・グッズ管理）
const CEREMONY = "#e2c08d";
const SNS = "#22d3ee";

/** 記事ごとの指定（ライブ・イベント・会場・グッズ管理など、内容に合わせて選ぶ） */
export const BLOG_ICONS: Record<string, BlogIcon> = {
  // ライブのグッズ記事（アーティスト・ツアー名にちなむ）
  "yonezu-ghost-tour-goods": { icon: Ghost, color: LIVE },
  "snowman-all-suite-fukuoka-goods": { icon: Snowflake, color: "#7dd3fc" },
  "mrs-green-apple-harmony2-goods": { icon: Flower2, color: "#b8447c" },
  "the-rampage-countdown-2026-2027-goods": { icon: Flame, color: "#b3202c" },
  "skzoo-winter-village-popup-seoul-goods": { icon: Snowflake, color: "#2f6b4f" },
  "bigbang-xx-cosmos-jakarta-popup-goods": { icon: Crown, color: "#a87c00" },
  "tougen-anki-tower-records-popup-vol2-goods": { icon: Droplet, color: "#a3173a" },
  "yuzuru-hanyu-white-box-tour-goods": { icon: Gift, color: "#3f6fa3" },
  "skryu-a-hall-new-world-tour-goods": { icon: Mic, color: "#1f6f8f" },
  "hybe-official-character-popup-yongsan-goods": { icon: Heart, color: "#6b4bc4" },
  "frieren-okawa-bukubu-vol2-goods": { icon: Sparkles, color: "#2f7a78" },
  "rou-sho-dual-edge-goods": { icon: Wind, color: "#2447b8" },
  "bigbang-xx-cosmos-kuala-lumpur-popup-goods": { icon: Crown, color: "#a87c00" },
  "kansai-junior-concert-2027-goods": { icon: Star, color: "#c2410c" },
  "da-ice-day-dome-phase-2027-goods": { icon: Flame, color: "#b42335" },
  "mrs-green-apple-shadows-kobe-goods": { icon: Apple, color: "#4ade80" },
  "yoasobi-superplanet-tokyo-dome-goods": { icon: Orbit, color: "#818cf8" },
  "bigbang-xx-cosmos-japan-goods": { icon: Crown, color: "#facc15" },
  "le-sserafim-pureflow-kyocera-goods": { icon: Waves, color: "#38bdf8" },
  "txt-steal-the-wind-fukuoka-goods": { icon: Wind, color: "#93c5fd" },
  "hinatazaka46-hinakuri-2026-goods": { icon: Sun, color: "#7dd3fc" },
  "uverworld-abunai-tour-2026-goods": { icon: Flame, color: "#d62828" },
  "fukuyama-kanshasai-2026-goods": { icon: Star, color: "#b88a1b" },
  "travis-japan-jewelry-basket-goods": { icon: Gem, color: "#c2477a" },
  "befirst-dome-tour-2027-goods": { icon: Zap, color: "#e3b800" },
  "equal-love-tokyo-dome-goods": { icon: Heart, color: "#e8679a" },
  "ado-utattemita-tour-2027-goods": { icon: Mic, color: "#2b4fd8" },
  "andteam-mark-on-you-goods": { icon: Heart, color: "#7a1f2b" },
  "illit-press-start-encore-goods": { icon: Gamepad2, color: "#ee6fa0" },
  "starto-countdown-2026-goods": { icon: PartyPopper, color: "#b8860b" },
  "lala-arena-tokyo-bay-guide": { icon: MapPin, color: VENUE },
  "pjsekai-colorful-live-6th-goods": { icon: Palette, color: "#33aaa0" },
  "jeonghan-joshua-dreaming-japan-goods": { icon: Gift, color: "#92a8d1" },
  "nexz-saucin-the-world-japan-goods": { icon: Ticket, color: "#1d4ed8" },
  "starglow-aurora-arena-tour-goods": { icon: Orbit, color: "#7c3aed" },
  "nogizaka-star-tanjo-six-live-goods": { icon: Flower2, color: "#7e1083" },
  "glay-exofire-arena-tour-goods": { icon: Crown, color: "#b3122e" },
  "king-gnu-kickoff-dome-goods": { icon: Users, color: "#8b5e34" },
  "voltaction-evolve-goods": { icon: Zap, color: "#e3b800" },
  "hololive-records-music-stage-2027-goods": { icon: Sparkles, color: "#38bdf8" },
  "hololive-our-new-symphony-seoul-goods": { icon: Sparkles, color: "#0ea5e9" },
  "bts-arirang-japan-goods": { icon: Crown, color: "#b3122e" },
  "rof-mao-3rd-live-tri-all-in-goods": { icon: Zap, color: "#6d3bff" },
  "bluearchive-popup-shop-2027-goods": { icon: Sparkles, color: "#2f8fe0" },
  "haikyu-zenkoku-ensei-second-lap-goods": { icon: Zap, color: "#ee7a00" },
  "rayearth-popup-yurakucho-2027-goods": { icon: Gem, color: "#a3243f" },
  "heroaca-exhibition-sendai-goods": { icon: Palette, color: "#1c8f57" },
  "fujii-kaze-prema-world-tour-2027-goods": { icon: Music, color: "#2f7f6f" },
  "sutopuri-dear-you-fanmeeting-2027-goods": { icon: Mail, color: "#c22b4f" },
  "irumakun-10th-anniversary-popup-2027-goods": { icon: Crown, color: "#3a49b0" },
  "snow-miku-2027-goods": { icon: Snowflake, color: "#8a4fc4" },
  "chiikawa-9090-popup-2027-goods": { icon: Sparkles, color: "#d6337f" },
  "genshin-yukiguni-fantasia-popup-goods": { icon: Sparkles, color: "#0a7bbf" },
  "laposta-2027-jo1-goods": { icon: Users, color: "#b8860b" },
  "laposta-2027-ini-goods": { icon: Users, color: "#b8860b" },
  "laposta-2027-dxteen-goods": { icon: Users, color: "#b8860b" },
  "laposta-2027-ko1keyz-goods": { icon: Users, color: "#b8860b" },
  "laposta-2027-mei-goods": { icon: Users, color: "#b8860b" },
  "laposta-2027-issue-goods": { icon: Users, color: "#b8860b" },
  "kawaii-lab-5th-tour-fruits-zipper-goods": { icon: Candy, color: "#d6337f" },
  "kawaii-lab-5th-tour-candy-tune-goods": { icon: Candy, color: "#d6337f" },
  "kawaii-lab-5th-tour-sweet-steady-goods": { icon: Candy, color: "#d6337f" },
  "kawaii-lab-5th-tour-cutie-street-goods": { icon: Candy, color: "#d6337f" },
  "kawaii-lab-5th-tour-more-star-goods": { icon: Candy, color: "#d6337f" },
  "niziu-fes-2026-goods": { icon: Flower2, color: "#9fb6d6" },
  "kitakyushu-messe-guide": { icon: MapPin, color: VENUE },
  "bump-of-chicken-ratio-clavis-goods": { icon: KeyRound, color: "#0f8f88" },
  "ig-arena-guide": { icon: MapPin, color: VENUE },
  "sakurazaka46-16th-backs-live-goods": { icon: Flower2, color: "#f5a3c0" },
  "kis-my-ft2-fan-is-kyocera-goods": { icon: Heart, color: "#f43f5e" },
  "naniwa-danshi-nd5-plus-countdown-goods": { icon: PartyPopper, color: "#facc15" },
  "milk-shakariki-revolution-aichi-goods": { icon: Milk, color: "#f9a8d4" },
  "hey-say-jump-juliet-fukuoka-goods": { icon: Flower2, color: "#f43f5e" },
  "number-i-no3-tour-goods": { icon: Hash, color: "#e5e7eb" },
  "enhypen-blood-saga-tokyo-dome-goods": { icon: Droplet, color: "#ef4444" },
  "kawaii-lab-live-goods": { icon: Candy, color: "#f9a8d4" },
  "vtuber-live-goods-guide": { icon: MonitorPlay, color: "#a78bfa" },
  // イベント
  "comiket-109-ticket-guide": { icon: BookOpen, color: EVENT },
  "jump-festa-2027-goods": { icon: Zap, color: "#f97316" },
  "disney-christmas-2026-goods": { icon: Gift, color: "#ef4444" },
  "disney-christmas-2026-guide": { icon: TreePine, color: "#22c55e" },
  "live-ensei-checklist": { icon: Luggage, color: LIVE },
  // 会場ガイド（ドームは建物、アリーナ・ホールはピン）
  "tokyo-dome-guide": { icon: Building2, color: VENUE },
  "kyocera-dome-osaka-guide": { icon: Building2, color: VENUE },
  "paypay-dome-fukuoka-guide": { icon: Building2, color: VENUE },
  "vantelin-dome-nagoya-guide": { icon: Building2, color: VENUE },
  "k-arena-yokohama-guide": { icon: MapPin, color: VENUE },
  "lala-arena-tokyo-bay-hotels": { icon: BedDouble, color: "#0b4d78" },
  "k-arena-yokohama-hotels": { icon: BedDouble, color: "#4a35b8" },
  "osaka-jo-hall-guide": { icon: Landmark, color: VENUE },
  "marine-messe-fukuoka-guide": { icon: MapPin, color: VENUE },
  "sekisui-heim-super-arena-guide": { icon: MapPin, color: VENUE },
  "port-messe-nagoya-guide": { icon: MapPin, color: VENUE },
  "glion-arena-kobe-guide": { icon: MapPin, color: VENUE },
  "tokyo-garden-theater-guide": { icon: MapPin, color: VENUE },
  "yoyogi-national-gymnasium-guide": { icon: MapPin, color: VENUE },
  "aichi-sky-expo-guide": { icon: MapPin, color: VENUE },
  // グッズ管理（Mochico）
  "oshi-goods-management": { icon: ShoppingBag, color: MOCHICO },
  "live-goods-shopping-list": { icon: ListChecks, color: MOCHICO },
  "share-goods-list-with-friends": { icon: Share2, color: MOCHICO },
  "random-goods-management": { icon: Shuffle, color: MOCHICO },
  "prevent-duplicate-goods": { icon: CopyX, color: MOCHICO },
  "goods-list-spreadsheet": { icon: Table, color: MOCHICO },
  "mochico-how-to-use": { icon: Smartphone, color: MOCHICO },
  // 冠婚葬祭
  "shijukunichi-keisan": { icon: Flower, color: CEREMONY },
  "mochu-hagaki-itsumade": { icon: Mail, color: CEREMONY },
  // コミュニティSNS
  "community-sns-how-to-own": { icon: Users, color: SNS },
  "claude-code-community-sns": { icon: Sparkles, color: SNS },
  "supabase-community-sns-security": { icon: ShieldCheck, color: SNS },
  "community-sns-moderation": { icon: Users, color: SNS },
};

/** カテゴリの既定 */
const CATEGORY_ICONS: Record<string, BlogIcon> = {
  "PDF活用": { icon: FileText, color: "#38bdf8" },
  "画像・写真": { icon: ImageIcon, color: "#a78bfa" },
  "画像変換": { icon: ImagePlay, color: "#a78bfa" },
  "証明写真": { icon: IdCard, color: "#a78bfa" },
  "お金・投資": { icon: Coins, color: "#34d399" },
  "計算ツール": { icon: Calculator, color: "#fbbf24" },
  "カラーツール": { icon: Palette, color: "#c084fc" },
  "QR・テキスト": { icon: QrCode, color: "#38bdf8" },
  "テキスト・Web": { icon: FileText, color: "#38bdf8" },
  "AI活用": { icon: Sparkles, color: "#22d3ee" },
  "文書・ビジネス": { icon: Briefcase, color: "#818cf8" },
  "仕事・副業": { icon: Briefcase, color: "#818cf8" },
  "学生向け": { icon: GraduationCap, color: "#4ade80" },
  "冠婚葬祭": { icon: Flower, color: CEREMONY },
  "推し活ガイド": { icon: Ticket, color: LIVE },
  "推し活・グッズ管理": { icon: ShoppingBag, color: MOCHICO },
  "コミュニティSNSづくり": { icon: Users, color: SNS },
};

const DEFAULT_ICON: BlogIcon = { icon: NotebookPen, color: "#f472b6" };

/** 記事のアイコンを決める（指定 → 関連ツール → カテゴリ → 既定） */
export function blogIconFor(slug: string): BlogIcon {
  if (BLOG_ICONS[slug]) return BLOG_ICONS[slug];
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return DEFAULT_ICON;
  if (post.relatedToolId && TOOL_ICONS[post.relatedToolId]) return TOOL_ICONS[post.relatedToolId];
  return CATEGORY_ICONS[post.category] ?? DEFAULT_ICON;
}

