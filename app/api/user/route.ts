import { NextResponse } from "next/server";
import { auth, currentUser } from "@clerk/nextjs/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

// Ensures a User document exists for the signed-in Clerk user, then
// returns their profile + gamification stats.
export async function POST() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const clerkUser = await currentUser();
    await connectDB();

    const user = await User.findOneAndUpdate(
      { clerkId: userId },
      {
        $setOnInsert: { clerkId: userId, points: 0, streak: 0, createdAt: new Date() },
        $set: {
          email: clerkUser?.emailAddresses?.[0]?.emailAddress ?? "",
          name: clerkUser?.firstName ?? clerkUser?.username ?? "",
          imageUrl: clerkUser?.imageUrl ?? "",
        },
      },
      { upsert: true, new: true }
    );

    return NextResponse.json({ user });
  } catch (err) {
    console.error("User sync error:", err);
    return NextResponse.json({ error: "Failed to sync user" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const user = await User.findOne({ clerkId: userId }).lean();
    return NextResponse.json({ user });
  } catch (err) {
    console.error("User fetch error:", err);
    return NextResponse.json({ error: "Failed to load user" }, { status: 500 });
  }
}
