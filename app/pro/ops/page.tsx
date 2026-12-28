// 制作運用コンソール（社内用）。検索エンジンへは絶対に載せない。
import { OpsConsole } from "@/components/pro/OpsConsole";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "制作運用コンソール",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <OpsConsole />;
}
