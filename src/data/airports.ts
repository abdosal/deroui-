import { media } from "@/data/media";
import type { AppLocale } from "@/i18n/routing";
import type { Airport } from "@/types/airport";

const genericAirportImage = media.hero.airportArrival;

const localizedAirportLabels: Record<string, Record<AppLocale, { city: string; name: string }>> = {
  cmn: {
    fr: { city: "Casablanca", name: "Aéroport Mohammed V de Casablanca" },
    en: { city: "Casablanca", name: "Casablanca Mohammed V Airport" },
    ar: { city: "الدار البيضاء", name: "مطار محمد الخامس بالدار البيضاء" },
  },
  rak: {
    fr: { city: "Marrakech", name: "Aéroport Marrakech-Ménara" },
    en: { city: "Marrakesh", name: "Marrakesh Menara Airport" },
    ar: { city: "مراكش", name: "مطار مراكش المنارة" },
  },
  aga: {
    fr: { city: "Agadir", name: "Aéroport Agadir-Al Massira" },
    en: { city: "Agadir", name: "Agadir Al Massira Airport" },
    ar: { city: "أكادير", name: "مطار أكادير المسيرة" },
  },
  tng: {
    fr: { city: "Tanger", name: "Aéroport Tanger-Ibn Battouta" },
    en: { city: "Tangier", name: "Tangier Ibn Battouta Airport" },
    ar: { city: "طنجة", name: "مطار طنجة ابن بطوطة" },
  },
  rba: {
    fr: { city: "Rabat", name: "Aéroport Rabat-Salé" },
    en: { city: "Rabat", name: "Rabat-Salé Airport" },
    ar: { city: "الرباط", name: "مطار الرباط سلا" },
  },
  fez: {
    fr: { city: "Fès", name: "Aéroport Fès-Saïss" },
    en: { city: "Fez", name: "Fez-Saïss Airport" },
    ar: { city: "فاس", name: "مطار فاس سايس" },
  },
};

export const airports: Airport[] = [
  ["cmn", "CMN", "casablanca-mohammed-v", "Casablanca", "Casablanca Mohammed V", genericAirportImage],
  ["rak", "RAK", "marrakech-menara", "Marrakech", "Marrakech Menara", media.airports.marrakech],
  ["aga", "AGA", "agadir-al-massira", "Agadir", "Agadir Al Massira", genericAirportImage],
  ["tng", "TNG", "tanger-ibn-battouta", "Tanger", "Tanger Ibn Battouta", genericAirportImage],
  ["rba", "RBA", "rabat-sale", "Rabat", "Rabat-Salé", genericAirportImage],
  ["fez", "FEZ", "fes-saiss", "Fès", "Fès-Saïs", genericAirportImage],
].map(([id, code, slug, city, name, image]) => ({
  id,
  code,
  slug,
  city,
  name,
  image,
  descriptionKey: id,
  pickupInstructionsKey: "confirmedAfterRequest",
  deliveryAvailable: true,
  popularVehicleIds: ["citroen-c3", "renault-clio-5", "hyundai-creta"],
  faqKeys: ["meetingPoint", "flightDelay", "differentReturn"],
  seo: {
    title: `Location de voiture — Aéroport ${name}`,
    description: `Envoyez une demande de livraison ou de récupération de véhicule à l’aéroport ${name} avec LEONARDCARS.`,
  },
})) satisfies Airport[];

export function getAirportBySlug(slug: string) {
  return airports.find((airport) => airport.slug === slug);
}

export function getLocalizedAirportLabel(airport: Airport, locale: string) {
  const safeLocale: AppLocale = locale === "en" || locale === "ar" ? locale : "fr";
  return localizedAirportLabels[airport.id]?.[safeLocale] ?? { city: airport.city, name: airport.name };
}
