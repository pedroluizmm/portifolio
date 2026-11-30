import { notFound } from "next/navigation";
import { pageMetadata } from "@/components/document";
import { Portfolio } from "@/components/portfolio";
import { alternatePalettes } from "@/content/palettes";

export const dynamicParams = false;
export const metadata = {
  ...pageMetadata("en"),
  robots: { index: false, follow: true },
};

export function generateStaticParams() {
  return alternatePalettes.map(({ id }) => ({ palette: id }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ palette: string }>;
}) {
  const { palette: slug } = await params;
  const palette = alternatePalettes.find(({ id }) => id === slug);
  if (!palette) notFound();
  return <Portfolio locale="en" palette={palette.id} />;
}
