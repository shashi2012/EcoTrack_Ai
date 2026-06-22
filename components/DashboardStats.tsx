import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface Stat {
  icon: LucideIcon;
  label: string;
  value: string;
  accent?: "moss" | "lichen" | "clay";
}

const ACCENTS = {
  moss: "bg-moss/15 text-moss-light",
  lichen: "bg-lichen/15 text-lichen",
  clay: "bg-clay/15 text-clay-light",
};

export default function DashboardStats({ stats }: { stats: Stat[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {stats.map((stat) => (
        <div key={stat.label} className="glass rounded-2xl p-5">
          <span
            className={cn(
              "inline-flex h-9 w-9 items-center justify-center rounded-xl",
              ACCENTS[stat.accent ?? "moss"]
            )}
          >
            <stat.icon size={16} />
          </span>
          <p className="mt-3 font-mono text-xl font-semibold text-mist">{stat.value}</p>
          <p className="mt-1 text-xs leading-snug text-mist/50">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
