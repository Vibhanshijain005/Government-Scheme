import { Link } from "@tanstack/react-router";
import { Github, Linkedin, ShieldCheck, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-card/40 mt-16">
      <div className="mx-auto max-w-7xl px-6 py-12 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl gradient-brand text-white">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <span className="font-semibold">SchemeSetu</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">
            Discover every government scheme you qualify for — in minutes, not months.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">Explore</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/schemes" className="hover:text-foreground">All Schemes</Link></li>
            <li><Link to="/dashboard/eligibility" className="hover:text-foreground">Check Eligibility</Link></li>
            <li><Link to="/dashboard" className="hover:text-foreground">Dashboard</Link></li>
            <li><Link to="/about" className="hover:text-foreground">About</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">Support</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#" className="hover:text-foreground">FAQ</a></li>
            <li><a href="#" className="hover:text-foreground">Contact</a></li>
            <li><a href="#" className="hover:text-foreground">Privacy</a></li>
            <li><a href="#" className="hover:text-foreground">Terms</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">Follow</h4>
          <div className="flex gap-3 text-muted-foreground">
            <a href="#" className="hover:text-foreground"><Twitter className="h-5 w-5" /></a>
            <a href="#" className="hover:text-foreground"><Github className="h-5 w-5" /></a>
            <a href="#" className="hover:text-foreground"><Linkedin className="h-5 w-5" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-border/60 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} SchemeSetu · Sample UI · Not affiliated with the Government of India
      </div>
    </footer>
  );
}