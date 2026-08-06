import { ChevronRight, Home } from "lucide-react";

import { Link } from "@/i18n/navigation";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

export function Breadcrumbs({ items, homeLabel }: { items: BreadcrumbItem[]; homeLabel: string }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <ol>
        <li>
          <Link href="/" aria-label={homeLabel}>
            <Home aria-hidden="true" size={16} />
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`}>
            <ChevronRight aria-hidden="true" size={15} />
            {item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
