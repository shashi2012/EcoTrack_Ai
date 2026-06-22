import { AlertTriangle, Leaf, Flame } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Consequence } from "@/lib/consequences";

const SEVERITY_STYLES: Record<Consequence["severity"], { border: string; icon: JSX.Element; tag: string }> = {
  high: {
    border: "border-clay/30",
    icon: <Flame size={16} className="text-clay" />,
    tag: "text-clay",
  },
  moderate: {
    border: "border-clay/15",
    icon: <AlertTriangle size={16} className="text-clay-light" />,
    tag: "text-clay-light",
  },
  low: {
    border: "border-lichen/25",
    icon: <Leaf size={16} className="text-lichen" />,
    tag: "text-lichen",
  },
};

export default function ImpactCard({ consequence }: { consequence: Consequence }) {
  const style = SEVERITY_STYLES[consequence.severity];

  return (
    <div className={cn("glass rounded-2xl border p-5", style.border)}>
      <div className="flex items-center gap-2">
        {style.icon}
        <h4 className="font-display text-base font-medium text-mist">{consequence.trigger}</h4>
      </div>
      <p className={cn("mt-2 text-xs font-medium uppercase tracking-wide", style.tag)}>Leads to</p>
      <ul className="mt-2 space-y-1.5">
        {consequence.ledTo.map((item) => (
          <li key={item} className="flex items-center gap-2 text-sm text-mist/65">
            <span className="h-1 w-1 rounded-full bg-mist/40" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
