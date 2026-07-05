import { createFileRoute, Link } from "@tanstack/react-router";
import { Bell, BookmarkCheck, CheckCircle2, ListChecks, Send, Sparkles, TrendingUp, User } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { StatCard } from "@/components/StatCard";
import { SchemeCard } from "@/components/SchemeCard";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { SCHEMES } from "@/data/schemes";

export const Route = createFileRoute("/dashboard/")({
  head: () => ({ meta: [{ title: "Dashboard — SchemeSetu" }, { name: "robots", content: "noindex" }] }),
  component: Dashboard,
});

const chartData = [
  { m: "Jan", v: 3 }, { m: "Feb", v: 5 }, { m: "Mar", v: 4 },
  { m: "Apr", v: 8 }, { m: "May", v: 7 }, { m: "Jun", v: 10 },
  { m: "Jul", v: 12 }, { m: "Aug", v: 14 },
];

const activity = [
  { icon: CheckCircle2, text: "PM Kisan application submitted", time: "2h ago", tone: "text-[oklch(0.62_0.18_160)]" },
  { icon: BookmarkCheck, text: "Saved Ayushman Bharat", time: "Yesterday", tone: "text-primary" },
  { icon: User, text: "Profile updated — occupation", time: "2 days ago", tone: "text-[oklch(0.65_0.15_60)]" },
  { icon: Sparkles, text: "3 new schemes matched", time: "3 days ago", tone: "text-primary" },
];

function Dashboard() {
  const greeting = (() => {
    const h = new Date().getHours();
    return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
  })();

  return (
    <div className="space-y-6">
      {/* Greeting */}
      <div className="rounded-3xl gradient-brand p-6 sm:p-8 text-white relative overflow-hidden">
        <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-white/80 text-sm">{greeting},</div>
            <h1 className="mt-1 text-2xl sm:text-3xl font-semibold">Rahul Sharma 👋</h1>
            <p className="mt-1 text-white/85 text-sm">You have 3 new eligible schemes today.</p>
          </div>
          <Link to="/dashboard/eligibility">
            <Button className="bg-white text-primary hover:bg-white/90">Run eligibility check</Button>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Sparkles} label="Eligible schemes" value={12} tone="brand" hint="+3 this week" />
        <StatCard icon={BookmarkCheck} label="Saved" value={5} tone="success" />
        <StatCard icon={Send} label="Applied" value={2} tone="warning" />
        <StatCard icon={Bell} label="Notifications" value={7} tone="muted" hint="2 unread" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile completion */}
        <div className="rounded-2xl border border-border/60 bg-card p-6">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold">Profile completion</div>
            <span className="text-primary text-sm font-semibold">80%</span>
          </div>
          <Progress value={80} className="mt-3" />
          <p className="mt-3 text-xs text-muted-foreground">Add your income & education to unlock 5 more schemes.</p>
          <Link to="/dashboard/profile"><Button variant="outline" size="sm" className="mt-4 w-full">Complete profile</Button></Link>
        </div>

        {/* Chart */}
        <div className="rounded-2xl border border-border/60 bg-card p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-sm font-semibold">Matches over time</div>
              <div className="text-xs text-muted-foreground">Eligible schemes matched monthly</div>
            </div>
            <div className="text-sm flex items-center gap-1 text-[oklch(0.55_0.16_160)]"><TrendingUp className="h-4 w-4" /> +18%</div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="brand" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.55 0.22 275)" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="oklch(0.55 0.22 275)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.9 0.01 260)" vertical={false} />
              <XAxis dataKey="m" stroke="oklch(0.5 0.03 260)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="oklch(0.5 0.03 260)" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid oklch(0.9 0.01 260)" }} />
              <Area type="monotone" dataKey="v" stroke="oklch(0.55 0.22 275)" strokeWidth={2.5} fill="url(#brand)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Quick actions */}
        <div className="rounded-2xl border border-border/60 bg-card p-6">
          <div className="text-sm font-semibold mb-4">Quick actions</div>
          <div className="space-y-2">
            {[
              { icon: ListChecks, label: "Check eligibility", to: "/dashboard/eligibility" },
              { icon: BookmarkCheck, label: "Saved schemes", to: "/dashboard/saved" },
              { icon: User, label: "Update profile", to: "/dashboard/profile" },
            ].map((a) => (
              <Link key={a.label} to={a.to} className="flex items-center justify-between rounded-xl border border-border/60 p-3 hover:bg-muted transition-colors group">
                <div className="flex items-center gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-lg bg-brand-soft text-primary"><a.icon className="h-4 w-4" /></div>
                  <span className="text-sm font-medium">{a.label}</span>
                </div>
                <span className="text-primary opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Activity */}
        <div className="rounded-2xl border border-border/60 bg-card p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm font-semibold">Recent activity</div>
            <button className="text-xs text-primary">See all</button>
          </div>
          <ul className="space-y-3">
            {activity.map((a, i) => (
              <li key={i} className="flex items-center gap-3">
                <div className={`grid h-9 w-9 place-items-center rounded-full bg-muted ${a.tone}`}><a.icon className="h-4 w-4" /></div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm truncate">{a.text}</div>
                  <div className="text-xs text-muted-foreground">{a.time}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Recent eligible */}
      <div>
        <div className="flex items-end justify-between mb-4">
          <div>
            <div className="text-sm font-semibold">Recent eligible schemes</div>
            <div className="text-xs text-muted-foreground">Personalised for your profile</div>
          </div>
          <Link to="/dashboard/eligible" className="text-sm text-primary font-medium">View all</Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {SCHEMES.slice(0, 3).map((s, i) => <SchemeCard key={s.id} scheme={s} index={i} />)}
        </div>
      </div>
    </div>
  );
}