import Link from "next/link";
import { Leaf } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-mist/5 bg-bark">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-moss-gradient text-canopy">
            <Leaf size={16} strokeWidth={2.5} />
          </span>
          <span className="font-display text-base font-semibold text-mist">
            EcoTrack <span className="text-lichen">AI</span>
          </span>
        </div>

        <p className="max-w-md text-sm text-mist/50">
          Measure → Understand → Improve → Sustain. Built to help every choice
          count a little more toward a livable planet.
        </p>

        <div className="flex gap-6 text-sm text-mist/60">
          <Link href="/calculator" className="hover:text-lichen">Calculator</Link>
          <Link href="/challenges" className="hover:text-lichen">Challenges</Link>
          <Link href="/dashboard" className="hover:text-lichen">Dashboard</Link>
        </div>
      </div>
      <div className="border-t border-mist/5 px-5 py-4 text-center text-xs text-mist/30">
        © {new Date().getFullYear()} EcoTrack AI. A hackathon project for a better tomorrow.
      </div>
    </footer>
  );
}
