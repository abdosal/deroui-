import { AirportsSection } from "@/components/sections/airports-section";
import { BookingSteps } from "@/components/sections/booking-steps";
import { BusinessSection } from "@/components/sections/business-section";
import { CategoriesSection } from "@/components/sections/categories-section";
import { FaqSection } from "@/components/sections/faq-section";
import { FeaturedVehicle } from "@/components/sections/featured-vehicle";
import { FinalCta } from "@/components/sections/final-cta";
import { GuidesSection } from "@/components/sections/guides-section";
import { HeroSection } from "@/components/sections/hero-section";
import { TrustStrip } from "@/components/sections/trust-strip";
import { VerifiedInformationSection } from "@/components/sections/verified-information-section";
import { VehiclesSection } from "@/components/sections/vehicles-section";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { MobileActionBar } from "@/components/layout/mobile-action-bar";

export function HomePage() {
  return <main id="main-content" className="home-page"><HeroSection /><TrustStrip /><VehiclesSection /><CategoriesSection /><AirportsSection /><BookingSteps /><div className="home-desktop-only"><FeaturedVehicle /><WhyChooseUs /><VerifiedInformationSection /><BusinessSection /><GuidesSection /></div><FaqSection /><FinalCta /><MobileActionBar /></main>;
}
