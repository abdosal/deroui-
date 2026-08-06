import { publicContact } from "@/data/contact";
import type { BookingSummary } from "@/types/booking";

type AppLanguage = "fr" | "en" | "ar";

const bookingCopy = {
  fr: {
    intro: "Bonjour LEONARDCARS, je souhaite envoyer une demande de location.",
    reference: "Référence", name: "Nom", email: "Email", phone: "Téléphone",
    country: "Pays", company: "Entreprise", vehicle: "Véhicule", pickup: "Départ",
    pickupDate: "Date et heure de départ", return: "Retour",
    returnDate: "Date et heure de retour", flight: "Vol", message: "Message", at: "à",
    outro: "Merci de vérifier la disponibilité et de m’indiquer les prochaines étapes.",
  },
  en: {
    intro: "Hello LEONARDCARS, I would like to send a rental request.",
    reference: "Reference", name: "Name", email: "Email", phone: "Phone",
    country: "Country", company: "Company", vehicle: "Vehicle", pickup: "Pick-up",
    pickupDate: "Pick-up date and time", return: "Return",
    returnDate: "Return date and time", flight: "Flight", message: "Message", at: "at",
    outro: "Please check availability and let me know the next steps.",
  },
  ar: {
    intro: "مرحباً LEONARDCARS، أود إرسال طلب كراء سيارة.",
    reference: "المرجع", name: "الاسم", email: "البريد الإلكتروني", phone: "الهاتف",
    country: "البلد", company: "الشركة", vehicle: "السيارة", pickup: "الاستلام",
    pickupDate: "تاريخ ووقت الاستلام", return: "الإرجاع",
    returnDate: "تاريخ ووقت الإرجاع", flight: "الرحلة", message: "الرسالة", at: "على الساعة",
    outro: "يرجى التحقق من التوفر وإخباري بالخطوات التالية.",
  },
} as const;

const contactCopy = {
  fr: { intro: "Bonjour LEONARDCARS, je vous contacte depuis le site.", name: "Nom", email: "Email", phone: "Téléphone", subject: "Objet", message: "Message" },
  en: { intro: "Hello LEONARDCARS, I am contacting you from the website.", name: "Name", email: "Email", phone: "Phone", subject: "Subject", message: "Message" },
  ar: { intro: "مرحباً LEONARDCARS، أتواصل معكم عبر الموقع.", name: "الاسم", email: "البريد الإلكتروني", phone: "الهاتف", subject: "الموضوع", message: "الرسالة" },
} as const;

const searchCopy = {
  fr: { intro: "Bonjour LEONARDCARS, voici les informations de mon trajet.", pickup: "Aéroport de départ", pickupDate: "Date et heure de départ", return: "Aéroport de retour", returnDate: "Date et heure de retour", category: "Catégorie souhaitée", at: "à" },
  en: { intro: "Hello LEONARDCARS, here are my journey details.", pickup: "Pick-up airport", pickupDate: "Pick-up date and time", return: "Return airport", returnDate: "Return date and time", category: "Preferred category", at: "at" },
  ar: { intro: "مرحباً LEONARDCARS، هذه معلومات رحلتي.", pickup: "مطار الاستلام", pickupDate: "تاريخ ووقت الاستلام", return: "مطار الإرجاع", returnDate: "تاريخ ووقت الإرجاع", category: "الفئة المطلوبة", at: "على الساعة" },
} as const;

function safeLocale(locale?: string): AppLanguage {
  return locale === "en" || locale === "ar" ? locale : "fr";
}

export function normalizeWhatsAppNumber(value: string) {
  return value.replace(/\D/g, "");
}

export function createWhatsAppUrl(message: string) {
  return `${publicContact.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function formatBookingSummary(summary: BookingSummary) {
  const copy = bookingCopy[safeLocale(summary.locale)];
  const withTime = (date: string, time?: string) => `${date}${time ? ` ${copy.at} ${time}` : ""}`;
  return [
    copy.intro,
    summary.reference ? `${copy.reference} : ${summary.reference}` : "",
    summary.customerName ? `${copy.name} : ${summary.customerName}` : "",
    summary.customerEmail ? `${copy.email} : ${summary.customerEmail}` : "",
    summary.customerPhone ? `${copy.phone} : ${summary.customerPhone}` : "",
    summary.country ? `${copy.country} : ${summary.country}` : "",
    summary.company ? `${copy.company} : ${summary.company}` : "",
    summary.vehicleLabel ? `${copy.vehicle} : ${summary.vehicleLabel}` : "",
    `${copy.pickup} : ${summary.pickupLocation}`,
    `${copy.pickupDate} : ${withTime(summary.pickupDate, summary.pickupTime)}`,
    summary.returnLocation ? `${copy.return} : ${summary.returnLocation}` : "",
    summary.returnDate ? `${copy.returnDate} : ${withTime(summary.returnDate, summary.returnTime)}` : "",
    summary.flightNumber ? `${copy.flight} : ${summary.flightNumber}` : "",
    summary.message ? `${copy.message} : ${summary.message}` : "",
    copy.outro,
  ].filter(Boolean).join("\n");
}

export function createWhatsAppBookingUrl(summary: BookingSummary) {
  return createWhatsAppUrl(formatBookingSummary(summary));
}

export function createContactWhatsAppUrl(values: { name: string; email: string; phone?: string; subject: string; message: string; locale: string }) {
  const copy = contactCopy[safeLocale(values.locale)];
  return createWhatsAppUrl([
    copy.intro,
    `${copy.name} : ${values.name}`,
    `${copy.email} : ${values.email}`,
    values.phone ? `${copy.phone} : ${values.phone}` : "",
    `${copy.subject} : ${values.subject}`,
    `${copy.message} : ${values.message}`,
  ].filter(Boolean).join("\n"));
}

export function createSearchWhatsAppUrl(values: { pickup: string; pickupDate: string; pickupTime: string; returnAirport: string; returnDate: string; returnTime: string; category?: string; locale: string }) {
  const copy = searchCopy[safeLocale(values.locale)];
  return createWhatsAppUrl([
    copy.intro,
    `${copy.pickup} : ${values.pickup}`,
    `${copy.pickupDate} : ${values.pickupDate} ${copy.at} ${values.pickupTime}`,
    `${copy.return} : ${values.returnAirport || values.pickup}`,
    `${copy.returnDate} : ${values.returnDate} ${copy.at} ${values.returnTime}`,
    values.category ? `${copy.category} : ${values.category}` : "",
  ].filter(Boolean).join("\n"));
}

export function createRequestReference(now = new Date()) {
  const date = now.toISOString().slice(0, 10).replaceAll("-", "");
  const random = crypto.randomUUID().slice(0, 8).toUpperCase();
  return `LC-${date}-${random}`;
}
