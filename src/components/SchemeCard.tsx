import { Link } from "@tanstack/react-router";
import { Bookmark, CalendarClock, ExternalLink, MapPin } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { motion } from "framer-motion";
import type { Scheme } from "@/data/schemes";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function SchemeCard({ scheme, index = 0 }: { scheme: Scheme; index?: number }) {
  const Icon = (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[scheme.icon] ?? LucideIcons.FileText;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: Math.min(index * 0.04, 0.3), duration: 0.35, ease: "easeOut" }}
      className="group relative flex flex-col rounded-2xl border border-border/60 bg-card p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-primary">
          <Icon className="h-5 w-5" />
        </div>
        <Badge variant="secondary" className="bg-[oklch(0.94_0.06_160)] text-[oklch(0.35_0.12_160)] border-transparent">
          Eligible
        </Badge>
      </div>

      <h3 className="mt-4 text-base font-semibold leading-snug">{scheme.title}</h3>
      <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{scheme.short}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        <Badge variant="outline" className="font-normal">{scheme.category}</Badge>
        <Badge variant="outline" className="font-normal gap-1"><MapPin className="h-3 w-3" />{scheme.state}</Badge>
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
        <CalendarClock className="h-3.5 w-3.5" />
        <span>Deadline: {new Date(scheme.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
      </div>

      <div className="mt-5 flex items-center gap-2 pt-4 border-t border-border/60">
        <Link to="/schemes/$id" params={{ id: scheme.id }} className="flex-1">
          <Button variant="outline" size="sm" className="w-full">View Details</Button>
        </Link>
        <Button size="sm" className="gradient-brand text-white" asChild>
          <a href={scheme.applyUrl} target="_blank" rel="noreferrer">
            Apply <ExternalLink className="ml-1 h-3.5 w-3.5" />
          </a>
        </Button>
        <Button variant="ghost" size="icon" aria-label="Save">
          <Bookmark className="h-4 w-4" />
        </Button>
      </div>
    </motion.div>
  );
}