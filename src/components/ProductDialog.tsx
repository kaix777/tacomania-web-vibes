import { useEffect, useId } from "react";
import { X, Phone, MessageCircle, Sparkles, Flame, Bike, ShoppingBag, MapPin } from "lucide-react";
import { BUSINESS, getWhatsAppOrderUrl } from "@/data/menu";

export type Product = {
  name: string;
  description: string;
  price: string;
  image: string;
  tag?: string;
  canBeMenu?: boolean;
};

export function ProductDialog({
  product,
  onOpenChange,
}: {
  product: Product | null;
  onOpenChange: (open: boolean) => void;
}) {
  const open = !!product;
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    document.body.style.pointerEvents = "";

    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onOpenChange(false);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      document.body.style.pointerEvents = "";
    };
  }, [open, onOpenChange]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-3 backdrop-blur-sm"
      onClick={() => onOpenChange(false)}
      role="presentation"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="relative w-[min(calc(100vw-1.5rem),46rem)] max-h-[88dvh] overflow-y-auto rounded-2xl border border-primary/30 bg-card shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Cerrar"
          onClick={() => onOpenChange(false)}
          className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-card/90 text-card-foreground shadow-lg ring-1 ring-border transition hover:bg-accent focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="grid sm:grid-cols-2">
          <div className="relative aspect-[4/3] bg-black sm:aspect-auto">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
            {product.tag && (
              <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-glow">
                <Flame size={12} /> {product.tag}
              </span>
            )}
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8">
            <h2 id={titleId} className="font-display text-3xl leading-none sm:text-4xl">
              {product.name}
            </h2>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="inline-block rounded-full bg-primary px-4 py-1.5 text-lg font-bold text-primary-foreground shadow-glow">
                {product.price}
              </span>
              {product.canBeMenu && (
                <span className="inline-flex items-center gap-1 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary">
                  <Sparkles size={12} /> Menú +3,00 €
                </span>
              )}
            </div>
            <p id={descriptionId} className="mt-4 text-sm sm:text-base leading-relaxed text-muted-foreground">
              {product.description}
            </p>
            {product.canBeMenu && (
              <p className="mt-2 text-xs text-muted-foreground/80">
                Hazlo menú por solo <strong className="text-foreground">+3,00 €</strong> (incluye patatas y bebida).
              </p>
            )}

            <div className="mt-5 rounded-xl border border-border bg-secondary/60 p-2.5 text-xs space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2">
                  <Bike size={15} className="text-primary shrink-0" />
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                      Domicilio
                    </div>
                    <div className="font-bold text-primary">
                      {BUSINESS.deliveryPrice}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 border-l border-border pl-2.5">
                  <ShoppingBag size={15} className="text-emerald-500 shrink-0" />
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                      Recoger
                    </div>
                    <div className="font-bold text-emerald-500">Gratis</div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 border-t border-border/80 pt-2 text-[11px] text-muted-foreground">
                <MapPin size={12} className="text-primary shrink-0" />
                <span>
                  Fuera de Torremolinos: pedido mínimo{" "}
                  <strong className="text-foreground">{BUSINESS.deliveryOutsideMin}</strong>
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-glow hover:bg-primary-glow transition-colors"
              >
                <Phone size={15} /> Llamar
              </a>
              <a
                href={getWhatsAppOrderUrl(product.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-foreground hover:border-primary hover:text-primary transition-colors"
              >
                <MessageCircle size={15} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
