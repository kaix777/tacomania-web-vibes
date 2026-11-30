import { Phone, MessageCircle } from "lucide-react";
import { BUSINESS, getWhatsAppOrderUrl } from "@/data/menu";

export function FloatingOrderButton() {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6">
      <a
        href={getWhatsAppOrderUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Pedir por WhatsApp"
        className="group inline-flex items-center gap-2 rounded-full border border-border bg-card/95 backdrop-blur px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-foreground shadow-xl hover:border-primary hover:text-primary transition-all"
      >
        <MessageCircle size={16} className="text-primary" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
      <a
        href={BUSINESS.phoneHref}
        aria-label={`Llamar a Tacomanía al ${BUSINESS.phoneDisplay}`}
        className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-glow hover:bg-primary-glow hover:scale-105 active:scale-100 transition-all"
      >
        <Phone size={16} />
        <span>Pedir · {BUSINESS.phoneDisplay}</span>
      </a>
    </div>
  );
}
