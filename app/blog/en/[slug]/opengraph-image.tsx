import { MOCHICO_OG_SIZE } from "@/lib/mochico/article-og";
import { overseasOg } from "../../_components/overseas/og";
import { postParams } from "../../_components/overseas/PostPage";

export const alt = "Mochico";
export const size = MOCHICO_OG_SIZE;
export const contentType = "image/png";
export const revalidate = 604800;
export const generateStaticParams = () => postParams("en");

export default function OpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  return overseasOg("en", params);
}
