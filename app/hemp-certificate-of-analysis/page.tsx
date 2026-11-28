import GuidePage from "@/components/GuidePage";
import { getGuide, guideMetadata } from "@/lib/guides";

const guide = getGuide("hemp-certificate-of-analysis");

export const metadata = guideMetadata(guide);

export default function Page() {
  return <GuidePage guide={guide} />;
}
