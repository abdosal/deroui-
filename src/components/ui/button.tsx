import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "whatsapp";

export function buttonClassName(variant: ButtonVariant = "primary") {
  return cn("button", `button--${variant}`);
}

type ButtonLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  variant?: ButtonVariant;
};

export function ButtonLink({
  className,
  variant = "primary",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(buttonClassName(variant), className)}
      {...props}
      href={props.href}
    />
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

export function Button({
  className,
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(buttonClassName(variant), className)}
      type={type}
      {...props}
    />
  );
}
