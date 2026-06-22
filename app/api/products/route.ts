import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Product from "@/models/Product";
import { PRODUCT_SEED } from "@/lib/product-seed";

export async function GET(req: NextRequest) {
  try {
    const q = req.nextUrl.searchParams.get("q")?.trim() ?? "";

    await connectDB();
    let products = q
      ? await Product.find({ name: { $regex: q, $options: "i" } }).lean()
      : await Product.find({}).lean();

    // Fallback for a fresh, unseeded database — keeps the demo working
    // even if `npm run seed` hasn't been run yet.
    if (products.length === 0 && !q) {
      products = PRODUCT_SEED.map((p, i) => ({ _id: `seed-${i}`, ...p })) as any;
    } else if (products.length === 0 && q) {
      products = PRODUCT_SEED.filter((p) =>
        p.name.toLowerCase().includes(q.toLowerCase())
      ).map((p, i) => ({ _id: `seed-${i}`, ...p })) as any;
    }

    return NextResponse.json({ products });
  } catch (err) {
    console.error("Products fetch error:", err);
    // Degrade gracefully to static seed data if MongoDB isn't reachable
    const q = req.nextUrl.searchParams.get("q")?.trim().toLowerCase() ?? "";
    const products = (q ? PRODUCT_SEED.filter((p) => p.name.toLowerCase().includes(q)) : PRODUCT_SEED).map(
      (p, i) => ({ _id: `seed-${i}`, ...p })
    );
    return NextResponse.json({ products });
  }
}
