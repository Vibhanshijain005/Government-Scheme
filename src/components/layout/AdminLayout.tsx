import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { BarChart3, LayoutDashboard, LogOut, Plus, Settings, ShieldCheck, Users, FileStack } from "lucide-react";

const nav = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/admin/schemes", label: "Manage Schemes", icon: FileStack },
  { to: "/admin/add", label: "Add Scheme", icon: Plus },
  { to: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/admin/users", label: "Users", icon: Users },
];

export function AdminLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isActive = (to: string, exact?: boolean) => (exact ? pathname === to : pathname.startsWith(to));

  return (
    <div className="min-h-screen flex w-full bg-background">
      <aside className="hidden lg:flex sticky top-0 h-screen w-64 shrink-0 flex-col border-r border-border/60 bg-[oklch(0.16_0.02_265)] text-white">
        <div className="flex h-16 items-center gap-2 px-5 border-b border-white/10">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div className="font-semibold">Admin<span className="text-[oklch(0.78_0.15_75)]">·</span>Setu</div>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.to, item.exact);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  active ? "bg-white/10 text-white" : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className="h-4 w-4" /> {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t border-white/10 space-y-1">
          <a href="#" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/60 hover:bg-white/5">
            <Settings className="h-4 w-4" /> Settings
          </a>
          <Link to="/" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/60 hover:bg-white/5">
            <LogOut className="h-4 w-4" /> Logout
          </Link>
        </div>
      </aside>
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 border-b border-border/60 bg-background/80 backdrop-blur flex items-center justify-between px-4 lg:px-8">
          <div className="text-sm text-muted-foreground">Admin Console</div>
          <Link to="/" className="text-sm font-medium text-primary">← Back to site</Link>
        </header>
        <main className="flex-1 p-4 lg:p-8"><Outlet /></main>
      </div>
    </div>
  );
}