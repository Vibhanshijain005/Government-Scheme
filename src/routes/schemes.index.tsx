import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Filter, Search } from "lucide-react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { PageHeader } from "@/components/PageHeader";
import { SchemeCard } from "@/components/SchemeCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CATEGORIES, SCHEMES, STATES } from "@/data/schemes";

export const Route = createFileRoute("/schemes/")({
  head: () => ({
    meta: [
      { title: "All Government Schemes — SchemeSetu" },
      { name: "description", content: "Browse and filter 200+ verified central and state government schemes." },
      { property: "og:title", content: "All Government Schemes" },
      { property: "og:description", content: "Filter schemes by state, category, income and more." },
    ],
  }),
  component: Schemes,
});

function Schemes() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string | null>(null);
  const [state, setState] = useState<string | null>(null);
  const [sort, setSort] = useState<"az" | "deadline">("az");

  const filtered = useMemo(() => {
    const list = SCHEMES.filter((s) => {
      if (q && !`${s.title} ${s.description} ${s.category}`.toLowerCase().includes(q.toLowerCase())) return false;
      if (cat && s.category !== cat) return false;
      if (state && s.state !== state) return false;
      return true;
    });
    return list.sort((a, b) =>
      sort === "az" ? a.title.localeCompare(b.title) : a.deadline.localeCompare(b.deadline)
    );
  }, [q, cat, state, sort]);

  return (
    <PublicLayout>
      <section className="mx-auto max-w-7xl px-6 py-12">
        <PageHeader
          eyebrow={`${SCHEMES.length} verified schemes`}
          title="All Government Schemes"
          description="Filter by category, state and more. Every listing links to the official portal."
        />

        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
          {/* Filters */}
          <aside className="lg:sticky lg:top-20 lg:self-start rounded-2xl border border-border/60 bg-card p-5 space-y-6">
            <div className="flex items-center gap-2 text-sm font-semibold"><Filter className="h-4 w-4" /> Filters</div>

            <div>
              <div className="text-xs font-medium text-muted-foreground mb-2">Category</div>
              <div className="flex flex-wrap gap-1.5">
                <button onClick={() => setCat(null)} className={`text-xs rounded-full px-2.5 py-1 border ${!cat ? "border-primary bg-brand-soft text-primary" : "border-border text-muted-foreground hover:text-foreground"}`}>All</button>
                {CATEGORIES.map((c) => (
                  <button key={c} onClick={() => setCat(c)} className={`text-xs rounded-full px-2.5 py-1 border ${cat === c ? "border-primary bg-brand-soft text-primary" : "border-border text-muted-foreground hover:text-foreground"}`}>{c}</button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-medium text-muted-foreground mb-2">State</div>
              <div className="flex flex-col gap-1">
                <button onClick={() => setState(null)} className={`text-left text-sm rounded-md px-2 py-1.5 ${!state ? "bg-brand-soft text-primary" : "hover:bg-muted"}`}>All states</button>
                {STATES.map((s) => (
                  <button key={s} onClick={() => setState(s)} className={`text-left text-sm rounded-md px-2 py-1.5 ${state === s ? "bg-brand-soft text-primary" : "hover:bg-muted"}`}>{s}</button>
                ))}
              </div>
            </div>

            <Button variant="outline" size="sm" onClick={() => { setCat(null); setState(null); setQ(""); }}>Reset filters</Button>
          </aside>

          {/* Results */}
          <div>
            <div className="flex flex-col sm:flex-row gap-3 mb-5">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search schemes..." className="pl-9 h-11 bg-card" />
              </div>
              <select value={sort} onChange={(e) => setSort(e.target.value as "az" | "deadline")} className="h-11 rounded-md border border-border bg-card px-3 text-sm">
                <option value="az">Sort: A–Z</option>
                <option value="deadline">Sort: Nearest deadline</option>
              </select>
            </div>
            <div className="mb-4 text-sm text-muted-foreground flex items-center gap-2">
              Showing <Badge variant="secondary">{filtered.length}</Badge> schemes
            </div>

            {filtered.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border p-16 text-center">
                <div className="text-4xl">🔎</div>
                <h3 className="mt-3 font-semibold">No schemes match your filters</h3>
                <p className="mt-1 text-sm text-muted-foreground">Try clearing filters or search term.</p>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((s, i) => <SchemeCard key={s.id} scheme={s} index={i} />)}
              </div>
            )}

            <div className="mt-8 flex items-center justify-center gap-1">
              {[1, 2, 3, "…", 8].map((p, i) => (
                <button key={i} className={`h-9 min-w-9 px-3 rounded-md text-sm ${p === 1 ? "gradient-brand text-white" : "bg-card border border-border hover:bg-muted"}`}>{p}</button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}