"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown, MessageCircle } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { airports, getLocalizedAirportLabel } from "@/data/airports";
import { vehicles } from "@/data/vehicles";
import { createRequestReference, createWhatsAppBookingUrl } from "@/lib/whatsapp";
import type { BookingRequest } from "@/types/booking";

export function ReservationForm() {
  const t = useTranslations("Reservation");
  const locale = useLocale();
  const params = useSearchParams();
  const initialVehicle = params.get("vehicle") ?? "";
  const today = new Date().toISOString().slice(0, 10);

  const schema = useMemo(
    () =>
      z
        .object({
          pickupLocation: z.string().min(1, t("errors.required")).max(160),
          returnLocation: z.string().max(160).optional(),
          pickupDate: z.string().min(1, t("errors.required")),
          pickupTime: z.string().min(1, t("errors.required")),
          returnDate: z.string().min(1, t("errors.required")),
          returnTime: z.string().min(1, t("errors.required")),
          flightNumber: z.string().max(30).optional(),
          vehicleId: z.string().min(1, t("errors.required")),
          customerName: z.string().trim().min(2, t("errors.name")).max(80, t("errors.messageLength")),
          customerEmail: z.email(t("errors.email")).max(254, t("errors.messageLength")),
          customerPhone: z.string().trim().min(7, t("errors.phone")).max(30, t("errors.phone")),
          country: z.string().trim().min(2, t("errors.required")).max(80, t("errors.messageLength")),
          company: z.string().trim().max(120, t("errors.messageLength")).optional(),
          message: z.string().trim().max(1_200, t("errors.messageLength")).optional(),
          acceptTerms: z.boolean().refine(Boolean, t("errors.terms")),
          acceptPrivacy: z.boolean().refine(Boolean, t("errors.privacy")),
          acceptContact: z.boolean().refine(Boolean, t("errors.contact")),
        })
        .refine((values) => values.pickupDate >= today, {
          path: ["pickupDate"],
          message: t("errors.pickupNotPast"),
        })
        .refine(
          (values) =>
            new Date(`${values.returnDate}T${values.returnTime}`) >
            new Date(`${values.pickupDate}T${values.pickupTime}`),
          { path: ["returnDate"], message: t("errors.returnAfterPickup") },
        ),
    [t, today],
  );

  type Values = z.infer<typeof schema>;
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      vehicleId: initialVehicle,
      acceptTerms: false,
      acceptPrivacy: false,
      acceptContact: false,
    },
  });

  function onSubmit(values: Values) {
    const vehicle = vehicles.find((item) => item.id === values.vehicleId);
    const request: BookingRequest = {
      reference: createRequestReference(),
      customerName: values.customerName,
      customerEmail: values.customerEmail,
      customerPhone: values.customerPhone,
      country: values.country,
      company: values.company,
      pickupLocation: values.pickupLocation,
      returnLocation: values.returnLocation || values.pickupLocation,
      pickupDate: values.pickupDate,
      pickupTime: values.pickupTime,
      returnDate: values.returnDate,
      returnTime: values.returnTime,
      flightNumber: values.flightNumber,
      vehicleLabel: vehicle?.name ?? values.vehicleId,
      message: values.message,
      locale,
      submittedAt: new Date().toISOString(),
    };
    const url = createWhatsAppBookingUrl(request);
    const popup = window.open(url, "_blank");
    if (popup) popup.opener = null;
    else window.location.assign(url);
  }

  const fieldError = (name: keyof Values) =>
    errors[name]?.message ? <span className="field-error" role="alert">{String(errors[name]?.message)}</span> : null;

  return (
    <form className="reservation-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <fieldset>
        <legend><span>01</span>{t("steps.trip")}</legend>
        <div className="form-grid">
          <label className="field"><span>{t("fields.pickupAirport")}</span><span className="field__control"><select {...register("pickupLocation")} defaultValue=""><option value="">{t("placeholders.airport")}</option>{airports.map((airport) => { const label = getLocalizedAirportLabel(airport, locale); return <option key={airport.id} value={`${airport.code} — ${label.name}`}>{airport.code} — {label.city}</option>; })}</select><ChevronDown aria-hidden="true" size={16} /></span>{fieldError("pickupLocation")}</label>
          <label className="field"><span>{t("fields.returnAirport")}</span><span className="field__control"><select {...register("returnLocation")} defaultValue=""><option value="">{t("placeholders.sameAirport")}</option>{airports.map((airport) => { const label = getLocalizedAirportLabel(airport, locale); return <option key={airport.id} value={`${airport.code} — ${label.name}`}>{airport.code} — {label.city}</option>; })}</select><ChevronDown aria-hidden="true" size={16} /></span></label>
          <label className="field"><span>{t("fields.pickupDate")}</span><span className="field__control"><input type="date" min={today} {...register("pickupDate")} /></span>{fieldError("pickupDate")}</label>
          <label className="field"><span>{t("fields.pickupTime")}</span><span className="field__control"><input type="time" {...register("pickupTime")} defaultValue="10:00" /></span>{fieldError("pickupTime")}</label>
          <label className="field"><span>{t("fields.returnDate")}</span><span className="field__control"><input type="date" min={today} {...register("returnDate")} /></span>{fieldError("returnDate")}</label>
          <label className="field"><span>{t("fields.returnTime")}</span><span className="field__control"><input type="time" {...register("returnTime")} defaultValue="10:00" /></span>{fieldError("returnTime")}</label>
          <label className="field form-grid__wide"><span>{t("fields.flightNumber")}</span><span className="field__control"><input type="text" {...register("flightNumber")} maxLength={30} placeholder={t("placeholders.optional")} /></span></label>
        </div>
      </fieldset>
      <fieldset><legend><span>02</span>{t("steps.vehicle")}</legend><label className="field"><span>{t("fields.vehicle")}</span><span className="field__control"><select {...register("vehicleId")} defaultValue={initialVehicle}><option value="">{t("placeholders.vehicle")}</option>{vehicles.map((vehicle) => <option key={vehicle.id} value={vehicle.id}>{vehicle.name} — {t("priceOnRequest")}</option>)}</select><ChevronDown aria-hidden="true" size={16} /></span>{fieldError("vehicleId")}</label></fieldset>
      <fieldset>
        <legend><span>03</span>{t("steps.customer")}</legend>
        <div className="form-grid">
          <label className="field"><span>{t("fields.name")}</span><span className="field__control"><input type="text" maxLength={80} autoComplete="name" {...register("customerName")} /></span>{fieldError("customerName")}</label>
          <label className="field"><span>{t("fields.email")}</span><span className="field__control"><input type="email" maxLength={254} autoComplete="email" {...register("customerEmail")} /></span>{fieldError("customerEmail")}</label>
          <label className="field"><span>{t("fields.phone")}</span><span className="field__control"><input type="tel" maxLength={30} autoComplete="tel" {...register("customerPhone")} /></span>{fieldError("customerPhone")}</label>
          <label className="field"><span>{t("fields.country")}</span><span className="field__control"><input type="text" maxLength={80} autoComplete="country-name" {...register("country")} /></span>{fieldError("country")}</label>
          <label className="field"><span>{t("fields.company")}</span><span className="field__control"><input type="text" maxLength={120} autoComplete="organization" {...register("company")} placeholder={t("placeholders.optional")} /></span></label>
          <label className="field form-grid__wide"><span>{t("fields.message")}</span><span className="field__control field__control--textarea"><textarea rows={4} maxLength={1_200} {...register("message")} /></span>{fieldError("message")}</label>
        </div>
      </fieldset>
      <fieldset>
        <legend><span>04</span>{t("steps.consent")}</legend>
        <div className="consent-list">
          <label className="check-control"><input type="checkbox" {...register("acceptTerms")} /><span>{t("consent.terms")}</span></label>{fieldError("acceptTerms")}
          <label className="check-control"><input type="checkbox" {...register("acceptPrivacy")} /><span>{t("consent.privacy")}</span></label>{fieldError("acceptPrivacy")}
          <label className="check-control"><input type="checkbox" {...register("acceptContact")} /><span>{t("consent.contact")}</span></label>{fieldError("acceptContact")}
        </div>
      </fieldset>
      <Button className="reservation-form__submit" type="submit" disabled={isSubmitting}><MessageCircle aria-hidden="true" size={18} />{t("submit")}</Button>
      <p className="form-note">{t("notFinalConfirmation")}</p>
    </form>
  );
}
