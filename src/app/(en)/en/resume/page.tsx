import { pageMetadata } from "@/components/document";
import { Resume } from "@/components/resume";

export const metadata = pageMetadata("en", true);

export default function Page() {
  return <Resume locale="en" />;
}
