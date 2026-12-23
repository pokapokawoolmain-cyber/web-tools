import { hubMetadata, OverseasHub } from "../_components/overseas/Hub";

export const metadata = hubMetadata("kr");

export default function Page() {
  return <OverseasHub region="kr" />;
}
