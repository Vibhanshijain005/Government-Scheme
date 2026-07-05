import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import {
  BookmarkCheck,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Search,
  Settings,
  Sparkles,
  User,
  ShieldCheck,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/dashboard/profile", label: "Profile", icon: User },
  { to: "/dashboard/eligibility", label: "Check Eligibility", icon: ListChecks },
  { to: "/dashboard/eligible", label: "Eligible Schemes", icon: Sparkles },
  { to: "/dashboard/saved", label: "Saved Schemes", icon: BookmarkCheck },
  { to: "/schemes", label: "All Schemes", icon: Search },
];

export function DashboardLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  const isActive = (to: string, exact?: boolean) =>
    exact ? pathname === to : pathname.startsWith(to);

  return (
    <div className="min-h-screen bg-background flex w-full">
      <aside className="hidden lg:flex sticky top-0 h-screen w-64 shrink-0 flex-col border-r border-border/60 bg-sidebar">
        <div className="flex h-16 items-center gap-2 px-5 border-b border-border/60">
          <span className="grid h-9 w-9 place-items-center rounded-xl gradient-brand text-white">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <Link to="/" className="font-semibold">SchemeSetu</Link>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.to, item.exact);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                  active
                    ? "gradient-brand text-white shadow-md shadow-primary/25"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t border-border/60 space-y-1">
          <Link
            to="/dashboard/profile"
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted-foreground hover:bg-muted"
          >
            <Settings className="h-4 w-4" /> Settings
          </Link>
          <Link to="/login" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted-foreground hover:bg-muted">
            <LogOut className="h-4 w-4" /> Logout
          </Link>
          <div className="mt-3 flex items-center gap-3 rounded-xl bg-muted/60 p-3">
            <Avatar className="h-9 w-9">
              <AvatarFallback className="bg-brand-soft text-primary text-xs font-semibold">RS</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <div className="text-sm font-medium truncate">Rahul Sharma</div>
              <div className="text-xs text-muted-foreground truncate">rahul@demo.in</div>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex flex-1 min-w-0 flex-col">
        <header className="sticky top-0 z-30 h-16 border-b border-border/60 bg-background/80 backdrop-blur flex items-center gap-3 px-4 lg:px-8">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(true)} aria-label="Menu">
            <Menu className="h-5 w-5" />
          </Button>
          <div className="flex-1 min-w-0">
            <div className="hidden md:flex items-center gap-2 max-w-md rounded-xl border border-border/60 bg-card px-3 py-2 text-sm text-muted-foreground">
              <Search className="h-4 w-4" />
              <input
                className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
                placeholder="Search schemes, benefits, states..."
              />
              <kbd className="hidden md:inline text-[10px] rounded bg-muted px-1.5 py-0.5">⌘K</kbd>
            </div>
          </div>
          <Link to="/">
            <Button variant="ghost" size="sm">Back to site</Button>
          </Link>
        </header>

        <main className="flex-1 p-4 lg:p-8">
          <Outlet />
        </main>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-foreground/40" onClick={() => setOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-72 bg-sidebar border-r border-border/60 p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-xl gradient-brand text-white">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <span className="font-semibold">SchemeSetu</span>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setOpen(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.to, item.exact);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm ${
                      active ? "gradient-brand text-white" : "text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    <Icon className="h-4 w-4" /> {item.label}
                  </Link>
                );
              })}
            </nav>
          </aside>
        </div>
      )}
    </div>
  );
}