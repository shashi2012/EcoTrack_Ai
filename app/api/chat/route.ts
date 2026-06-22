import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { connectDB } from "@/lib/mongodb";
import Activity from "@/models/Activity";
import { askEcoAssistant } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  console.log("GEMINI_API_KEY loaded:", !!process.env.GEMINI_API_KEY);
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { message } = await req.json();
    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    await connectDB();
    const latest: any = await Activity.findOne({ clerkId: userId }).sort({ createdAt: -1 }).lean();

    const footprint = latest
      ? {
          total: latest.totalFootprint,
          transport: latest.transportFootprint,
          food: latest.foodFootprint,
          electricity: latest.electricityFootprint,
          water: latest.waterFootprint,
        }
      : null;

    const reply = await askEcoAssistant(message, footprint);

    return NextResponse.json({ reply });
  } catch (err) {
    console.error("Chat error:", err);
    return NextResponse.json(
      { error: "The assistant is unavailable right now. Please try again shortly." },
      { status: 500 }
    );
  }
}
