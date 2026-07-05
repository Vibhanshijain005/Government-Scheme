import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, Eye, FileStack, Plus, Users } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/admin/")({
  head: () => ({ meta: [{ title: "Admin Dashboard — SchemeSetu" }, { name: "robots", content: "noindex" }] }),
  component: AdminDashboard,
});

const visits = [
  { m: "Mon", v: 1200 }, { m: "Tue", v: 1650 }, { m: "Wed", v: 1420 },
  { m: "Thu", v: 1780 }, { m: "Fri", v: 2100 }, { m: "Sat", v: 1550 }, { m: "Sun", v: 1300 },
];
const catData = [
  { name: "Agriculture", value: 22 }, { name: "Health", value: 18 },
  { name: "Education", value: 15 }, { name: "Finance", value: 25 }, { name: "Other", value: 20 },
];
const COLORS = ["oklch(0.55 0.22 275)", "oklch(0.68 0.16 160)", "oklch(0.78 0.16 70)", "oklch(0.65 0.2 300)", "oklch(0.72 0.15 25)"];

function AdminDashboard() {
  return (
    <div>
      <PageHeader
        eyebrow="Admin console"
        title="Overview"
        description="Snapshot of platform activity, users, and scheme performance."
        actions={<Link to="/admin/schemes"><Button className="gradient-brand text-white"><Plus className="mr-1 h-4 w-4" />Add scheme</Button></Link>}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Users} label="Total users" value="12,438" hint="+124 today" tone="brand" />
        <StatCard icon={FileStack} label="Total schemes" value="215" tone="success" />
        <StatCard icon={Activity} label="Saved this week" value="3,921" tone="warning" />
        <StatCard icon={Eye} label="Visits (30d)" value="98.2K" tone="muted" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-border/60 bg-card p-6 lg:col-span-2">
          <div className="mb-4">
            <div className="text-sm font-semibold">Weekly visits</div>
            <div className="text-xs text-muted-foreground">Unique visitors per day</div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={visits}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.9 0.01 260)" vertical={false} />
              <XAxis dataKey="m" stroke="oklch(0.5 0.03 260)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="oklch(0.5 0.03 260)" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid oklch(0.9 0.01 260)" }} />
              <Bar dataKey="v" fill="oklch(0.55 0.22 275)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-2xl border border-border/60 bg-card p-6">
          <div className="mb-4">
            <div className="text-sm font-semibold">Category split</div>
            <div className="text-xs text-muted-foreground">Scheme distribution</div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={catData} dataKey="value" nameKey="name" innerRadius={45} outerRadius={80} paddingAngle={3}>
                {catData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <ul className="mt-3 space-y-1 text-xs">
            {catData.map((c, i) => (
              <li key={c.name} className="flex items-center justify-between">
                <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: COLORS[i] }} /> {c.name}</span>
                <span className="text-muted-foreground">{c.value}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-border/60 bg-card p-6">
        <div className="text-sm font-semibold mb-4">Recent activity</div>
        <ul className="space-y-3 text-sm">
          {[
            "New scheme 'Startup India' added by admin",
            "User rahul@demo.in applied to PM Kisan",
            "3 new users registered from Karnataka",
            "Analytics report generated for July",
          ].map((a, i) => (
            <li key={i} className="flex items-center justify-between border-b border-border/60 last:border-0 pb-2 last:pb-0">
              <span>{a}</span>
              <span className="text-xs text-muted-foreground">{i + 1}h ago</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}