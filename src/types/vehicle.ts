export type VehicleTransmission = "manual" | "automatic";
export type VehicleFuel = "petrol" | "diesel" | "hybrid" | "electric";
export type VehicleCategory =
  | "economique"
  | "citadine"
  | "automatique"
  | "suv-4x4"
  | "familiale"
  | "premium";

export type VehicleSeo = {
  title: string;
  description: string;
};

export type Vehicle = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  model: string;
  category: VehicleCategory;
  transmission?: VehicleTransmission;
  fuel?: VehicleFuel;
  seats: number;
  luggage?: number;
  doors: number;
  airConditioning?: boolean;
  pricePerDay?: number;
  currency?: string;
  featured: boolean;
  images: string[];
  plateOverlay?: {
    left: number;
    top: number;
    width: number;
    rotate?: number;
  };
  seo: VehicleSeo;
};
