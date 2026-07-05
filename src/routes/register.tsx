import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Create an account — SchemeSetu" },
      { name: "description", content: "Sign up to discover government schemes you're eligible for." },
    ],
  }),
  component: Register,
});

function Register() {
  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-background">
      <div className="hidden md:flex gradient-brand text-white p-12 flex-col justify-between relative overflow-hidden">
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/15"><ShieldCheck className="h-5 w-5" /></span>
          SchemeSetu
        </Link>
        <div className="max-w-md">
          <h2 className="text-3xl font-semibold leading-tight">Two minutes to unlock lakhs in benefits.</h2>
          <ul className="mt-6 space-y-2 text-sm text-white/85">
            <li>✓ Personalised scheme matches</li>
            <li>✓ Save & track applications</li>
            <li>✓ Verified official links</li>
            <li>✓ Always free</li>
          </ul>
        </div>
        <div className="text-xs text-white/70">© SchemeSetu · Sample UI</div>
        <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
      </div>

      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <h1 className="text-2xl font-semibold tracking-tight">Create your account</h1>
          <p className="mt-1 text-sm text-muted-foreground">Free forever. No credit card.</p>
          <form className="mt-8 space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div><Label>Full name</Label><Input placeholder="Rahul Sharma" className="mt-1.5" /></div>
            <div><Label>Email</Label><Input type="email" placeholder="you@example.in" className="mt-1.5" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label>Password</Label><Input type="password" placeholder="••••••••" className="mt-1.5" /></div>
              <div><Label>Confirm</Label><Input type="password" placeholder="••••••••" className="mt-1.5" /></div>
            </div>
            <Link to="/dashboard"><Button type="button" className="w-full gradient-brand text-white h-11">Create account</Button></Link>
          </form>
          <p className="mt-8 text-sm text-center text-muted-foreground">
            Already have an account? <Link to="/login" className="text-primary font-medium hover:underline">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}