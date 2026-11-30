import { pageMetadata } from "@/components/document";
import { Resume } from "@/components/resume";

export const metadata = pageMetadata("pt", true);

export default function Page() {
  return <Resume locale="pt" />;
}
