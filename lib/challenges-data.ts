export interface ChallengeDefinition {
  id: string;
  title: string;
  description: string;
  points: number;
  carbonSavedKg: number;
  waterSavedLitres: number;
  icon: "bike" | "droplet" | "ban" | "lightbulb" | "tree";
}

export const CHALLENGES: ChallengeDefinition[] = [
  {
    id: "cycle-instead-of-driving",
    title: "Cycle Instead of Driving",
    description: "Swap one car trip today for a bike ride. Even a single trip cuts real emissions.",
    points: 20,
    carbonSavedKg: 2.4,
    waterSavedLitres: 0,
    icon: "bike",
  },
  {
    id: "save-20-litres-water",
    title: "Save 20 Litres of Water",
    description: "Shorter showers, fixed drips, or a full load before you run the machine.",
    points: 15,
    carbonSavedKg: 0.04,
    waterSavedLitres: 20,
    icon: "droplet",
  },
  {
    id: "avoid-plastic-bottle",
    title: "Avoid a Plastic Bottle",
    description: "Reach for a reusable bottle instead of a single-use plastic one.",
    points: 10,
    carbonSavedKg: 0.08,
    waterSavedLitres: 0,
    icon: "ban",
  },
  {
    id: "switch-off-unused-lights",
    title: "Switch Off Unused Lights",
    description: "Walk through your space and turn off anything you don't actually need on.",
    points: 10,
    carbonSavedKg: 0.3,
    waterSavedLitres: 0,
    icon: "lightbulb",
  },
  {
    id: "plant-a-tree",
    title: "Plant a Tree",
    description: "One sapling, planted today, will absorb CO2 for decades to come.",
    points: 50,
    carbonSavedKg: 21,
    waterSavedLitres: 0,
    icon: "tree",
  },
];

export function getChallengeById(id: string) {
  return CHALLENGES.find((c) => c.id === id);
}
