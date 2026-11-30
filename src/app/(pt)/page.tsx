import { pageMetadata } from "@/components/document";
import { Portfolio } from "@/components/portfolio";

export const metadata = pageMetadata("pt");

export default function Page() {
  return <Portfolio locale="pt" />;
}
