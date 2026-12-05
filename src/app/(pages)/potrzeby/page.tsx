import { NeedsBoard } from "@/features/needs/board";
import { needPrefill } from "@/features/needs/needs";

export default async function NeedsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const prefill = needPrefill(await searchParams);
  return <NeedsBoard key={JSON.stringify(prefill)} prefill={prefill} />;
}
