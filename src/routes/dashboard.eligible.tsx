import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { SchemeCard } from "@/components/SchemeCard";
import { SCHEMES } from "@/data/schemes";

export const Route = createFileRoute("/dashboard/eligible")({
  head: () => ({ meta: [{ title: "Eligible Schemes — SchemeSetu" }, { name: "robots", content: "noindex" }] }),
  component: Eligible,
});

function Eligible() {
  return (
    <div>
      <PageHeader eyebrow={`${SCHEMES.length} matches`} title="Your eligible schemes" description="Based on your profile — sorted by relevance." />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {SCHEMES.map((s, i) => <SchemeCard key={s.id} scheme={s} index={i} />)}
      </div>
    </div>
  );
}