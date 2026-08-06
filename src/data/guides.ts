import { media } from "@/data/media";

export const guides = [
  {
    id: "documents",
    slug: "documents-location-voiture-maroc",
    image: media.guides.documents,
    updatedAt: "2026-07-27",
  },
  {
    id: "casablancaAirport",
    slug: "recuperer-voiture-aeroport-casablanca",
    image: media.guides.casablancaAirport,
    updatedAt: "2026-07-27",
  },
  {
    id: "transmission",
    slug: "voiture-automatique-ou-manuelle-maroc",
    image: media.guides.transmission,
    updatedAt: "2026-07-27",
  },
] as const;

export function getGuideBySlug(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}
