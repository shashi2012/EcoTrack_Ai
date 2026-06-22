import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { connectDB } from "@/lib/mongodb";
import Activity from "@/models/Activity";
import {
  calculateFootprint,
  calculateEcoScore,
  type CarbonInput,
} from "@/lib/carbon";
import { getConsequences } from "@/lib/consequences";

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await req.json()) as CarbonInput;

    if (
      !body.transportType ||
      !body.foodType ||
      body.distanceKm == null ||
      body.electricityUnits == null ||
      body.waterLitres == null
    ) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const breakdown = calculateFootprint(body);
    const ecoScore = calculateEcoScore(breakdown.total);
    const consequences = getConsequences(body);

    await connectDB();
    const activity = await Activity.create({
      clerkId: userId,
      transportType: body.transportType,
      distanceKm: body.distanceKm,
      foodType: body.foodType,
      electricityUnits: body.electricityUnits,
      waterLitres: body.waterLitres,
      transportFootprint: breakdown.transport,
      foodFootprint: breakdown.food,
      electricityFootprint: breakdown.electricity,
      waterFootprint: breakdown.water,
      totalFootprint: breakdown.total,
      ecoScore,
    });

    return NextResponse.json({
      activity,
      breakdown,
      ecoScore,
      consequences,
    });
  } catch (err) {
    console.error("Calculate error:", err);
    return NextResponse.json({ error: "Failed to calculate footprint" }, { status: 500 });
  }
}
