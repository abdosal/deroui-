import { VehicleCard } from "@/components/vehicles/vehicle-card";
import type { Vehicle } from "@/types/vehicle";

export function VehicleGrid({ vehicles }: { vehicles: Vehicle[] }) {
  return <div className="vehicle-grid">{vehicles.map((vehicle) => <VehicleCard key={vehicle.id} vehicle={vehicle} />)}</div>;
}
