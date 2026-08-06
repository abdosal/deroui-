import type { MetadataRoute } from "next";

import { airports } from "@/data/airports";
import { guides } from "@/data/guides";
import { vehicles } from "@/data/vehicles";
import { routing } from "@/i18n/routing";
import { SITE_CONFIG } from "@/lib/constants";

const staticPaths = ["", "voitures", "aeroports", "services", "services/entreprises", "services/location-longue-duree", "services/livraison-aeroport", "comment-ca-marche", "a-propos", "faq", "contact", "reservation", "guides", "conditions-location", "politique-confidentialite"];

export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_CONFIG.officialSiteUrl) return [];
  const baseUrl = SITE_CONFIG.officialSiteUrl;
  const contentPaths = [...staticPaths, ...vehicles.map((vehicle) => `voitures/${vehicle.slug}`), ...airports.map((airport) => `aeroports/${airport.slug}`), ...guides.map((guide) => `guides/${guide.slug}`)];
  return contentPaths.flatMap((path) => routing.locales.map((locale) => {
    const suffix = path ? `/${path}` : "";
    return { url: `${baseUrl}/${locale}${suffix}`, lastModified: new Date(), changeFrequency: path.startsWith("guides/") ? "monthly" as const : "weekly" as const, priority: path === "" ? 1 : path.includes("/") ? 0.7 : 0.85, alternates: { languages: Object.fromEntries(routing.locales.map((alternate) => [alternate, `${baseUrl}/${alternate}${suffix}`])) } };
  }));
}
