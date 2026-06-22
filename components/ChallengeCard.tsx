"use client";

import { Bike, Droplet, Ban, Lightbulb, TreeDeciduous, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ChallengeDefinition } from "@/lib/challenges-data";

const ICONS = {
  bike: Bike,
  droplet: Droplet,
  ban: Ban,
  lightbulb: Lightbulb,
  tree: TreeDeciduous,
};

interface ChallengeCardProps {
  challenge: ChallengeDefinition;
  completed: boolean;
  loading: boolean;
  onComplete: (id: string) => void;
}

export default function ChallengeCard({ challenge, completed, loading, onComplete }: ChallengeCardProps) {
  const Icon = ICONS[challenge.icon];

  return (
    <div
      className={cn(
        "glass flex flex-col rounded-3xl p-6 transition",
        completed ? "border-lichen/30 bg-lichen/5" : "hover:border-lichen/20"
      )}
    >
      <div className="flex items-start justify-between">
        <span
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-xl",
            completed ? "bg-lichen/20 text-lichen" : "bg-moss/15 text-moss-light"
          )}
        >
          <Icon size={20} />
        </span>
        <span className="rounded-full bg-mist/5 px-3 py-1 font-mono text-xs font-semibold text-lichen">
          +{challenge.points} pts
        </span>
      </div>

      <h3 className="mt-4 font-display text-lg font-medium text-mist">{challenge.title}</h3>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-mist/55">{challenge.description}</p>

      <div className="mt-4 flex items-center gap-3 text-xs text-mist/40">
        {challenge.carbonSavedKg > 0 && <span>−{challenge.carbonSavedKg}kg CO₂</span>}
        {challenge.waterSavedLitres > 0 && <span>−{challenge.waterSavedLitres}L water</span>}
      </div>

      <button
        onClick={() => onComplete(challenge.id)}
        disabled={completed || loading}
        className={cn(
          "mt-5 flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold transition",
          completed
            ? "cursor-default bg-lichen/15 text-lichen"
            : "bg-moss-gradient text-canopy-950 hover:opacity-90 disabled:opacity-60"
        )}
      >
        {loading ? (
          <Loader2 size={16} className="animate-spin" />
        ) : completed ? (
          <>
            <Check size={16} /> Completed Today
          </>
        ) : (
          "Complete Challenge"
        )}
      </button>
    </div>
  );
}
