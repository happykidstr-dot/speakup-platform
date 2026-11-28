import DynamicCmsPageClient from "./DynamicCmsPageClient";

export default async function DynamicCmsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <DynamicCmsPageClient slug={slug} />;
}
