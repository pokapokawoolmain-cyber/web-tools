import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { LapostaGroupArticle, lapostaKeywords } from "../_components/oshi/LapostaGroupArticle";

export const metadata = mochicoArticleMeta(getBlogPost("laposta-2027-dxteen-goods")!, lapostaKeywords("DXTEEN"));

export default function Page() {
  return <LapostaGroupArticle group="lapostadxteen" />;
}
