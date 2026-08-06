import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { vehicleCategories } from "@/data/categories";
import { media } from "@/data/media";
import { Link } from "@/i18n/navigation";

const categoryImages = media.vehicles;

export async function CategoriesSection() {
  const t = await getTranslations("Home.categories");
  return (
    <section className="section section--soft categories-section"><Container><SectionHeading eyebrow={t("eyebrow")} title={t("title")} description={t("description")} /><div className="categories-grid">{vehicleCategories.map((category, index) => {
      const image = categoryImages[category.imageKey];
      return <Link key={category.id} href={`/voitures?category=${category.id}`} className={`category-tile category-tile--${index + 1}`}><Image src={image} alt={t("imageAlt", { category: t(category.labelKey) })} fill sizes={index === 0 ? "(max-width: 767px) 100vw, 50vw" : "(max-width: 767px) 100vw, 25vw"} /><span className="category-tile__shade" /><span className="category-tile__content"><strong>{t(category.labelKey)}</strong><small>{t(`${category.labelKey}Description`)}</small><i>{t("explore")}<ArrowUpRight aria-hidden="true" size={16} /></i></span></Link>;
    })}</div></Container></section>
  );
}
