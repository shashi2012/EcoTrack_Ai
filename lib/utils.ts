import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatKg(n: number) {
  return `${n.toFixed(1)} kg`;
}
