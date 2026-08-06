import { ChevronDown, Filter, Search } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { vehicleCategories } from "@/data/categories";

type FilterValues = { query?: string; transmission?: string; category?: string; sort?: string };

export async function FleetFilters({ values }: { values: FilterValues }) {
  const t = await getTranslations("Fleet.filters");
  const categoryT = await getTranslations("Home.categories");
  return <details className="fleet-filters" open><summary><Filter aria-hidden="true" size={19} />{t("title")}<ChevronDown aria-hidden="true" size={18} /></summary><form><label className="field"><span>{t("search")}</span><span className="field__control"><Search aria-hidden="true" size={17} /><input name="query" defaultValue={values.query} placeholder={t("searchPlaceholder")} /></span></label><label className="field"><span>{t("category")}</span><span className="field__control"><select name="category" defaultValue={values.category ?? ""}><option value="">{t("all")}</option>{vehicleCategories.map((category) => <option key={category.id} value={category.id}>{categoryT(category.labelKey)}</option>)}</select><ChevronDown aria-hidden="true" size={16} /></span></label><label className="field"><span>{t("transmission")}</span><span className="field__control"><select name="transmission" defaultValue={values.transmission ?? ""}><option value="">{t("all")}</option><option value="automatic">{t("automatic")}</option><option value="manual">{t("manual")}</option></select><ChevronDown aria-hidden="true" size={16} /></span></label><label className="field"><span>{t("sort")}</span><span className="field__control"><select name="sort" defaultValue={values.sort ?? "name"}><option value="name">{t("name")}</option><option value="brand">{t("brand")}</option></select><ChevronDown aria-hidden="true" size={16} /></span></label><button className="button button--primary" type="submit">{t("apply")}</button></form></details>;
}
