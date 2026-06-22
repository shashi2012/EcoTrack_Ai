
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useAuth } from "@clerk/nextjs";
import {
  Calculator,
  Search,
  MessageCircleHeart,
  ListChecks,
  LayoutDashboard,
  ArrowRight,
} from "lucide-react";
import EarthVisual from "@/components/EarthVisual";

const FEATURES = [
  {
    icon: Calculator,
    title: "Carbon Calculator",
    description:
      "Enter your transport, food, electricity, and water habits to get a clear daily footprint in kg CO2.",
  },
  {
    icon: Search,
    title: "Product Impact Checker",
    description:
      "Look up everyday products before you buy and see the carbon cost behind the price tag.",
  },
  {
    icon: MessageCircleHeart,
    title: "AI Sustainability Assistant",
    description:
      "Ask anything — from cycling vs. driving to cutting your water use — and get concise, actionable answers.",
  },
  {
    icon: ListChecks,
    title: "Eco Challenges",
    description:
      "Small daily actions, real points. Build a streak and watch your saved carbon add up.",
  },
  {
    icon: LayoutDashboard,
    title: "Progress Dashboard",
    description:
      "Track your Eco Score, weekly and monthly trends, and how far you've come.",
  },
];

const STEPS = [
  { n: "01", title: "Measure", copy: "Calculate your real footprint across transport, food, energy, and water." },
  { n: "02", title: "Understand", copy: "See the direct environmental consequences tied to your specific habits." },
  { n: "03", title: "Improve", copy: "Take on bite-sized eco challenges that fit into an ordinary day." },
  { n: "04", title: "Sustain", copy: "Track your streak and Eco Score so the habit actually sticks." },
];

const STATS = [
  { value: "9", label: "Tracked product categories" },
  { value: "4", label: "Footprint factors measured" },
  { value: "5", label: "Daily eco challenges" },
];

export default function LandingPage() {
  const { isSignedIn, isLoaded } = useAuth();

  // Determine the correct destination path based on auth state
  const calculatorPath = isLoaded && isSignedIn ? "/calculator" : "/sign-up";

  return (
    <div className="overflow-hidden">
      {/* HERO */}
      {/* HERO */}
      <section className="relative bg-canopy-glow">
        {/* ADDED: pointer-events-none to prevent background from blocking clicks */}
        <div className="absolute inset-0 bg-contour-lines opacity-30 pointer-events-none" />
        
        {/* ADDED: relative z-10 to ensure content sits above the background */}
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center rounded-full border border-lichen/20 bg-lichen/5 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-lichen">
              Measure → Understand → Improve → Sustain
            </span>

            <h1 className="mt-6 font-display text-4xl font-semibold italic leading-[1.1] text-mist sm:text-5xl lg:text-6xl">
              Track Your Impact.{" "}
              <span className="text-gradient not-italic">Save The Planet.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist/65">
              Understand how your daily choices affect the environment and
              discover smarter sustainable alternatives.
            </p>

            {/* ADDED: relative z-20 to guarantee button clickability */}
            <div className="relative z-20 mt-9 flex flex-wrap gap-4">
              <Link
                href={calculatorPath}
                className="group inline-flex items-center gap-2 rounded-full bg-moss-gradient px-7 py-3.5 text-sm font-semibold text-canopy-950 shadow-glow transition hover:opacity-90"
              >
                Calculate Footprint
                <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </Link>

              {/* FIXED: Using calculatorPath here too to avoid the Clerk redirect loop */}
              <Link
                href={calculatorPath}
                className="inline-flex items-center gap-2 rounded-full border border-mist/15 bg-mist/5 px-7 py-3.5 text-sm font-semibold text-mist transition hover:bg-mist/10"
              >
                Get Started
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-4">
              {STATS.map((stat) => (
                <div key={stat.label} className="glass rounded-2xl px-4 py-4">
                  <div className="font-mono text-2xl font-semibold text-lichen">{stat.value}</div>
                  <div className="mt-1 text-xs leading-snug text-mist/55">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex justify-center pointer-events-none"
          >
            <EarthVisual />
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="mb-14 max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-wider text-lichen">What's inside</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-mist sm:text-4xl">
            Everything you need to close the gap between knowing and doing
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="glass group rounded-3xl p-6 transition hover:border-lichen/30"
            >
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-lichen/10 text-lichen transition group-hover:bg-lichen/20">
                <feature.icon size={20} />
              </div>
              <h3 className="font-display text-lg font-medium text-mist">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist/55">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-y border-mist/5 bg-bark/40">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="mb-14 max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-wider text-lichen">The process</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-mist sm:text-4xl">
              How it works
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="relative"
              >
                <div className="font-mono text-sm text-lichen/50">{step.n}</div>
                <h3 className="mt-3 font-display text-xl font-medium text-mist">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist/55">{step.copy}</p>
                {i < STEPS.length - 1 && (
                  <div className="absolute right-[-1rem] top-2 hidden h-px w-8 bg-mist/10 lg:block" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 py-20 text-center lg:px-8">
        <h2 className="font-display text-3xl font-semibold text-mist sm:text-4xl">
          Your planet is keeping score.
          <br />
          <span className="text-gradient">Now you can too.</span>
        </h2>
        <Link
          href={calculatorPath}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-moss-gradient px-8 py-4 text-sm font-semibold text-canopy-950 shadow-glow transition hover:opacity-90"
        >
          Calculate Your Footprint
          <ArrowRight size={16} />
        </Link>
      </section>
    </div>
  );
}