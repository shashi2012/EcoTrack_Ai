/**
 * Seed the `products` collection with sample data.
 * Run with: npm run seed
 */
import "dotenv/config";
import mongoose from "mongoose";
import Product from "../models/Product";
import { PRODUCT_SEED } from "../lib/product-seed";

async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("Missing MONGODB_URI in your environment (.env.local).");
    process.exit(1);
  }

  console.log("Connecting to MongoDB...");
  await mongoose.connect(uri);

  console.log("Clearing existing products...");
  await Product.deleteMany({});

  console.log(`Inserting ${PRODUCT_SEED.length} products...`);
  await Product.insertMany(PRODUCT_SEED);

  console.log("✅ Seed complete.");
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
