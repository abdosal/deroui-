export type NavigationItem = {
  labelKey: string;
  href: `/${string}` | "/";
};

export const navigationItems: NavigationItem[] = [
  { labelKey: "home", href: "/" },
  { labelKey: "vehicles", href: "/voitures" },
  { labelKey: "airports", href: "/aeroports" },
  { labelKey: "services", href: "/services" },
  { labelKey: "about", href: "/a-propos" },
  { labelKey: "faq", href: "/faq" },
];
