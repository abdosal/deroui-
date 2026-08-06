"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { MessageCircle } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { createContactWhatsAppUrl } from "@/lib/whatsapp";

export function ContactForm() {
  const t = useTranslations("Contact.form");
  const locale = useLocale();
  const [opened, setOpened] = useState(false);
  const schema = useMemo(
    () =>
      z.object({
        name: z.string().trim().min(2, t("errors.required")).max(80, t("errors.tooLong")),
        email: z.email(t("errors.email")).max(254, t("errors.tooLong")),
        phone: z.string().trim().max(30, t("errors.tooLong")).optional(),
        subject: z.string().trim().min(2, t("errors.required")).max(120, t("errors.tooLong")),
        message: z.string().trim().min(10, t("errors.message")).max(2_000, t("errors.tooLong")),
      }),
    [t],
  );
  type Values = z.infer<typeof schema>;
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema) });

  function onSubmit(values: Values) {
    const url = createContactWhatsAppUrl({ ...values, locale });
    const popup = window.open(url, "_blank");
    if (popup) popup.opener = null;
    else window.location.assign(url);
    setOpened(true);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="form-grid">
        <label className="field">
          <span>{t("name")}</span>
          <span className="field__control"><input {...register("name")} maxLength={80} autoComplete="name" /></span>
          {errors.name ? <span className="field-error">{errors.name.message}</span> : null}
        </label>
        <label className="field">
          <span>{t("email")}</span>
          <span className="field__control"><input type="email" {...register("email")} maxLength={254} autoComplete="email" /></span>
          {errors.email ? <span className="field-error">{errors.email.message}</span> : null}
        </label>
        <label className="field">
          <span>{t("phone")}</span>
          <span className="field__control"><input type="tel" {...register("phone")} maxLength={30} autoComplete="tel" /></span>
        </label>
        <label className="field">
          <span>{t("subject")}</span>
          <span className="field__control"><input {...register("subject")} maxLength={120} /></span>
          {errors.subject ? <span className="field-error">{errors.subject.message}</span> : null}
        </label>
        <label className="field form-grid__wide">
          <span>{t("message")}</span>
          <span className="field__control field__control--textarea"><textarea rows={6} {...register("message")} maxLength={2_000} /></span>
          {errors.message ? <span className="field-error">{errors.message.message}</span> : null}
        </label>
      </div>
      {opened ? <p className="contact-form__status contact-form__status--success" role="status">{t("status.success")}</p> : null}
      <Button type="submit" disabled={isSubmitting}>
        <MessageCircle aria-hidden="true" />{t("submit")}
      </Button>
    </form>
  );
}
