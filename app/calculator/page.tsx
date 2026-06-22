"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import {
  Car,
  Bike,
  Footprints,
  Bus,
  TrainFront,
  Plane,
  Bolt,
  Droplets,
  Salad,
  Beef,
  Leaf,
  Zap,
  Loader2,
} from "lucide-react";
import CarbonCard from "@/components/CarbonCard";
import ImpactCard from "@/components/ImpactCard";
import {
  TRANSPORT_OPTIONS,
  FOOD_OPTIONS,
  type TransportType,
  type FoodType,
  type CarbonBreakdown,
  getEcoBadge,
  ECO_BADGE_STYLES,
} from "@/lib/carbon";
import type { Consequence } from "@/lib/consequences";
import { cn } from "@/lib/utils";

const TRANSPORT_ICONS: Record<TransportType, React.ElementType> = {
  Walking: Footprints,
  Bicycle: Bike,
  Motorcycle: Bike,
  Car: Car,
  Bus: Bus,
  Train: TrainFront,
  Flight: Plane,
};

const FOOD_ICONS: Record<FoodType, React.ElementType> = {
  Vegan: Leaf,
  Vegetarian: Salad,
  "Non Vegetarian": Beef,
};

interface FormValues {
  transportType: TransportType;
  distanceKm: number;
  foodType: FoodType;
  electricityUnits: number;
  waterLitres: number;
}

interface Result {
  breakdown: CarbonBreakdown;
  ecoScore: number;
  consequences: Consequence[];
}

export default function CalculatorPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      transportType: "Car",
      distanceKm: 10,
      foodType: "Vegetarian",
      electricityUnits: 150,
      waterLitres: 120,
    },
  });

  const transportType = watch("transportType");
  const foodType = watch("foodType");

  const onSubmit = async (values: FormValues) => {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/calculate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (res.status === 401) {
        toast.error("Sign in to save your footprint.");
        setLoading(false);
        return;
      }

      if (!res.ok) {
        const errorText = await res.text();
        console.error("API Error:", res.status, errorText);
        throw new Error(`Calculation failed: ${res.status}`);
      }

      const data = await res.json();
      setResult({ breakdown: data.breakdown, ecoScore: data.ecoScore, consequences: data.consequences });
      toast.success("Footprint calculated!");
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const badge = result ? getEcoBadge(result.ecoScore) : null;
  const badgeStyle = badge ? ECO_BADGE_STYLES[badge] : null;

  return (
    <div className="mx-auto max-w-5xl px-5 py-14 lg:px-8">
      <div className="mb-10 text-center">
        <p className="text-xs font-medium uppercase tracking-wider text-lichen">Step 1 · Measure</p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-mist sm:text-4xl">
          Carbon Footprint Calculator
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-mist/55">
          A few honest numbers about your day-to-day — that's all it takes to see your real impact.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="glass space-y-10 rounded-3xl p-6 sm:p-9">
        {/* Transport */}
        <fieldset>
          <legend className="mb-4 text-sm font-medium text-mist/80">Transport</legend>
          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
            {TRANSPORT_OPTIONS.map((option) => {
              const Icon = TRANSPORT_ICONS[option];
              const active = transportType === option;
              return (
                <button
                  type="button"
                  key={option}
                  onClick={() => setValue("transportType", option)}
                  className={cn(
                    "flex flex-col items-center gap-2 rounded-2xl border px-2 py-3.5 text-xs font-medium transition",
                    active
                      ? "border-lichen/40 bg-lichen/10 text-lichen"
                      : "border-mist/10 text-mist/55 hover:border-mist/25 hover:text-mist/80"
                  )}
                >
                  <Icon size={18} />
                  {option}
                </button>
              );
            })}
          </div>
          <div className="mt-4">
            <label className="mb-1.5 block text-xs text-mist/50">Distance per day (km)</label>
            <input
              type="number"
              step="0.1"
              min={0}
              {...register("distanceKm", { required: true, min: 0, valueAsNumber: true })}
              className="w-full rounded-xl border border-mist/10 bg-bark px-4 py-3 text-mist outline-none focus:border-lichen/40"
            />
            {errors.distanceKm && <p className="mt-1 text-xs text-clay">Enter a valid distance.</p>}
          </div>
        </fieldset>

        {/* Food */}
        <fieldset>
          <legend className="mb-4 text-sm font-medium text-mist/80">Food Preference</legend>
          <div className="grid grid-cols-3 gap-2.5">
            {FOOD_OPTIONS.map((option) => {
              const Icon = FOOD_ICONS[option];
              const active = foodType === option;
              return (
                <button
                  type="button"
                  key={option}
                  onClick={() => setValue("foodType", option)}
                  className={cn(
                    "flex flex-col items-center gap-2 rounded-2xl border px-2 py-4 text-xs font-medium transition",
                    active
                      ? "border-lichen/40 bg-lichen/10 text-lichen"
                      : "border-mist/10 text-mist/55 hover:border-mist/25 hover:text-mist/80"
                  )}
                >
                  <Icon size={18} />
                  {option}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Electricity + Water */}
        <div className="grid gap-6 sm:grid-cols-2">
          <fieldset>
            <legend className="mb-2 flex items-center gap-2 text-sm font-medium text-mist/80">
              <Bolt size={16} className="text-lichen" /> Electricity (units / month)
            </legend>
            <input
              type="number"
              min={0}
              {...register("electricityUnits", { required: true, min: 0, valueAsNumber: true })}
              className="w-full rounded-xl border border-mist/10 bg-bark px-4 py-3 text-mist outline-none focus:border-lichen/40"
            />
          </fieldset>

          <fieldset>
            <legend className="mb-2 flex items-center gap-2 text-sm font-medium text-mist/80">
              <Droplets size={16} className="text-lichen" /> Water Usage (litres / day)
            </legend>
            <input
              type="number"
              min={0}
              {...register("waterLitres", { required: true, min: 0, valueAsNumber: true })}
              className="w-full rounded-xl border border-mist/10 bg-bark px-4 py-3 text-mist outline-none focus:border-lichen/40"
            />
          </fieldset>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-moss-gradient py-4 text-sm font-semibold text-canopy-950 shadow-glow transition hover:opacity-90 disabled:opacity-60"
        >
          {loading ? <Loader2 size={18} className="animate-spin" /> : <Zap size={18} />}
          {loading ? "Calculating..." : "Calculate My Footprint"}
        </button>
      </form>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-12 space-y-10"
          >
            {/* Eco score */}
            <div className={cn("glass flex flex-col items-center gap-3 rounded-3xl p-8 text-center", badgeStyle?.bg)}>
              <p className="text-xs uppercase tracking-wide text-mist/50">Your Eco Score</p>
              <p className={cn("font-mono text-5xl font-bold", badgeStyle?.color)}>{result.ecoScore}</p>
              <span className={cn("rounded-full px-4 py-1.5 text-sm font-semibold", badgeStyle?.bg, badgeStyle?.color)}>
                {badge}
              </span>
              <p className="max-w-md text-sm text-mist/55">{badgeStyle?.description}</p>
              <p className="font-mono text-lg text-mist/80">
                Total: <span className="font-semibold text-mist">{result.breakdown.total} kg CO₂ / day</span>
              </p>
            </div>

            {/* Breakdown */}
            <div>
              <h2 className="mb-4 font-display text-xl font-medium text-mist">Breakdown</h2>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <CarbonCard icon={Car} label="Transport" value={result.breakdown.transport} accent="moss" />
                <CarbonCard icon={Salad} label="Food" value={result.breakdown.food} accent="lichen" />
                <CarbonCard icon={Bolt} label="Electricity" value={result.breakdown.electricity} accent="clay" />
                <CarbonCard icon={Droplets} label="Water" value={result.breakdown.water} accent="moss" />
              </div>
            </div>

            {/* Consequences */}
            <div>
              <h2 className="mb-1 font-display text-xl font-medium text-mist">Step 2 · Understand the impact</h2>
              <p className="mb-4 text-sm text-mist/55">What your habits lead to, if they stay unchanged.</p>
              <div className="grid gap-4 sm:grid-cols-2">
                {result.consequences.map((c) => (
                  <ImpactCard key={c.trigger} consequence={c} />
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center gap-3 rounded-3xl border border-lichen/20 bg-lichen/5 p-8 text-center">
              <p className="text-sm text-mist/70">Ready to act on what you just learned?</p>
              <a
                href="/challenges"
                className="rounded-full bg-moss-gradient px-6 py-3 text-sm font-semibold text-canopy-950"
              >
                Step 3 · Take an Eco Challenge
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
