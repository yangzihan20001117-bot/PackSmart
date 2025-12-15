export enum TravelIntensity {
  RELAXED = "Relaxed / Vacation",
  STANDARD = "Standard / Sightseeing",
  INTENSE = "Special Forces / Tight Schedule",
  LIGHT = "Minimalist / Backpacking"
}

export interface TravelDetails {
  destination: string;
  startDate: string;
  endDate: string;
  intensity: TravelIntensity;
  specialConditions: string; // e.g., "Traveling with baby", "Need to work remotely"
}

export interface PackingItem {
  id: string;
  name: string;
  checked: boolean;
}

export interface PackingCategory {
  id: string;
  name: string;
  items: PackingItem[];
}

export interface PackingData {
  weatherSummary: string;
  categories: PackingCategory[];
}
