import {
  VIETNAM_DESTINATIONS,
  type VietnamDestination,
} from "./destinations";

export type PlannerDestinationOption = {
  id: VietnamDestination["id"];
  country_code: VietnamDestination["country_code"];
  province: VietnamDestination["province"];
  city: VietnamDestination["city"];
  label: VietnamDestination["label"];
};

export function getPlannerDestinationOptions(): PlannerDestinationOption[] {
  return VIETNAM_DESTINATIONS.map((destination) => ({
    id: destination.id,
    country_code: destination.country_code,
    province: destination.province,
    city: destination.city,
    label: destination.label,
  }));
}
