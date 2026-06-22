import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { connectDB } from "@/lib/mongodb";
import Activity from "@/models/Activity";
import Challenge from "@/models/Challenge";
import User from "@/models/User";
import { calculateEcoScore, getEcoBadge } from "@/lib/carbon";

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    const [user, activities, challenges]: [any, any[], any[]] = await Promise.all([
      User.findOne({ clerkId: userId }).lean(),
      Activity.find({ clerkId: userId }).sort({ createdAt: -1 }).limit(60).lean(),
      Challenge.find({ clerkId: userId }).lean(),
    ]);

    const latest = activities[0] ?? null;
    const ecoScore = latest ? latest.ecoScore : 0;
    const badge = getEcoBadge(ecoScore);

    const carbonSaved = challenges.reduce((sum, c) => sum + (c.carbonSavedKg ?? 0), 0);
    const waterSaved = challenges.reduce((sum, c) => sum + (c.waterSavedLitres ?? 0), 0);

    // Weekly: last 7 calendar days
    const weekly = buildDailySeries(activities, 7);
    // Monthly: last 6 calendar months
    const monthly = buildMonthlySeries(activities, 6);

    return NextResponse.json({
      points: user?.points ?? 0,
      streak: user?.streak ?? 0,
      totalFootprint: latest?.totalFootprint ?? 0,
      ecoScore,
      badge,
      challengesCompleted: challenges.length,
      carbonSaved: round(carbonSaved),
      waterSaved: round(waterSaved),
      weekly,
      monthly,
      hasData: activities.length > 0,
    });
  } catch (err) {
    console.error("Dashboard error:", err);
    return NextResponse.json({ error: "Failed to load dashboard" }, { status: 500 });
  }
}

function round(n: number) {
  return Math.round(n * 100) / 100;
}

function buildDailySeries(activities: any[], days: number) {
  const result: { label: string; total: number }[] = [];
  const today = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const day = new Date(today);
    day.setDate(today.getDate() - i);
    day.setHours(0, 0, 0, 0);
    const nextDay = new Date(day);
    nextDay.setDate(day.getDate() + 1);

    const dayTotal = activities
      .filter((a) => {
        const created = new Date(a.createdAt);
        return created >= day && created < nextDay;
      })
      .reduce((sum, a) => sum + a.totalFootprint, 0);

    result.push({
      label: day.toLocaleDateString("en-US", { weekday: "short" }),
      total: round(dayTotal),
    });
  }
  return result;
}

function buildMonthlySeries(activities: any[], months: number) {
  const result: { label: string; total: number }[] = [];
  const today = new Date();

  for (let i = months - 1; i >= 0; i--) {
    const monthStart = new Date(today.getFullYear(), today.getMonth() - i, 1);
    const monthEnd = new Date(today.getFullYear(), today.getMonth() - i + 1, 1);

    const monthTotal = activities
      .filter((a) => {
        const created = new Date(a.createdAt);
        return created >= monthStart && created < monthEnd;
      })
      .reduce((sum, a) => sum + a.totalFootprint, 0);

    result.push({
      label: monthStart.toLocaleDateString("en-US", { month: "short" }),
      total: round(monthTotal),
    });
  }
  return result;
}
