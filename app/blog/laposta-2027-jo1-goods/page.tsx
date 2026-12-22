import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { LapostaGroupArticle, lapostaKeywords } from "../_components/oshi/LapostaGroupArticle";

export const metadata = mochicoArticleMeta(getBlogPost("laposta-2027-jo1-goods")!, lapostaKeywords("JO1"));

export default function Page() {
  return <LapostaGroupArticle group="lapostajo1" />;
}
