"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Flame, Trophy } from "lucide-react";
import ChallengeCard from "@/components/ChallengeCard";
import { CHALLENGES } from "@/lib/challenges-data";

export default function ChallengesPage() {
  const [completedToday, setCompletedToday] = useState<string[]>([]);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [stats, setStats] = useState<{ points: number; streak: number } | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch("/api/challenges")
      .then((res) => res.json())
      .then((data) => setCompletedToday(data.completedToday ?? []))
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  async function handleComplete(id: string) {
    setPendingId(id);
    try {
      const res = await fetch("/api/challenges/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ challengeId: id }),
      });

      if (res.status === 401) {
        toast.error("Sign in to track challenges.");
        return;
      }
      if (res.status === 409) {
        toast("Already completed today!", { icon: "✅" });
        setCompletedToday((prev) => [...prev, id]);
        return;
      }
      if (!res.ok) throw new Error("Failed");

      const data = await res.json();
      setCompletedToday((prev) => [...prev, id]);
      setStats({ points: data.points, streak: data.streak });
      toast.success(`+${data.challenge.points} points earned!`);
    } catch (err) {
      console.error(err);
      toast.error("Couldn't complete that challenge. Try again.");
    } finally {
      setPendingId(null);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
      <div className="mb-10 flex flex-col items-center gap-4 text-center">
        <p className="text-xs font-medium uppercase tracking-wider text-lichen">Step 3 · Improve</p>
        <h1 className="font-display text-3xl font-semibold text-mist sm:text-4xl">Eco Challenges</h1>
        <p className="mx-auto max-w-xl text-sm text-mist/55">
          Small daily actions. Real points. Pick one — or all five — and keep your streak alive.
        </p>

        {stats && (
          <div className="mt-2 flex gap-4">
            <span className="flex items-center gap-2 rounded-full bg-lichen/10 px-4 py-2 text-sm font-medium text-lichen">
              <Trophy size={15} /> {stats.points} pts
            </span>
            <span className="flex items-center gap-2 rounded-full bg-clay/10 px-4 py-2 text-sm font-medium text-clay-light">
              <Flame size={15} /> {stats.streak} day streak
            </span>
          </div>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CHALLENGES.map((challenge) => (
          <ChallengeCard
            key={challenge.id}
            challenge={challenge}
            completed={completedToday.includes(challenge.id)}
            loading={pendingId === challenge.id}
            onComplete={handleComplete}
          />
        ))}
      </div>

      {loaded && completedToday.length === CHALLENGES.length && (
        <div className="mt-10 rounded-3xl border border-lichen/20 bg-lichen/5 p-8 text-center">
          <p className="font-display text-lg text-mist">
            All challenges complete for today. <span className="text-lichen">Eco Hero behavior.</span>
          </p>
          <a href="/dashboard" className="mt-3 inline-block text-sm font-medium text-lichen underline">
            View your progress on the dashboard →
          </a>
        </div>
      )}
    </div>
  );
}
