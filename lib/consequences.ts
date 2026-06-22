// Maps high-impact activities to plain-language environmental consequences.
// Used on the calculator results screen to turn a number into understanding.

export interface Consequence {
  trigger: string;
  ledTo: string[];
  severity: "low" | "moderate" | "high";
}

export function getConsequences(input: {
  transportType: string;
  distanceKm: number;
  electricityUnits: number;
  waterLitres: number;
  foodType: string;
}): Consequence[] {
  const consequences: Consequence[] = [];

  const highCarbonTransport = ["Car", "Motorcycle", "Flight"];
  if (highCarbonTransport.includes(input.transportType) && input.distanceKm > 0) {
    consequences.push({
      trigger: `${input.transportType} Usage`,
      ledTo: ["Air Pollution", "Global Warming", "Heat Waves"],
      severity: input.distanceKm > 50 ? "high" : "moderate",
    });
  }

  if (input.waterLitres > 150) {
    consequences.push({
      trigger: "Excess Water Usage",
      ledTo: ["Groundwater Depletion", "Drought", "Water Scarcity"],
      severity: input.waterLitres > 250 ? "high" : "moderate",
    });
  }

  if (input.electricityUnits > 250) {
    consequences.push({
      trigger: "High Electricity Consumption",
      ledTo: ["Fossil Fuel Dependence", "Carbon Emissions", "Climate Change"],
      severity: input.electricityUnits > 400 ? "high" : "moderate",
    });
  }

  if (input.foodType === "Non Vegetarian") {
    consequences.push({
      trigger: "Meat-Heavy Diet",
      ledTo: ["Deforestation", "Methane Emissions", "Biodiversity Loss"],
      severity: "moderate",
    });
  }

  if (consequences.length === 0) {
    consequences.push({
      trigger: "Low-Impact Lifestyle",
      ledTo: ["Reduced Emissions", "Resource Conservation", "Healthier Ecosystems"],
      severity: "low",
    });
  }

  return consequences;
}
