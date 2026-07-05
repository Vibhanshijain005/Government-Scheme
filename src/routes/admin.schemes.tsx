import { createFileRoute } from "@tanstack/react-router";
import { Edit2, Eye, Plus, Search, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { SCHEMES } from "@/data/schemes";

export const Route = createFileRoute("/admin/schemes")({
  head: () => ({ meta: [{ title: "Manage Schemes — Admin" }, { name: "robots", content: "noindex" }] }),
  component: ManageSchemes,
});

function ManageSchemes() {
  return (
    <div>
      <PageHeader
        eyebrow="Admin"
        title="Manage schemes"
        description="Edit, delete, and add new government schemes."
        actions={<Button className="gradient-brand text-white"><Plus className="mr-1 h-4 w-4" />Add scheme</Button>}
      />

      <div className="rounded-2xl border border-border/60 bg-card overflow-hidden">
        <div className="p-4 border-b border-border/60 flex gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search schemes..." className="pl-9" />
          </div>
          <select className="h-10 rounded-md border border-border bg-transparent px-3 text-sm"><option>All categories</option><option>Agriculture</option><option>Health</option></select>
          <select className="h-10 rounded-md border border-border bg-transparent px-3 text-sm"><option>All states</option><option>All India</option></select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/60 text-xs uppercase text-muted-foreground">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Scheme</th>
                <th className="text-left px-4 py-3 font-medium">Category</th>
                <th className="text-left px-4 py-3 font-medium">State</th>
                <th className="text-left px-4 py-3 font-medium">Income limit</th>
                <th className="text-right px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {SCHEMES.map((s) => (
                <tr key={s.id} className="hover:bg-muted/40">
                  <td className="px-4 py-3 font-medium">{s.title}</td>
                  <td className="px-4 py-3"><Badge variant="secondary">{s.category}</Badge></td>
                  <td className="px-4 py-3 text-muted-foreground">{s.state}</td>
                  <td className="px-4 py-3 text-muted-foreground">₹{s.incomeLimit.toLocaleString("en-IN")}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon"><Eye className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="icon"><Edit2 className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="icon" className="text-destructive"><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-border/60 flex items-center justify-between text-sm text-muted-foreground">
          <div>Showing {SCHEMES.length} of {SCHEMES.length}</div>
          <div className="flex gap-1">
            {[1, 2, 3].map((p) => <button key={p} className={`h-8 w-8 rounded-md ${p === 1 ? "gradient-brand text-white" : "border border-border"}`}>{p}</button>)}
          </div>
        </div>
      </div>
    </div>
  );
}