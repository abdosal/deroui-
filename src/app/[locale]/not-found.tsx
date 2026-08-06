import { ArrowLeft, CarFront } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() { const t = await getTranslations("NotFound"); return <main id="main-content" className="not-found"><CarFront aria-hidden="true" /><p>404</p><h1>{t("title")}</h1><span>{t("description")}</span><Link className="button button--primary" href="/"><ArrowLeft aria-hidden="true" size={18} />{t("home")}</Link></main>; }
