import { hubMetadata, OverseasHub } from "../_components/overseas/Hub";

export const metadata = hubMetadata("en");

export default function Page() {
  return <OverseasHub region="en" />;
}
