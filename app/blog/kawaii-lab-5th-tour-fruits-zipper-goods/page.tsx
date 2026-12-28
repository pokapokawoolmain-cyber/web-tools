import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { KawaiiLabTourArticle, kawaiiTourKeywords } from "../_components/oshi/KawaiiLabTourArticle";

export const metadata = mochicoArticleMeta(getBlogPost("kawaii-lab-5th-tour-fruits-zipper-goods")!, kawaiiTourKeywords("FRUITS ZIPPER"));

export default function Page() {
  return <KawaiiLabTourArticle group="fruitszipper" />;
}
