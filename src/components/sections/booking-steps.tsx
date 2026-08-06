import { CalendarCheck, CarFront, CheckCheck, MailCheck, MapPinCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const steps = [{ id: "choose", icon: CalendarCheck }, { id: "vehicle", icon: CarFront }, { id: "send", icon: MailCheck }, { id: "confirm", icon: CheckCheck }, { id: "pickup", icon: MapPinCheck }] as const;
const mobileSteps = [{ id: "choose", icon: CalendarCheck }, { id: "vehicle", icon: CarFront }, { id: "mobileConfirm", icon: CheckCheck }] as const;

export async function BookingSteps() {
  const t = await getTranslations("Home.steps");
  return <section className="journey-section"><Container><SectionHeading eyebrow={t("eyebrow")} title={t("title")} description={t("description")} align="center" inverse /><ol className="journey journey--desktop">{steps.map(({ id, icon: Icon }, index) => <li key={id}><span className="journey__number">{String(index + 1).padStart(2, "0")}</span><span className="journey__icon"><Icon aria-hidden="true" size={21} /></span><p>{t(id)}</p></li>)}</ol><ol className="journey journey--mobile">{mobileSteps.map(({ id, icon: Icon }, index) => <li key={id}><span className="journey__number">{String(index + 1).padStart(2, "0")}</span><span className="journey__icon"><Icon aria-hidden="true" size={21} /></span><p>{t(id)}</p></li>)}</ol></Container></section>;
}
