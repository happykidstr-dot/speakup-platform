// Server component — Next.js 16 async params + static export params
import ModulePageClient from "./ModulePageClient";

export function generateStaticParams() {
  return ["01", "02", "03", "04", "05", "06"].map((id) => ({ id }));
}

export default async function ModulePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ModulePageClient id={id} />;
}
