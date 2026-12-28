import { MOCHICO_OG_SIZE } from "@/lib/mochico/article-og";
import { overseasHubOg } from "../_components/overseas/og";

export const alt = "Mochico";
export const size = MOCHICO_OG_SIZE;
export const contentType = "image/png";
export const revalidate = 604800;

export default function OpengraphImage() {
  return overseasHubOg("kr");
}
