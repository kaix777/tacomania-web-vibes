import { Instagram, Music2, Phone, MapPin, Bike } from "lucide-react";
import logo from "@/assets/logo.png";
import { BUSINESS } from "@/data/menu";

export function Footer() {
  return (
    <footer className="bg-black text-white mt-24 border-t-4 border-primary">
      <div className="mx-auto max-w-6xl px-4 py-12 flex flex-col items-center justify-center gap-6 text-center">
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="Tacomanía"
            width={48}
            height={48}
            className="h-12 w-12 rounded-full ring-2 ring-primary object-cover"
          />
          <div className="text-left">
            <div className="font-display text-2xl tracking-wider leading-none">
              TACO<span className="text-primary">MANÍA</span>
            </div>
            <div className="text-[11px] uppercase tracking-[0.25em] text-white/60">
              {BUSINESS.slogan}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/80">
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={15} className="text-primary" />
            {BUSINESS.addressLine1}, Torremolinos
          </span>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-primary transition-colors"
          >
            <Phone size={15} className="text-primary" />
            {BUSINESS.phoneDisplay}
          </a>
          <span className="inline-flex flex-wrap items-center justify-center gap-1.5 text-primary font-semibold">
            <Bike size={15} />
            {BUSINESS.deliveryText}
            <span className="rounded-full bg-primary/20 border border-primary/40 px-2 py-0.5 text-xs font-extrabold text-primary">
              {BUSINESS.deliveryPrice}
            </span>
            <span className="text-xs font-normal text-white/70">
              (Fuera de Torremolinos mín. {BUSINESS.deliveryOutsideMin})
            </span>
          </span>
        </div>

        <div className="flex w-full items-center justify-center gap-3">
          <a
            href="https://www.tiktok.com/@tacomania.to"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
            className="rounded-full bg-primary text-primary-foreground p-3 hover:scale-110 transition-transform"
          >
            <Music2 size={18} />
          </a>
          <a
            href="https://www.instagram.com/tacomania.to"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="rounded-full bg-primary text-primary-foreground p-3 hover:scale-110 transition-transform"
          >
            <Instagram size={18} />
          </a>
        </div>
        <p className="text-sm opacity-70 text-center">
          © {new Date().getFullYear()} Tacomanía · {BUSINESS.tagline}.
          <br className="md:hidden" /> Hecho con queso fundido.
        </p>
      </div>
    </footer>
  );
}
