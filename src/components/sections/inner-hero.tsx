import Image from "next/image";

import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";

type InnerHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  breadcrumbs?: { label: string; href?: string }[];
  homeLabel?: string;
};

export function InnerHero({ eyebrow, title, description, image, imageAlt = "", breadcrumbs = [], homeLabel = "Home" }: InnerHeroProps) {
  return <section className={`inner-hero ${image ? "inner-hero--image" : ""}`}>{image ? <><Image src={image} alt={imageAlt} fill priority sizes="100vw" /><span className="inner-hero__overlay" /></> : null}<Container><Breadcrumbs items={breadcrumbs} homeLabel={homeLabel} />{eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}<h1>{title}</h1><p>{description}</p></Container></section>;
}
