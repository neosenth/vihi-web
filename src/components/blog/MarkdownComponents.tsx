import Image from "next/image";
import { cn } from "@/lib/utils";
import { CheckCircle2, AlertCircle, Info, TrendingUp, Users, Clock, Target } from "lucide-react";

// Stat Card Component
export function StatCard({ value, label, icon }: { value: string; label: string; icon?: string }) {
  const icons = {
    trending: TrendingUp,
    users: Users,
    clock: Clock,
    target: Target,
  };
  
  const Icon = icon ? icons[icon as keyof typeof icons] : TrendingUp;
  
  return (
    <div className="flex items-center gap-4 p-6 rounded-xl border bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
      <div className="p-3 rounded-lg bg-primary/10">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <div>
        <div className="text-3xl font-bold text-foreground">{value}</div>
        <div className="text-sm text-muted-foreground">{label}</div>
      </div>
    </div>
  );
}

// Callout Box Component
export function Callout({ type = "info", children }: { type?: "info" | "warning" | "success"; children: React.ReactNode }) {
  const styles = {
    info: "bg-blue-500/10 border-blue-500/20 text-blue-900 dark:text-blue-100",
    warning: "bg-yellow-500/10 border-yellow-500/20 text-yellow-900 dark:text-yellow-100",
    success: "bg-green-500/10 border-green-500/20 text-green-900 dark:text-green-100",
  };

  const icons = {
    info: Info,
    warning: AlertCircle,
    success: CheckCircle2,
  };

  const Icon = icons[type];

  return (
    <div className={cn("flex gap-3 p-5 rounded-xl border my-8", styles[type])}>
      <Icon className="h-5 w-5 flex-shrink-0 mt-0.5" />
      <div className="flex-1 text-sm leading-relaxed">{children}</div>
    </div>
  );
}

// Quote Component
export function Quote({ author, role, children }: { author?: string; role?: string; children: React.ReactNode }) {
  return (
    <div className="my-12 relative">
      <div className="absolute -left-4 top-0 text-8xl text-primary/10 font-serif leading-none">&quot;</div>
      <blockquote className="relative pl-8 py-6 border-l-4 border-primary bg-muted/30 rounded-r-xl">
        <p className="text-xl italic text-foreground/90 mb-4">{children}</p>
        {author && (
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-white font-semibold">
              {author.charAt(0)}
            </div>
            <div>
              <div className="font-semibold text-foreground">{author}</div>
              {role && <div className="text-sm text-muted-foreground">{role}</div>}
            </div>
          </div>
        )}
      </blockquote>
    </div>
  );
}

// Stats Grid Component
export function StatsGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-12">
      {children}
    </div>
  );
}

// Image with Caption
export function BlogImage({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure className="my-12">
      <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border bg-muted shadow-xl">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 800px"
        />
      </div>
      {caption && (
        <figcaption className="text-center text-sm text-muted-foreground mt-4 italic">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

// Comparison Table
export function ComparisonTable({ data }: { data: Array<{ feature: string; before: string; after: string }> }) {
  return (
    <div className="my-12 overflow-hidden rounded-xl border">
      <table className="w-full">
        <thead className="bg-muted">
          <tr>
            <th className="px-6 py-4 text-left font-semibold">Feature</th>
            <th className="px-6 py-4 text-left font-semibold text-red-600 dark:text-red-400">Before</th>
            <th className="px-6 py-4 text-left font-semibold text-green-600 dark:text-green-400">After</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i} className="border-t hover:bg-muted/30 transition-colors">
              <td className="px-6 py-4 font-medium">{row.feature}</td>
              <td className="px-6 py-4 text-muted-foreground">{row.before}</td>
              <td className="px-6 py-4 text-primary font-semibold">{row.after}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Highlight Box
export function HighlightBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-8 p-8 rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-primary/20">
      <div className="prose prose-lg dark:prose-invert max-w-none">
        {children}
      </div>
    </div>
  );
}
