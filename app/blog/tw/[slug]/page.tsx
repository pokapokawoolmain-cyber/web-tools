// 記事のデータは lib/overseas/content/tw.ts。為替の目安だけ12時間ごとに作り直す。登録していない URL は 404
import { OverseasPostPage, postMetadata, postParams } from "../../_components/overseas/PostPage";

export const revalidate = 43200;
export const dynamicParams = false;
export const generateStaticParams = () => postParams("tw");

type Props = { params: Promise<{ slug: string }> };

export const generateMetadata = ({ params }: Props) => postMetadata("tw", params);

export default function Page({ params }: Props) {
  return <OverseasPostPage region="tw" params={params} />;
}
