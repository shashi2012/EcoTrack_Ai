import mongoose, { Schema, models, model } from "mongoose";

export interface IUser {
  clerkId: string;
  email: string;
  name?: string;
  imageUrl?: string;
  points: number;
  streak: number;
  lastChallengeDate?: Date;
  createdAt: Date;
}

const UserSchema = new Schema<IUser>({
  clerkId: { type: String, required: true, unique: true, index: true },
  email: { type: String, required: true },
  name: { type: String },
  imageUrl: { type: String },
  points: { type: Number, default: 0 },
  streak: { type: Number, default: 0 },
  lastChallengeDate: { type: Date },
  createdAt: { type: Date, default: Date.now },
});

export default models.User || model<IUser>("User", UserSchema);
