import { createFileRoute } from "@tanstack/react-router";
import { Award, HeartHandshake, ShieldCheck, Target } from "lucide-react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About SchemeSetu — Bridging citizens & government benefits" },
      { name: "description", content: "Learn how SchemeSetu is making Indian government schemes accessible, discoverable and simple for every citizen." },
      { property: "og:title", content: "About SchemeSetu" },
      { property: "og:description", content: "Our mission is to make government schemes accessible to every Indian citizen." },
    ],
  }),
  component: About,
});

const timeline = [
  { year: "2022", title: "The spark", desc: "A weekend project to help a friend find a farmer subsidy." },
  { year: "2023", title: "First 10,000 users", desc: "Word-of-mouth spread across five states." },
  { year: "2024", title: "State partnerships", desc: "Collaborations with 4 state IT departments." },
  { year: "2025", title: "50K+ citizens matched", desc: "Powering benefits discovery at national scale." },
];

const team = [
  { name: "Rahul Sharma", role: "Founder & CEO" },
  { name: "Ananya Iyer", role: "Head of Product" },
  { name: "Vikram Rao", role: "Head of Engineering" },
  { name: "Meera Kapoor", role: "Design Lead" },
];

function About() {
  return (
    <PublicLayout>
      <section className="mx-auto max-w-6xl px-6 py-16">
        <PageHeader
          eyebrow="About us"
          title="Making public benefits genuinely public"
          description="SchemeSetu is a citizen-first portal that removes every friction between people and the schemes designed for them."
        />

        <div className="grid gap-4 sm:grid-cols-2 mt-6">
          {[
            { icon: Target, title: "Our Mission", desc: "Ensure every eligible Indian discovers, understands and receives the benefits meant for them." },
            { icon: Award, title: "Our Vision", desc: "A future where accessing a government scheme is as easy as booking a cab." },
            { icon: HeartHandshake, title: "How it works", desc: "Answer a few profile questions. We match you to eligible schemes and hand you off to the official portal." },
            { icon: ShieldCheck, title: "Trust & privacy", desc: "We never sell data. All matching happens transparently against official criteria." },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border border-border/60 bg-card p-6">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-primary">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-16">
        <h2 className="text-2xl font-semibold tracking-tight">Our journey</h2>
        <div className="mt-8 relative border-l-2 border-border pl-6 space-y-8">
          {timeline.map((t) => (
            <div key={t.year} className="relative">
              <div className="absolute -left-[31px] top-1 h-4 w-4 rounded-full gradient-brand ring-4 ring-background" />
              <div className="text-xs font-medium text-primary">{t.year}</div>
              <div className="mt-1 font-semibold">{t.title}</div>
              <div className="text-sm text-muted-foreground">{t.desc}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="text-2xl font-semibold tracking-tight">The team</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => (
            <div key={m.name} className="rounded-2xl border border-border/60 bg-card p-6 text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full gradient-brand text-white text-xl font-semibold">
                {m.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div className="mt-4 font-semibold">{m.name}</div>
              <div className="text-sm text-muted-foreground">{m.role}</div>
            </div>
          ))}
        </div>
      </section>
    </PublicLayout>
  );
}