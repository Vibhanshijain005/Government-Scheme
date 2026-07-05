import { createFileRoute, Link } from "@tanstack/react-router";
import { LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { SchemeCard } from "@/components/SchemeCard";
import { Button } from "@/components/ui/button";
import { SCHEMES } from "@/data/schemes";

export const Route = createFileRoute("/dashboard/saved")({
  head: () => ({ meta: [{ title: "Saved Schemes — SchemeSetu" }, { name: "robots", content: "noindex" }] }),
  component: Saved,
});

function Saved() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const saved = SCHEMES.slice(0, 4);

  return (
    <div>
      <PageHeader
        eyebrow={`${saved.length} saved`}
        title="Saved schemes"
        description="Your bookmarked schemes for later review."
        actions={
          <div className="flex items-center rounded-lg border border-border/60 bg-card p-1">
            <button onClick={() => setView("grid")} className={`grid h-8 w-8 place-items-center rounded ${view === "grid" ? "bg-brand-soft text-primary" : "text-muted-foreground"}`}><LayoutGrid className="h-4 w-4" /></button>
            <button onClick={() => setView("list")} className={`grid h-8 w-8 place-items-center rounded ${view === "list" ? "bg-brand-soft text-primary" : "text-muted-foreground"}`}><List className="h-4 w-4" /></button>
          </div>
        }
      />

      {saved.length === 0 ? (
        <div className="rounded-2xl border border-dashed p-16 text-center">
          <div className="text-5xl">📌</div>
          <h3 className="mt-3 font-semibold">No saved schemes yet</h3>
          <p className="mt-1 text-sm text-muted-foreground">Save schemes you want to apply for later.</p>
          <Link to="/schemes"><Button className="mt-4 gradient-brand text-white">Browse schemes</Button></Link>
        </div>
      ) : view === "grid" ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {saved.map((s, i) => <SchemeCard key={s.id} scheme={s} index={i} />)}
        </div>
      ) : (
        <div className="rounded-2xl border border-border/60 bg-card divide-y divide-border/60">
          {saved.map((s) => (
            <div key={s.id} className="p-4 flex items-center gap-4">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-brand-soft text-primary font-semibold">{s.title.charAt(0)}</div>
              <div className="flex-1 min-w-0">
                <div className="font-medium truncate">{s.title}</div>
                <div className="text-xs text-muted-foreground truncate">{s.short}</div>
              </div>
              <Link to="/schemes/$id" params={{ id: s.id }}><Button size="sm" variant="outline">View</Button></Link>
              <Button size="sm" variant="ghost">Remove</Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}