import { NextRequest, NextResponse } from "next/server";
import { auth, currentUser } from "@clerk/nextjs/server";
import { connectDB } from "@/lib/mongodb";
import Challenge from "@/models/Challenge";
import User from "@/models/User";
import { getChallengeById } from "@/lib/challenges-data";

function isYesterday(date: Date, reference: Date) {
  const d = new Date(date);
  const ref = new Date(reference);
  d.setHours(0, 0, 0, 0);
  ref.setHours(0, 0, 0, 0);
  const diffDays = (ref.getTime() - d.getTime()) / (1000 * 60 * 60 * 24);
  return diffDays === 1;
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { challengeId } = await req.json();
    const challenge = getChallengeById(challengeId);
    if (!challenge) {
      return NextResponse.json({ error: "Unknown challenge" }, { status: 400 });
    }

    await connectDB();

    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const alreadyDone = await Challenge.findOne({
      clerkId: userId,
      challengeId,
      completedAt: { $gte: startOfDay },
    });

    if (alreadyDone) {
      return NextResponse.json({ error: "Challenge already completed today" }, { status: 409 });
    }

    await Challenge.create({
      clerkId: userId,
      challengeId,
      title: challenge.title,
      points: challenge.points,
      carbonSavedKg: challenge.carbonSavedKg,
      waterSavedLitres: challenge.waterSavedLitres,
    });

    // Ensure a User document exists (create on first interaction)
    let user = await User.findOne({ clerkId: userId });
    if (!user) {
      const clerkUser = await currentUser();
      user = await User.create({
        clerkId: userId,
        email: clerkUser?.emailAddresses?.[0]?.emailAddress ?? "",
        name: clerkUser?.firstName ?? "",
        imageUrl: clerkUser?.imageUrl ?? "",
      });
    }

    const now = new Date();
    let newStreak = user.streak;

    if (!user.lastChallengeDate) {
      newStreak = 1;
    } else if (isSameDay(new Date(user.lastChallengeDate), now)) {
      // Already had a completion today before this one — streak unchanged
      newStreak = user.streak;
    } else if (isYesterday(new Date(user.lastChallengeDate), now)) {
      newStreak = user.streak + 1;
    } else {
      newStreak = 1;
    }

    user.points += challenge.points;
    user.streak = newStreak;
    user.lastChallengeDate = now;
    await user.save();

    return NextResponse.json({
      success: true,
      points: user.points,
      streak: user.streak,
      challenge,
    });
  } catch (err) {
    console.error("Challenge complete error:", err);
    return NextResponse.json({ error: "Failed to complete challenge" }, { status: 500 });
  }
}
