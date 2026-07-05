import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import * as LucideIcons from "lucide-react";
import { ArrowLeft, Bookmark, CalendarClock, CheckCircle2, ExternalLink, FileText, MapPin, Share2 } from "lucide-react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { SchemeCard } from "@/components/SchemeCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getScheme, SCHEMES, type Scheme } from "@/data/schemes";

export const Route = createFileRoute("/schemes/$id")({
  loader: ({ params }) => {
    const scheme = getScheme(params.id);
    if (!scheme) throw notFound();
    return { scheme };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.scheme.title} — SchemeSetu` },
          { name: "description", content: loaderData.scheme.short },
          { property: "og:title", content: loaderData.scheme.title },
          { property: "og:description", content: loaderData.scheme.short },
        ]
      : [{ title: "Scheme not found" }, { name: "robots", content: "noindex" }],
  }),
  component: SchemeDetail,
  notFoundComponent: () => (
    <PublicLayout>
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="text-3xl font-semibold">Scheme not found</h1>
        <p className="mt-2 text-muted-foreground">The scheme you're looking for doesn't exist or was removed.</p>
        <Link to="/schemes"><Button className="mt-6 gradient-brand text-white">Browse all schemes</Button></Link>
      </div>
    </PublicLayout>
  ),
});

function SchemeDetail() {
  const { scheme } = Route.useLoaderData() as { scheme: Scheme };
  const Icon = (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[scheme.icon] ?? FileText;
  const related = SCHEMES.filter((s) => s.category === scheme.category && s.id !== scheme.id).slice(0, 3);

  return (
    <PublicLayout>
      {/* Hero banner */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-brand opacity-95" />
        <div className="relative mx-auto max-w-6xl px-6 py-14 text-white">
          <Link to="/schemes" className="inline-flex items-center gap-1 text-sm text-white/80 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Back to schemes
          </Link>
          <div className="mt-6 flex items-start gap-4">
            <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white/15 backdrop-blur">
              <Icon className="h-8 w-8" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap gap-2 mb-3">
                <Badge className="bg-white/15 text-white border-transparent">{scheme.category}</Badge>
                <Badge className="bg-white/15 text-white border-transparent gap-1"><MapPin className="h-3 w-3" />{scheme.state}</Badge>
              </div>
              <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight">{scheme.title}</h1>
              <p className="mt-2 text-white/85 max-w-2xl">{scheme.short}</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90" asChild>
              <a href={scheme.applyUrl} target="_blank" rel="noreferrer">Apply on official portal <ExternalLink className="ml-1 h-4 w-4" /></a>
            </Button>
            <Button size="lg" variant="outline" className="border-white/40 text-white bg-transparent hover:bg-white/10">
              <Bookmark className="mr-1 h-4 w-4" /> Save
            </Button>
            <Button size="lg" variant="outline" className="border-white/40 text-white bg-transparent hover:bg-white/10">
              <Share2 className="mr-1 h-4 w-4" /> Share
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12 grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-8">
          <div>
            <h2 className="text-lg font-semibold">Overview</h2>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{scheme.description}</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold">Benefits</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {scheme.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2 rounded-xl bg-card border border-border/60 p-3 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-[oklch(0.62_0.18_160)] mt-0.5 shrink-0" /> {b}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold">Eligibility</h2>
            <ul className="mt-3 space-y-2">
              {scheme.eligibility.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-primary mt-0.5" /> {b}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold">Documents required</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {scheme.documents.map((d) => <Badge key={d} variant="outline" className="gap-1"><FileText className="h-3 w-3" />{d}</Badge>)}
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold">Application process</h2>
            <ol className="mt-3 space-y-3">
              {[
                "Verify your eligibility on SchemeSetu",
                "Gather required documents",
                "Visit the official portal via the button above",
                "Fill and submit the application",
                "Track application via SMS / portal",
              ].map((step, i) => (
                <li key={step} className="flex gap-3 text-sm">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full gradient-brand text-white text-xs font-semibold">{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="text-lg font-semibold">FAQs</h2>
            <div className="mt-3 space-y-2">
              {[
                { q: "Is there any fee to apply?", a: "No, applications on official portals are free." },
                { q: "How long does approval take?", a: "Typically 2–6 weeks depending on the scheme and state." },
              ].map((f) => (
                <details key={f.q} className="rounded-xl border border-border/60 bg-card p-4">
                  <summary className="font-medium cursor-pointer">{f.q}</summary>
                  <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
          <div className="rounded-2xl border border-border/60 bg-card p-5">
            <div className="text-xs font-medium text-muted-foreground">Important dates</div>
            <div className="mt-2 flex items-center gap-2 text-sm">
              <CalendarClock className="h-4 w-4 text-primary" /> Deadline: {new Date(scheme.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
            </div>
          </div>
          <div className="rounded-2xl border border-border/60 bg-card p-5">
            <div className="text-xs font-medium text-muted-foreground">Quick facts</div>
            <dl className="mt-2 text-sm space-y-1.5">
              <div className="flex justify-between"><dt className="text-muted-foreground">Category</dt><dd>{scheme.category}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">State</dt><dd>{scheme.state}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Income limit</dt><dd>₹{scheme.incomeLimit.toLocaleString("en-IN")}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Age</dt><dd>{scheme.ageRange[0]}–{scheme.ageRange[1]} yrs</dd></div>
            </dl>
          </div>
        </aside>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 pb-16">
          <h2 className="text-xl font-semibold tracking-tight mb-5">Related schemes</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((s, i) => <SchemeCard key={s.id} scheme={s} index={i} />)}
          </div>
        </section>
      )}
    </PublicLayout>
  );
}