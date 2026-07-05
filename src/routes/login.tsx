import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Log in — SchemeSetu" },
      { name: "description", content: "Log into your SchemeSetu account to view eligible schemes." },
    ],
  }),
  component: Login,
});

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-background">
      <div className="hidden md:flex relative overflow-hidden gradient-brand text-white p-12 flex-col justify-between">
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/15"><ShieldCheck className="h-5 w-5" /></span>
          SchemeSetu
        </Link>
        <div className="relative max-w-md">
          <Sparkles className="h-6 w-6 mb-4" />
          <h2 className="text-3xl font-semibold leading-tight">Discover benefits you didn't know existed.</h2>
          <p className="mt-3 text-white/85 text-sm">Log in to see personalised, verified schemes ready to apply.</p>
        </div>
        <div className="text-xs text-white/70">© SchemeSetu · Sample UI</div>
        <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
      </div>

      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <Link to="/" className="md:hidden mb-6 flex items-center gap-2 font-semibold">
            <span className="grid h-9 w-9 place-items-center rounded-xl gradient-brand text-white"><ShieldCheck className="h-5 w-5" /></span>
            SchemeSetu
          </Link>
          <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
          <p className="mt-1 text-sm text-muted-foreground">Log in to continue to your dashboard.</p>

          <form className="mt-8 space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@example.in" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1.5" />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <a href="#" className="text-xs text-primary hover:underline">Forgot?</a>
              </div>
              <Input id="password" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1.5" />
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="remember" />
              <Label htmlFor="remember" className="text-sm text-muted-foreground">Remember me for 30 days</Label>
            </div>
            <Link to="/dashboard"><Button className="w-full gradient-brand text-white h-11" type="button">Log in</Button></Link>
            <Button type="button" variant="outline" className="w-full" onClick={() => { setEmail("demo@schemesetu.in"); setPassword("demo1234"); }}>
              Use demo credentials
            </Button>
          </form>

          <p className="mt-8 text-sm text-center text-muted-foreground">
            New here? <Link to="/register" className="text-primary font-medium hover:underline">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}