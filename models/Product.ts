import { Schema, models, model } from "mongoose";

export interface IProduct {
  name: string;
  category: string;
  carbonFootprint: number; // kg CO2
  impact: string[]; // e.g. ["Mining", "Manufacturing", "Transportation"]
  equivalentKm: number; // equivalent car-travel km, for comparison
}

const ProductSchema = new Schema<IProduct>({
  name: { type: String, required: true, index: true },
  category: { type: String, required: true },
  carbonFootprint: { type: Number, required: true },
  impact: { type: [String], default: [] },
  equivalentKm: { type: Number, required: true },
});

export default models.Product || model<IProduct>("Product", ProductSchema);
