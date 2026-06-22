import { Schema, models, model } from "mongoose";

export interface IActivity {
  clerkId: string;
  transportType: string;
  distanceKm: number;
  foodType: string;
  electricityUnits: number;
  waterLitres: number;
  transportFootprint: number;
  foodFootprint: number;
  electricityFootprint: number;
  waterFootprint: number;
  totalFootprint: number;
  ecoScore: number;
  createdAt: Date;
}

const ActivitySchema = new Schema<IActivity>({
  clerkId: { type: String, required: true, index: true },
  transportType: { type: String, required: true },
  distanceKm: { type: Number, required: true },
  foodType: { type: String, required: true },
  electricityUnits: { type: Number, required: true },
  waterLitres: { type: Number, required: true },
  transportFootprint: { type: Number, required: true },
  foodFootprint: { type: Number, required: true },
  electricityFootprint: { type: Number, required: true },
  waterFootprint: { type: Number, required: true },
  totalFootprint: { type: Number, required: true },
  ecoScore: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default models.Activity || model<IActivity>("Activity", ActivitySchema);
