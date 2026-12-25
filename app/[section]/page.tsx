import { notFound } from "next/navigation";
import Home from "@/app/page";
import { SECTION_ROUTES } from "@/lib/navigation";

const VALID_SECTIONS = new Set<string>(SECTION_ROUTES);

export function generateStaticParams() {
  return SECTION_ROUTES.map((section) => ({ section }));
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;

  if (!VALID_SECTIONS.has(section)) {
    notFound();
  }

  return <Home />;
}
