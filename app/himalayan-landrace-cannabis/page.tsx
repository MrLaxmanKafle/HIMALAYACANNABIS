import GuidePage from "@/components/GuidePage";
import { getGuide, guideMetadata } from "@/lib/guides";

const guide = getGuide("himalayan-landrace-cannabis");

export const metadata = guideMetadata(guide);

export default function Page() {
  return <GuidePage guide={guide} />;
}
