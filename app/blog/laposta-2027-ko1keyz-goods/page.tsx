import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { LapostaGroupArticle, lapostaKeywords } from "../_components/oshi/LapostaGroupArticle";

export const metadata = mochicoArticleMeta(getBlogPost("laposta-2027-ko1keyz-goods")!, lapostaKeywords("KO1KEYZ"));

export default function Page() {
  return <LapostaGroupArticle group="lapostako1keyz" />;
}
