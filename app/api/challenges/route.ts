import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { connectDB } from "@/lib/mongodb";
import Challenge from "@/models/Challenge";

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const completedToday = await Challenge.find({
      clerkId: userId,
      completedAt: { $gte: startOfDay },
    }).lean();

    return NextResponse.json({
      completedToday: completedToday.map((c) => c.challengeId),
    });
  } catch (err) {
    console.error("Challenges fetch error:", err);
    return NextResponse.json({ error: "Failed to load challenges" }, { status: 500 });
  }
}
