import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  ChevronDown,
  ExternalLink,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Zap,
} from "lucide-react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { SchemeCard } from "@/components/SchemeCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SCHEMES } from "@/data/schemes";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: Index,
});

const features = [
  { icon: Zap, title: "Smart Eligibility Checker", desc: "Answer a few questions and get personalised matches instantly." },
  { icon: Search, title: "Blazing Fast Search", desc: "Filter across 200+ schemes by state, category, and income." },
  { icon: BadgeCheck, title: "Verified Schemes", desc: "Every scheme is sourced from official government portals." },
  { icon: ExternalLink, title: "Official Apply Links", desc: "One-click access to the real application page — no middlemen." },
];

const stats = [
  { value: "200+", label: "Central & state schemes" },
  { value: "50K+", label: "Citizens matched" },
  { value: "28", label: "States & UTs covered" },
  { value: "100%", label: "Free forever" },
];

const faqs = [
  { q: "Is SchemeSetu really free?", a: "Yes. Every feature — matching, saving, applying — is free and always will be." },
  { q: "How accurate are the eligibility results?", a: "We use the official criteria published on each scheme's portal. Always confirm on the official page before applying." },
  { q: "Do you store my personal data?", a: "This is a demo UI. In production, data is encrypted end-to-end and never sold." },
  { q: "Can I apply for schemes here?", a: "SchemeSetu redirects you to the official government portal for every application." },
];

const testimonials = [
  { name: "Priya S.", role: "Farmer, Nashik", quote: "Found four schemes I never knew about — PM Kisan came through in weeks." },
  { name: "Arjun M.", role: "Student, Bengaluru", quote: "The scholarship matcher saved me a semester's fees. Beautiful, fast UI too." },
  { name: "Sunita D.", role: "Home-maker, Lucknow", quote: "Applied for Ujjwala in one sitting. Everything is in plain language." },
];

function Index() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[600px] w-[900px] rounded-full bg-brand-soft blur-3xl opacity-60" />
          <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[oklch(0.94_0.08_75)] blur-3xl opacity-40" />
        </div>

        <div className="mx-auto max-w-7xl px-6 pt-16 pb-20 sm:pt-24 sm:pb-28">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex justify-center">
            <Badge variant="secondary" className="rounded-full gap-1.5 bg-card border border-border/60 py-1.5 px-3">
              <Sparkles className="h-3.5 w-3.5 text-primary" /> New: e-Shram & Ayushman card matching
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-6 text-center text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.05] max-w-4xl mx-auto"
          >
            Find Government Schemes<br />
            <span className="text-gradient-brand">You Are Eligible For</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-5 text-center text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            SchemeSetu matches you with every central and state scheme you qualify for — in under two minutes. Verified, personalised, always free.
          </motion.p>

          {/* Search bar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-8 mx-auto max-w-2xl"
          >
            <div className="glass rounded-2xl p-2 flex items-center gap-2 shadow-xl shadow-primary/10">
              <div className="flex items-center gap-2 px-3 text-muted-foreground">
                <Search className="h-4 w-4" />
              </div>
              <input
                className="flex-1 bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground"
                placeholder="Search 'farmer', 'student', 'housing'..."
              />
              <Link to="/schemes">
                <Button className="gradient-brand text-white rounded-xl h-11 px-5">
                  Search <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="mt-3 flex flex-wrap justify-center gap-2 text-xs text-muted-foreground">
              <span>Popular:</span>
              {["PM Kisan", "Ayushman Bharat", "Mudra Loan", "Scholarship"].map((t) => (
                <Link key={t} to="/schemes" className="rounded-full border border-border/60 bg-card px-2.5 py-0.5 hover:border-primary/40 hover:text-foreground">
                  {t}
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Link to="/dashboard/eligibility">
              <Button size="lg" className="gradient-brand text-white shadow-lg shadow-primary/25">
                Check My Eligibility <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/schemes">
              <Button size="lg" variant="outline">Explore Schemes</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-3xl border border-border/60 bg-card p-6 shadow-sm">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-semibold text-gradient-brand">{s.value}</div>
              <div className="mt-1 text-xs sm:text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <div className="text-sm font-medium text-primary">Why SchemeSetu</div>
          <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">Everything you need. Nothing you don't.</h2>
          <p className="mt-3 text-muted-foreground">A focused toolkit built to remove the confusion between citizens and public benefits.</p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-border/60 bg-card p-6 hover:shadow-lg hover:-translate-y-1 transition-all"
            >
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-primary">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Latest schemes */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="flex items-end justify-between mb-6 gap-4">
          <div>
            <div className="text-sm font-medium text-primary">Latest schemes</div>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">Trending this month</h2>
          </div>
          <Link to="/schemes"><Button variant="outline">View all <ArrowRight className="ml-1 h-4 w-4" /></Button></Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SCHEMES.slice(0, 6).map((s, i) => <SchemeCard key={s.id} scheme={s} index={i} />)}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="max-w-2xl">
          <div className="text-sm font-medium text-primary">Loved by citizens</div>
          <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">Real people. Real benefits.</h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-border/60 bg-card p-6"
            >
              <div className="flex gap-0.5 text-[oklch(0.78_0.15_75)]">
                {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="mt-4 text-sm leading-relaxed">"{t.quote}"</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-brand-soft text-primary font-semibold text-sm">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground flex items-center gap-1"><MapPin className="h-3 w-3" />{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-6 pb-20">
        <div className="text-center">
          <div className="text-sm font-medium text-primary">FAQ</div>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">Questions, answered</h2>
        </div>
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <div key={f.q} className="rounded-2xl border border-border/60 bg-card overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="text-sm font-medium">{f.q}</span>
                <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
              </button>
              {openFaq === i && (
                <div className="px-5 pb-5 text-sm text-muted-foreground">{f.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="relative overflow-hidden rounded-3xl gradient-brand p-10 sm:p-14 text-white shadow-xl">
          <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="relative max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs">
              <ShieldCheck className="h-3.5 w-3.5" /> Trusted by 50,000+ citizens
            </div>
            <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">Your benefits are waiting.</h2>
            <p className="mt-3 text-white/85">Two minutes now can unlock lakhs in benefits. Start with a free eligibility check.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/dashboard/eligibility">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                  Start free check <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/register">
                <Button size="lg" variant="outline" className="border-white/40 text-white bg-transparent hover:bg-white/10">
                  Create free account
                </Button>
              </Link>
            </div>
          </div>
          <div className="absolute right-8 bottom-8 hidden sm:flex items-center gap-2 text-white/80 text-xs">
            <Users className="h-4 w-4" /> 12 people started a check in the last hour
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
