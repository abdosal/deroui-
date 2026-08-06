"use client";

import { Menu, MessageCircle, X } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { LocaleSwitcher } from "@/components/ui/locale-switcher";
import { publicContact } from "@/data/contact";
import { navigationItems } from "@/data/navigation";
import { media } from "@/data/media";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const t = useTranslations("Navigation");
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const contactHref = publicContact.whatsappUrl;

  return (
    <header className={cn("site-header", isScrolled && "site-header--scrolled")}>
      <div className="site-header__inner site-container">
        <Link className="site-header__brand" href="/" aria-label={t("homeAria")}>
          <Image className="site-header__logo site-header__logo--desktop" src={media.brand.horizontal} alt="LEONARDCARS" width={1434} height={352} priority />
          <Image className="site-header__logo site-header__logo--mobile" src={media.brand.compact} alt="LEONARDCARS" width={585} height={419} priority />
        </Link>

        <nav className="desktop-nav" aria-label={t("mainNavigation")}>
          {navigationItems.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined}>
                {t(item.labelKey)}
              </Link>
            );
          })}
        </nav>

        <div className="site-header__actions">
          <LocaleSwitcher compact />
          <a className="header-whatsapp" href={contactHref} target="_blank" rel="noreferrer" aria-label={t("whatsapp")}>
            <MessageCircle aria-hidden="true" size={19} />
          </a>
          <Link className="button button--primary header-book" href="/reservation">{t("bookNow")}</Link>
          <button className="menu-toggle" type="button" aria-expanded={isOpen} aria-controls="mobile-navigation" aria-label={isOpen ? t("closeMenu") : t("openMenu")} onClick={() => setIsOpen((value) => !value)}>
            {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div className={cn("mobile-nav-shell", isOpen && "mobile-nav-shell--open")} aria-hidden={!isOpen}>
        <button className="mobile-nav-shell__backdrop" type="button" tabIndex={isOpen ? 0 : -1} aria-label={t("closeMenu")} onClick={() => setIsOpen(false)} />
        <nav id="mobile-navigation" className="mobile-nav" aria-label={t("mobileNavigation")}>
          <div className="mobile-nav__top">
            <Image src={media.brand.horizontal} alt="LEONARDCARS" width={1434} height={352} />
            <button type="button" aria-label={t("closeMenu")} onClick={() => setIsOpen(false)}><X aria-hidden="true" /></button>
          </div>
          <div className="mobile-nav__links">
            {navigationItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)} aria-current={(item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)) ? "page" : undefined}>{t(item.labelKey)}</Link>
            ))}
            <Link href="/guides" onClick={() => setIsOpen(false)}>{t("guides")}</Link>
            <Link href="/contact" onClick={() => setIsOpen(false)}>{t("contact")}</Link>
          </div>
          <LocaleSwitcher />
          <Link className="button button--primary" href="/reservation" onClick={() => setIsOpen(false)}>{t("bookNow")}</Link>
        </nav>
      </div>
    </header>
  );
}
