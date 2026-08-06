import { MessageCircle } from "lucide-react";

import { publicContact } from "@/data/contact";
import { cn } from "@/lib/utils";

export function WhatsAppButton({ label, className }: { label: string; className?: string }) {
  return (
    <a className={cn("button button--whatsapp", className)} href={publicContact.whatsappUrl} target="_blank" rel="noreferrer">
      <MessageCircle aria-hidden="true" size={19} />{label}
    </a>
  );
}
