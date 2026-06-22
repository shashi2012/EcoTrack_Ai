import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface CarbonCardProps {
  icon: LucideIcon;
  label: string;
  value: number;
  unit?: string;
  accent?: "moss" | "lichen" | "clay";
}

const ACCENTS = {
  moss: "bg-moss/15 text-moss-light",
  lichen: "bg-lichen/15 text-lichen",
  clay: "bg-clay/15 text-clay-light",
};

export default function CarbonCard({
  icon: Icon,
  label,
  value,
  unit = "kg CO₂",
  accent = "moss",
}: CarbonCardProps) {
  return (
    <div className="glass rounded-2xl p-5 transition hover:border-lichen/25">
      <div className={cn("inline-flex h-10 w-10 items-center justify-center rounded-xl", ACCENTS[accent])}>
        <Icon size={18} />
      </div>
      <p className="mt-4 text-xs uppercase tracking-wide text-mist/50">{label}</p>
      <p className="mt-1 font-mono text-2xl font-semibold text-mist">
        {value.toFixed(2)} <span className="text-sm font-normal text-mist/40">{unit}</span>
      </p>
    </div>
  );
}
