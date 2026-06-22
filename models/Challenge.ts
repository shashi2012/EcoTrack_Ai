import { Schema, models, model } from "mongoose";

export interface IChallenge {
  clerkId: string;
  challengeId: string;
  title: string;
  points: number;
  carbonSavedKg: number;
  waterSavedLitres: number;
  completedAt: Date;
}

const ChallengeSchema = new Schema<IChallenge>({
  clerkId: { type: String, required: true, index: true },
  challengeId: { type: String, required: true },
  title: { type: String, required: true },
  points: { type: Number, required: true },
  carbonSavedKg: { type: Number, default: 0 },
  waterSavedLitres: { type: Number, default: 0 },
  completedAt: { type: Date, default: Date.now },
});

// Prevent completing the exact same challenge twice on the same calendar day
ChallengeSchema.index({ clerkId: 1, challengeId: 1, completedAt: 1 });

export default models.Challenge || model<IChallenge>("Challenge", ChallengeSchema);
