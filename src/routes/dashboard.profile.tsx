import { createFileRoute } from "@tanstack/react-router";
import { Camera } from "lucide-react";
import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";

export const Route = createFileRoute("/dashboard/profile")({
  head: () => ({ meta: [{ title: "Profile — SchemeSetu" }, { name: "robots", content: "noindex" }] }),
  component: Profile,
});

function Profile() {
  const [form, setForm] = useState({
    name: "Rahul Sharma", age: "32", gender: "Male", state: "Maharashtra", district: "Pune",
    occupation: "Farmer", income: "180000", category: "OBC", education: "Graduate",
    disability: "No", marital: "Married",
  });
  const update = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm({ ...form, [k]: e.target.value });

  return (
    <div>
      <PageHeader eyebrow="Your profile" title="Personal details" description="Keep your profile up to date to get the most accurate scheme matches." />

      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <div className="rounded-2xl border border-border/60 bg-card p-6 text-center h-fit">
          <div className="relative mx-auto w-24 h-24">
            <div className="grid h-24 w-24 place-items-center rounded-full gradient-brand text-white text-3xl font-semibold">RS</div>
            <button className="absolute bottom-0 right-0 grid h-8 w-8 place-items-center rounded-full bg-card border border-border shadow"><Camera className="h-4 w-4" /></button>
          </div>
          <div className="mt-4 font-semibold">{form.name}</div>
          <div className="text-sm text-muted-foreground">{form.occupation} · {form.state}</div>
          <div className="mt-6 text-left">
            <div className="flex items-center justify-between text-sm"><span>Profile completion</span><span className="text-primary font-semibold">80%</span></div>
            <Progress value={80} className="mt-2" />
          </div>
        </div>

        <form onSubmit={(e) => e.preventDefault()} className="rounded-2xl border border-border/60 bg-card p-6 space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name"><Input value={form.name} onChange={update("name")} /></Field>
            <Field label="Age"><Input type="number" value={form.age} onChange={update("age")} /></Field>
            <Field label="Gender">
              <select value={form.gender} onChange={update("gender")} className="h-10 w-full rounded-md border border-input bg-transparent px-3 text-sm">
                <option>Male</option><option>Female</option><option>Other</option>
              </select>
            </Field>
            <Field label="Marital status">
              <select value={form.marital} onChange={update("marital")} className="h-10 w-full rounded-md border border-input bg-transparent px-3 text-sm">
                <option>Single</option><option>Married</option><option>Widowed</option>
              </select>
            </Field>
            <Field label="State"><Input value={form.state} onChange={update("state")} /></Field>
            <Field label="District"><Input value={form.district} onChange={update("district")} /></Field>
            <Field label="Occupation"><Input value={form.occupation} onChange={update("occupation")} /></Field>
            <Field label="Annual income (₹)"><Input type="number" value={form.income} onChange={update("income")} /></Field>
            <Field label="Category">
              <select value={form.category} onChange={update("category")} className="h-10 w-full rounded-md border border-input bg-transparent px-3 text-sm">
                <option>General</option><option>OBC</option><option>SC</option><option>ST</option>
              </select>
            </Field>
            <Field label="Education">
              <select value={form.education} onChange={update("education")} className="h-10 w-full rounded-md border border-input bg-transparent px-3 text-sm">
                <option>Below 10th</option><option>10th Pass</option><option>12th Pass</option><option>Graduate</option><option>Postgraduate</option>
              </select>
            </Field>
            <Field label="Disability status">
              <select value={form.disability} onChange={update("disability")} className="h-10 w-full rounded-md border border-input bg-transparent px-3 text-sm">
                <option>No</option><option>Yes</option>
              </select>
            </Field>
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-border/60">
            <Button variant="outline" type="button">Cancel</Button>
            <Button type="submit" className="gradient-brand text-white">Save changes</Button>
          </div>
        </form>
      </div>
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