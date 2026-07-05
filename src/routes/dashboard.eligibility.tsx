import { createFileRoute } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { SchemeCard } from "@/components/SchemeCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SCHEMES } from "@/data/schemes";

export const Route = createFileRoute("/dashboard/eligibility")({
  head: () => ({ meta: [{ title: "Check Eligibility — SchemeSetu" }, { name: "robots", content: "noindex" }] }),
  component: Eligibility,
});

function Eligibility() {
  const [step, setStep] = useState<"form" | "loading" | "results">("form");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("loading");
    setTimeout(() => setStep("results"), 1200);
  };

  return (
    <div>
      <PageHeader eyebrow="Smart Matcher" title="Check your eligibility" description="Answer a few questions — we'll match you to eligible schemes instantly." />

      {step === "form" && (
        <form onSubmit={submit} className="rounded-2xl border border-border/60 bg-card p-6 sm:p-8 max-w-3xl">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Age"><Input type="number" defaultValue="32" /></Field>
            <Field label="Gender">
              <select className="h-10 w-full rounded-md border border-input bg-transparent px-3 text-sm"><option>Male</option><option>Female</option><option>Other</option></select>
            </Field>
            <Field label="State"><Input defaultValue="Maharashtra" /></Field>
            <Field label="District"><Input defaultValue="Pune" /></Field>
            <Field label="Occupation"><Input defaultValue="Farmer" /></Field>
            <Field label="Annual income (₹)"><Input type="number" defaultValue="180000" /></Field>
            <Field label="Category">
              <select className="h-10 w-full rounded-md border border-input bg-transparent px-3 text-sm"><option>General</option><option>OBC</option><option>SC</option><option>ST</option></select>
            </Field>
            <Field label="Education">
              <select className="h-10 w-full rounded-md border border-input bg-transparent px-3 text-sm"><option>Below 10th</option><option>10th Pass</option><option>12th Pass</option><option>Graduate</option></select>
            </Field>
            <Field label="Disability"><select className="h-10 w-full rounded-md border border-input bg-transparent px-3 text-sm"><option>No</option><option>Yes</option></select></Field>
            <Field label="Marital status"><select className="h-10 w-full rounded-md border border-input bg-transparent px-3 text-sm"><option>Single</option><option>Married</option></select></Field>
          </div>
          <div className="mt-6 flex justify-end">
            <Button type="submit" size="lg" className="gradient-brand text-white">
              <Sparkles className="mr-2 h-4 w-4" /> Check eligibility
            </Button>
          </div>
        </form>
      )}

      {step === "loading" && (
        <div className="rounded-2xl border border-border/60 bg-card p-12 text-center">
          <div className="mx-auto h-12 w-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
          <div className="mt-4 font-semibold">Matching schemes for you…</div>
          <div className="text-sm text-muted-foreground">Checking eligibility against 200+ schemes</div>
        </div>
      )}

      {step === "results" && (
        <div>
          <div className="rounded-2xl border border-[oklch(0.75_0.15_160)]/40 bg-[oklch(0.96_0.06_160)]/40 p-5 mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="font-semibold">✨ You are eligible for {SCHEMES.length} schemes!</div>
              <div className="text-sm text-muted-foreground">Total potential benefits: ₹1.4L+ per year</div>
            </div>
            <Button variant="outline" onClick={() => setStep("form")}>Retry</Button>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {SCHEMES.slice(0, 9).map((s, i) => <SchemeCard key={s.id} scheme={s} index={i} />)}
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <Label className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}