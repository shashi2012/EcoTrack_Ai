// Simple, transparent carbon footprint math. All factors are kg CO2 per unit,
// kept intentionally easy to read and tweak — accuracy is secondary to clarity
// for a hackathon-friendly build.

export const TRANSPORT_OPTIONS = [
  "Walking",
  "Bicycle",
  "Motorcycle",
  "Car",
  "Bus",
  "Train",
  "Flight",
] as const;

export type TransportType = (typeof TRANSPORT_OPTIONS)[number];

// kg CO2 emitted per km travelled
export const TRANSPORT_FACTORS: Record<TransportType, number> = {
  Walking: 0,
  Bicycle: 0,
  Motorcycle: 0.1,
  Car: 0.2,
  Bus: 0.08,
  Train: 0.04,
  Flight: 0.25,
};

export const FOOD_OPTIONS = ["Vegan", "Vegetarian", "Non Vegetarian"] as const;
export type FoodType = (typeof FOOD_OPTIONS)[number];

// kg CO2 per day
export const FOOD_FACTORS: Record<FoodType, number> = {
  Vegan: 2,
  Vegetarian: 4,
  "Non Vegetarian": 8,
};

export const ELECTRICITY_FACTOR = 0.85; // kg CO2 per unit (kWh) per month
export const WATER_FACTOR = 0.002; // kg CO2 per litre per day

export interface CarbonInput {
  transportType: TransportType;
  distanceKm: number;
  foodType: FoodType;
  electricityUnits: number;
  waterLitres: number;
}

export interface CarbonBreakdown {
  transport: number;
  food: number;
  electricity: number;
  water: number;
  total: number;
}

export function calculateFootprint(input: CarbonInput): CarbonBreakdown {
  const transport = TRANSPORT_FACTORS[input.transportType] * input.distanceKm;
  const food = FOOD_FACTORS[input.foodType];
  const electricity = ELECTRICITY_FACTOR * input.electricityUnits;
  const water = WATER_FACTOR * input.waterLitres;

  const total = transport + food + electricity + water;

  return {
    transport: round(transport),
    food: round(food),
    electricity: round(electricity),
    water: round(water),
    total: round(total),
  };
}

function round(n: number) {
  return Math.round(n * 100) / 100;
}

// --- Eco Score -------------------------------------------------------------
// Translate a daily footprint (kg CO2/day) into a 0-100 score. Lower
// footprint -> higher score. Tuned so an average daily footprint (~12kg)
// lands around the "Needs Improvement" / "Sustainable" boundary.

export function calculateEcoScore(dailyFootprintKg: number): number {
  const score = 100 - dailyFootprintKg * 4;
  return Math.max(0, Math.min(100, Math.round(score)));
}

export type EcoBadge = "Eco Hero" | "Sustainable" | "Needs Improvement" | "High Impact";

export function getEcoBadge(score: number): EcoBadge {
  if (score >= 90) return "Eco Hero";
  if (score >= 70) return "Sustainable";
  if (score >= 40) return "Needs Improvement";
  return "High Impact";
}

export const ECO_BADGE_STYLES: Record<
  EcoBadge,
  { color: string; bg: string; description: string }
> = {
  "Eco Hero": {
    color: "text-lichen",
    bg: "bg-lichen/15",
    description: "You're living lightly on the planet. Keep setting the example.",
  },
  Sustainable: {
    color: "text-moss-light",
    bg: "bg-moss/15",
    description: "Solid habits. A few tweaks and you'll reach Eco Hero status.",
  },
  "Needs Improvement": {
    color: "text-clay-light",
    bg: "bg-clay/15",
    description: "There's real room to cut your footprint — small swaps add up.",
  },
  "High Impact": {
    color: "text-clay",
    bg: "bg-clay/20",
    description: "Your footprint is high. Start with one change today.",
  },
};
