"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Gauge,
  Trophy,
  Flame,
  Leaf,
  Droplets,
  ListChecks,
  ArrowRight,
} from "lucide-react";
import DashboardStats from "@/components/DashboardStats";
import { WeeklyChart, MonthlyChart } from "@/components/Charts";
import { ECO_BADGE_STYLES, type EcoBadge } from "@/lib/carbon";
import { cn } from "@/lib/utils";

interface DashboardData {
  points: number;
  streak: number;
  totalFootprint: number;
  ecoScore: number;
  badge: EcoBadge;
  challengesCompleted: number;
  carbonSaved: number;
  waterSaved: number;
  weekly: { label: string; total: number }[];
  monthly: { label: string; total: number }[];
  hasData: boolean;
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/dashboard")
      .then((res) => res.json())
      .then(setData)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
        <div className="mb-8 h-8 w-64 animate-pulse rounded-lg bg-bark" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="glass h-28 animate-pulse rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  if (!data?.hasData) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center px-5 py-24 text-center lg:px-8">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-lichen/10 text-lichen">
          <Gauge size={28} />
        </span>
        <h1 className="mt-6 font-display text-2xl font-semibold text-mist">No data yet</h1>
        <p className="mt-2 text-sm text-mist/55">
          Run your first carbon calculation to start seeing your dashboard come to life.
        </p>
        <Link
          href="/calculator"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-moss-gradient px-6 py-3 text-sm font-semibold text-canopy-950"
        >
          Calculate My Footprint <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  const badgeStyle = ECO_BADGE_STYLES[data.badge];

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-lichen">Step 4 · Sustain</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-mist">Your Dashboard</h1>
        </div>
        <span className={cn("rounded-full px-4 py-2 text-sm font-semibold", badgeStyle.bg, badgeStyle.color)}>
          {data.badge}
        </span>
      </div>

      <DashboardStats
        stats={[
          { icon: Gauge, label: "Total Footprint (kg/day)", value: data.totalFootprint.toFixed(1), accent: "clay" },
          { icon: Trophy, label: "Eco Score", value: `${data.ecoScore}/100`, accent: "lichen" },
          { icon: ListChecks, label: "Challenges Completed", value: String(data.challengesCompleted), accent: "moss" },
          { icon: Leaf, label: "Carbon Saved (kg)", value: data.carbonSaved.toFixed(1), accent: "lichen" },
          { icon: Droplets, label: "Water Saved (L)", value: data.waterSaved.toFixed(0), accent: "moss" },
          { icon: Flame, label: "Current Streak", value: `${data.streak}d`, accent: "clay" },
        ]}
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="glass rounded-3xl p-6">
          <h2 className="mb-2 font-display text-lg font-medium text-mist">Weekly Carbon Footprint</h2>
          <p className="mb-2 text-xs text-mist/45">kg CO₂ per day, last 7 days</p>
          <WeeklyChart data={data.weekly} />
        </div>
        <div className="glass rounded-3xl p-6">
          <h2 className="mb-2 font-display text-lg font-medium text-mist">Monthly Carbon Footprint</h2>
          <p className="mb-2 text-xs text-mist/45">kg CO₂ total, last 6 months</p>
          <MonthlyChart data={data.monthly} />
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center gap-3 rounded-3xl border border-lichen/20 bg-lichen/5 p-8 text-center">
        <p className="text-sm text-mist/70">Keep the streak going — every small action counts.</p>
        <Link href="/challenges" className="rounded-full bg-moss-gradient px-6 py-3 text-sm font-semibold text-canopy-950">
          Take Today's Challenge
        </Link>
      </div>
    </div>
  );
}
