export const BRAND = {
  name: "LEONARDCARS",
  logoPath: "/images/brand/leonardcars-logo-horizontal.png",
  compactLogoPath: "/images/brand/leonardcars-logo-icon.png",
} as const;

function getOfficialSiteUrl(value = process.env.NEXT_PUBLIC_SITE_URL) {
  if (!value) return null;
  try {
    const url = new URL(value.trim());
    if (!['http:', 'https:'].includes(url.protocol) || ["localhost", "127.0.0.1"].includes(url.hostname)) {
      return null;
    }
    return url.toString().replace(/\/$/, "");
  } catch {
    return null;
  }
}

const officialSiteUrl = getOfficialSiteUrl();

export const SITE_CONFIG = {
  officialSiteUrl,
  hasOfficialSiteUrl: Boolean(officialSiteUrl),
  temporaryDescription:
    "Location de voiture avec livraison et récupération dans les aéroports du Maroc.",
} as const;

export const ASSET_SUMMARY = {
  totalImages: 17,
  logos: 2,
  cutoutVehicles: 0,
  imagesWithBackground: 17,
  formats: ["PNG"],
} as const;
