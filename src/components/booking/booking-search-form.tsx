"use client";

import { CalendarDays, ChevronDown, Clock3, MapPin, MessageCircle } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { FormEvent, useState } from "react";

import { airports, getLocalizedAirportLabel } from "@/data/airports";
import { createSearchWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function BookingSearchForm() {
  const t = useTranslations("BookingSearch");
  const locale = useLocale();
  const [differentReturn, setDifferentReturn] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const pickupDate = String(formData.get("pickupDate") ?? "");
    const returnDate = String(formData.get("returnDate") ?? "");
    const pickup = String(formData.get("pickup") ?? "");

    if (!pickup) {
      setError(t("errors.requiredAirport"));
      return;
    }

    if (!pickupDate || !returnDate) {
      setError(t("errors.requiredDates"));
      return;
    }

    if (new Date(`${returnDate}T00:00:00`) <= new Date(`${pickupDate}T00:00:00`)) {
      setError(t("errors.returnAfterPickup"));
      return;
    }

    setError("");
    const url = createSearchWhatsAppUrl({
      pickup,
      pickupDate,
      pickupTime: String(formData.get("pickupTime") ?? ""),
      returnAirport: String(formData.get("returnAirport") ?? ""),
      returnDate,
      returnTime: String(formData.get("returnTime") ?? ""),
      category: String(formData.get("category") ?? ""),
      locale,
    });
    const popup = window.open(url, "_blank");
    if (popup) popup.opener = null;
    else window.location.assign(url);
  }

  const today = new Date().toISOString().slice(0, 10);

  return (
    <form id="booking-search" className={cn("booking-search", showOptions && "booking-search--options-open")} onSubmit={handleSubmit} noValidate>
      <div className="booking-search__grid">
        <label className="field field--airport">
          <span>{t("pickupAirport")}</span>
          <span className="field__control"><MapPin aria-hidden="true" size={18} /><select name="pickup" required defaultValue=""><option value="" disabled>{t("selectAirport")}</option>{airports.map((airport) => { const label = getLocalizedAirportLabel(airport, locale); return <option key={airport.id} value={`${airport.code} — ${label.name}`}>{airport.code} — {label.city}</option>; })}</select><ChevronDown aria-hidden="true" size={16} /></span>
        </label>
        <label className="field">
          <span>{t("pickupDate")}</span>
          <span className="field__control"><CalendarDays aria-hidden="true" size={18} /><input name="pickupDate" type="date" min={today} required /></span>
        </label>
        <label className="field field--time booking-search__advanced-field">
          <span>{t("pickupTime")}</span>
          <span className="field__control"><Clock3 aria-hidden="true" size={18} /><input name="pickupTime" type="time" defaultValue="10:00" required /></span>
        </label>
        <label className="field">
          <span>{t("returnDate")}</span>
          <span className="field__control"><CalendarDays aria-hidden="true" size={18} /><input name="returnDate" type="date" min={today} required /></span>
        </label>
        <label className="field field--time booking-search__advanced-field">
          <span>{t("returnTime")}</span>
          <span className="field__control"><Clock3 aria-hidden="true" size={18} /><input name="returnTime" type="time" defaultValue="10:00" required /></span>
        </label>
        <button className="button button--primary booking-search__submit" type="submit"><MessageCircle aria-hidden="true" size={18} />{t("search")}</button>
      </div>

      <div className="booking-search__options">
        <label className="check-control"><input type="checkbox" checked={differentReturn} onChange={(event) => setDifferentReturn(event.target.checked)} /><span>{t("differentReturn")}</span></label>
        <button type="button" className="text-action" aria-expanded={showOptions} aria-controls="booking-advanced-options" onClick={() => setShowOptions((value) => !value)}>{t("moreOptions")}<ChevronDown aria-hidden="true" size={17} /></button>
      </div>

      {differentReturn ? (
        <label className="field booking-search__extra">
          <span>{t("returnAirport")}</span>
          <span className="field__control"><MapPin aria-hidden="true" size={18} /><select name="returnAirport" defaultValue=""><option value="">{t("selectAirport")}</option>{airports.map((airport) => { const label = getLocalizedAirportLabel(airport, locale); return <option key={airport.id} value={`${airport.code} — ${label.name}`}>{airport.code} — {label.city}</option>; })}</select><ChevronDown aria-hidden="true" size={16} /></span>
        </label>
      ) : null}

      {showOptions ? (
        <div id="booking-advanced-options" className="booking-search__advanced-options"><label className="field booking-search__extra"><span>{t("vehicleCategory")}</span><span className="field__control"><select name="category" defaultValue=""><option value="">{t("optional")}</option><option value={t("categories.economy")}>{t("categories.economy")}</option><option value={t("categories.city")}>{t("categories.city")}</option><option value={t("categories.automatic")}>{t("categories.automatic")}</option><option value={t("categories.suv")}>{t("categories.suv")}</option></select><ChevronDown aria-hidden="true" size={16} /></span></label></div>
      ) : null}

      {error ? <p className="form-error" role="alert">{error}</p> : null}
    </form>
  );
}
