import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  MapPin,
  Clock,
  Navigation,
  Sparkles,
  Phone,
  MessageCircle,
  Bike,
} from "lucide-react";
import { BUSINESS, getWhatsAppOrderUrl } from "@/data/menu";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto — Tacomanía" },
      {
        name: "description",
        content:
          "Visítanos en Avda. Isabel Manoja nº21, Torremolinos o pide a domicilio llamando al 643 55 38 06.",
      },
      { property: "og:title", content: "Contacto — Tacomanía" },
      {
        property: "og:description",
        content:
          "Dirección, teléfono de pedidos a domicilio, horario y cómo llegar a Tacomanía.",
      },
    ],
  }),
  component: Contacto,
});

const MAP_EMBED =
  "https://www.google.com/maps?q=36.6239498,-4.5021854&output=embed&z=17";
const MAP_LINK = "https://maps.app.goo.gl/Xu6qCCXgWNuVap3z8";
const DIRECTIONS_LINK = "https://maps.app.goo.gl/Xu6qCCXgWNuVap3z8";

/** Tacomania abre 19:00–02:00 todos los días (cierra a las 02:00 del día siguiente). */
function useOpenNow() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const compute = () => {
      const now = new Date();
      const h = now.getHours();
      setOpen(h >= 19 || h < 2);
    };
    compute();
    const id = setInterval(compute, 60_000);
    return () => clearInterval(id);
  }, []);
  return open;
}

function Contacto() {
  const openNow = useOpenNow();

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-grain text-primary-foreground">
        <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-primary/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-4 py-20 md:py-28">
          <div className="flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 backdrop-blur px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.3em]">
              <Sparkles size={14} /> Visítanos o pide a domicilio
            </span>

            <h1 className="mt-6 font-display text-6xl md:text-8xl leading-[0.95]">
              Nos vemos
              <br />
              <span className="italic text-primary">en la mesa.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg opacity-90">
              Pásate por el local o llámanos para pedir a domicilio. {BUSINESS.tagline}.
            </p>

            <div
              className={`mt-8 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold uppercase tracking-wider border transition-colors ${
                openNow
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-primary-foreground/10 border-primary-foreground/30"
              }`}
            >
              <span
                className={`relative flex h-2.5 w-2.5 ${
                  openNow ? "" : "opacity-60"
                }`}
              >
                {openNow && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-foreground opacity-75" />
                )}
                <span
                  className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                    openNow
                      ? "bg-primary-foreground"
                      : "bg-primary-foreground/60"
                  }`}
                />
              </span>
              {openNow ? "Abierto ahora" : "Cerrado · abrimos a las 19:00"}
            </div>
          </div>
        </div>
      </section>

      {/* CONTENIDO */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-10">
          {/* INFO */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tarjeta Pedidos a Domicilio y Teléfono */}
            <div className="relative overflow-hidden rounded-3xl border border-primary/40 bg-gradient-to-br from-primary/15 via-card to-card p-7 shadow-card">
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-primary font-bold">
                <Bike size={15} />
                {BUSINESS.deliveryText}
              </div>
              <a
                href={BUSINESS.phoneHref}
                className="mt-4 block font-display text-4xl md:text-5xl leading-none hover:text-primary transition-colors"
              >
                {BUSINESS.phoneDisplay}
              </a>
              <p className="mt-2 text-sm text-muted-foreground">
                Llámanos o escríbenos por WhatsApp para pedir a domicilio o para recoger sin esperas.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-glow hover:bg-primary-glow transition-colors"
                >
                  <Phone size={15} /> Llamar
                </a>
                <a
                  href={getWhatsAppOrderUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-primary/40 bg-background/60 px-4 py-2.5 text-xs font-bold uppercase tracking-wider hover:border-primary hover:text-primary transition-colors"
                >
                  <MessageCircle size={15} /> WhatsApp
                </a>
              </div>
            </div>

            {/* Tarjeta dirección */}
            <a
              href={MAP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-card transition-all hover:-translate-y-1 hover:shadow-xl hover:border-primary"
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/10 blur-2xl transition-opacity group-hover:opacity-100" />
              <div className="relative">
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                  <MapPin size={14} className="text-primary" />
                  Dónde estamos
                </div>
                <div className="mt-4 font-display text-3xl md:text-4xl leading-tight">
                  {BUSINESS.addressLine1}
                </div>
                <div className="mt-1 text-muted-foreground">
                  {BUSINESS.addressLine2}
                </div>

                <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary group-hover:gap-3 transition-all">
                  Ver en Google Maps
                  <Navigation
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </div>
            </a>

            {/* Tarjeta horario */}
            <div className="rounded-3xl border border-border bg-card p-7 shadow-card">
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                <Clock size={14} className="text-primary" />
                Horario
              </div>
              <div className="mt-4 font-display text-2xl md:text-3xl leading-tight">
                {BUSINESS.schedule}
              </div>

              <ul className="mt-5 grid grid-cols-7 gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-center">
                {["L", "M", "X", "J", "V", "S", "D"].map((d) => (
                  <li
                    key={d}
                    className="rounded-lg bg-primary/10 text-primary py-2"
                  >
                    {d}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted-foreground">
                Cocina abierta hasta el cierre. Llega con hambre.
              </p>
            </div>

            {/* CTA cómo llegar */}
            <a
              href={DIRECTIONS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 rounded-2xl bg-primary text-primary-foreground px-6 py-5 font-bold uppercase tracking-wider shadow-card hover:bg-primary-glow active:scale-[0.99] transition-all"
            >
              <span>Cómo llegar</span>
              <Navigation size={18} />
            </a>
          </div>

          {/* MAPA */}
          <div className="lg:col-span-3">
            <div className="relative h-[420px] lg:h-full min-h-[420px] overflow-hidden rounded-3xl border border-border bg-card shadow-card">
              <iframe
                title="Mapa Tacomanía — Avenida Isabel Manoja 21"
                src={MAP_EMBED}
                className="absolute inset-0 h-full w-full"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              {/* Etiqueta flotante */}
              <div className="pointer-events-none absolute left-4 top-4 rounded-full bg-background/90 backdrop-blur px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] shadow-card border border-border">
                Tacomanía · Torremolinos
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
