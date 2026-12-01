import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Flame,
  ArrowRight,
  Pizza,
  GlassWater,
  Utensils,
  Sparkles,
  Beef,
  Sandwich,
  Search,
  X,
  Phone,
  Bike,
  MapPin,
} from "lucide-react";
import logo from "@/assets/logo.png";
import {
  BUSINESS,
  menuSections,
  type MenuCategoryId,
  type MenuExtra,
  type MenuGroup,
  type MenuItem,
  type MenuSectionData,
} from "@/data/menu";
import { ProductDialog, type Product } from "@/components/ProductDialog";

export const Route = createFileRoute("/carta")({
  head: () => ({
    meta: [
      { title: "Carta — TACOMANÍA" },
      {
        name: "description",
        content:
          "Carta completa de Tacomanía: tacos franceses, hamburguesas, perritos, pizzas, complementos, patatas y bebidas. Hacemos pedidos a domicilio.",
      },
      { property: "og:title", content: "Carta — TACOMANÍA" },
      {
        property: "og:description",
        content:
          "Tacos, hamburguesas, perritos, pizzas y mucho más. Cualquier plato en menú por +3 €.",
      },
    ],
  }),
  component: Carta,
});

const SECTION_ICONS: Record<
  MenuCategoryId,
  React.ComponentType<{ className?: string; size?: number }>
> = {
  tacos: Flame,
  hamburguesas: Beef,
  perritos: Sandwich,
  pizzas: Pizza,
  complementos: Sparkles,
  patatas: Utensils,
  bebidas: GlassWater,
};

function Carta() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Product | null>(null);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredSections = useMemo(() => {
    if (!normalizedQuery) return menuSections;
    return menuSections
      .map((section) => {
        const sectionMatches =
          section.title.toLowerCase().includes(normalizedQuery) ||
          section.kicker.toLowerCase().includes(normalizedQuery);

        const groups = section.groups
          .map((group) => ({
            ...group,
            items: sectionMatches
              ? group.items
              : group.items.filter(
                  (item) =>
                    item.name.toLowerCase().includes(normalizedQuery) ||
                    (item.desc?.toLowerCase().includes(normalizedQuery) ?? false) ||
                    (item.tag?.toLowerCase().includes(normalizedQuery) ?? false)
                ),
          }))
          .filter((group) => group.items.length > 0);

        if (groups.length === 0) return null;
        return { ...section, groups };
      })
      .filter((s): s is MenuSectionData => s !== null);
  }, [normalizedQuery]);

  const handleSelectItem = (item: MenuItem) => {
    setSelected({
      name: item.name,
      description:
        item.desc ?? "Recién preparado al momento con ingredientes de primera.",
      price: item.price,
      image: item.image,
      tag: item.tag,
      canBeMenu: item.canBeMenu,
    });
  };

  return (
    <>
      <Hero />
      <PromoStrip />
      <TabsNav query={query} onQueryChange={setQuery} />
      <main className="mx-auto max-w-7xl px-4 py-12 pb-24 space-y-20 md:space-y-28">
        {filteredSections.length > 0 ? (
          filteredSections.map((s) => (
            <MenuSection
              key={s.id}
              section={s}
              onSelectItem={handleSelectItem}
            />
          ))
        ) : (
          <div className="rounded-3xl border border-border bg-card p-12 text-center shadow-card">
            <Search size={36} className="mx-auto text-primary opacity-80" />
            <h2 className="mt-4 font-display text-3xl">
              No encontramos &ldquo;{query}&rdquo;
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Prueba con &ldquo;pollo&rdquo;, &ldquo;queso&rdquo;, &ldquo;perrito&rdquo;,
              &ldquo;hamburguesa&rdquo; o &ldquo;pizza&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-primary-foreground hover:bg-primary-glow transition-colors"
            >
              Ver toda la carta
            </button>
          </div>
        )}
        <FinalCta />
      </main>
      <ProductDialog
        product={selected}
        onOpenChange={(open) => !open && setSelected(null)}
      />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-black text-foreground border-b border-primary/20">
      <div className="absolute -top-40 -right-40 h-[28rem] w-[28rem] rounded-full bg-primary blur-3xl opacity-40" />
      <div className="absolute -bottom-40 -left-40 h-[28rem] w-[28rem] rounded-full bg-primary-deep blur-3xl opacity-30" />

      <div className="relative mx-auto max-w-6xl px-4 py-14 md:py-24 grid md:grid-cols-[1fr_auto] gap-10 items-center">
        <div className="text-center md:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/15 backdrop-blur border border-primary/40 px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary">
            <Flame size={14} /> {BUSINESS.slogan}
          </span>
          <h1 className="mt-5 font-display text-7xl md:text-9xl leading-[0.85] text-primary drop-shadow-[0_4px_30px_rgba(255,40,40,0.45)]">
            LA
            <br />
            CARTA
          </h1>
          <p className="mt-5 text-lg md:text-xl font-semibold max-w-md mx-auto md:mx-0">
            Tacos franceses, hamburguesas, perritos, pizzas y mucho más.
          </p>
          <p className="mt-2 text-sm md:text-base text-muted-foreground max-w-md mx-auto md:mx-0">
            Todo preparado al momento. Haz clic en cualquier plato para ver los detalles o pedir directamente.
          </p>
          <div className="mt-7 flex flex-wrap gap-2 justify-center md:justify-start">
            {menuSections.map((s) => {
              const Icon = SECTION_ICONS[s.id];
              return (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-foreground/80 hover:border-primary hover:text-primary transition-colors"
                >
                  <Icon size={12} /> {s.title}
                </a>
              );
            })}
          </div>
        </div>
        <div className="relative flex justify-center">
          <div className="absolute inset-0 rounded-full bg-primary blur-3xl opacity-50" />
          <img
            src={logo}
            alt="Logo Tacomanía"
            width={360}
            height={360}
            className="relative w-44 sm:w-56 md:w-68 drop-shadow-[0_20px_60px_rgba(255,40,40,0.5)]"
          />
        </div>
      </div>
    </section>
  );
}

function PromoStrip() {
  return (
    <section className="border-b border-primary/20 bg-gradient-to-r from-primary/15 via-card to-primary/15">
      <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-primary-foreground shadow-glow">
            <Sparkles size={13} /> Menú {BUSINESS.menuUpgradePrice}
          </span>
          <p className="text-sm font-semibold">
            Cualquier plato en <strong className="text-primary">MENÚ +3 €</strong>{" "}
            <span className="text-muted-foreground font-normal">
              (incluye patatas y bebida)
            </span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-2">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-primary/40 bg-background/85 px-3.5 py-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider hover:border-primary transition-colors"
          >
            <Bike size={15} className="text-primary" />
            <span>A domicilio</span>
            <span className="rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-extrabold text-primary-foreground shadow-glow">
              {BUSINESS.deliveryPrice}
            </span>
            <span className="text-primary">· {BUSINESS.phoneDisplay}</span>
          </a>
          <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card/90 px-3 py-1.5 text-[11px] font-semibold text-muted-foreground">
            <MapPin size={12} className="text-primary shrink-0" />
            Fuera de Torremolinos: mín.{" "}
            <strong className="text-foreground">{BUSINESS.deliveryOutsideMin}</strong>
          </span>
        </div>
      </div>
    </section>
  );
}

function TabsNav({
  query,
  onQueryChange,
}: {
  query: string;
  onQueryChange: (val: string) => void;
}) {
  const [active, setActive] = useState<string>(menuSections[0]?.id ?? "");
  const railRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );
    menuSections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [query]);

  useEffect(() => {
    const el = railRef.current?.querySelector<HTMLElement>(
      `[data-tab="${active}"]`
    );
    el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [active]);

  return (
    <nav className="sticky top-16 z-30 border-b border-primary/20 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-3 py-2.5 flex flex-col lg:flex-row lg:items-center gap-2.5 justify-between">
        <div className="overflow-x-auto scrollbar-none">
          <ul ref={railRef} className="flex gap-1 whitespace-nowrap">
            {menuSections.map((s) => {
              const Icon = SECTION_ICONS[s.id];
              const isActive = active === s.id;
              return (
                <li key={s.id}>
                  <a
                    data-tab={s.id}
                    href={`#${s.id}`}
                    className={
                      "inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs sm:text-sm font-bold uppercase tracking-wide transition-all " +
                      (isActive
                        ? "bg-primary text-primary-foreground shadow-glow"
                        : "text-muted-foreground hover:text-primary hover:bg-primary/5")
                    }
                  >
                    <Icon size={14} />
                    {s.title}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative w-full lg:w-64 shrink-0">
          <Search
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Buscar plato o ingrediente..."
            aria-label="Buscar en la carta"
            className="w-full rounded-full border border-border bg-card pl-9 pr-8 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
          />
          {query && (
            <button
              type="button"
              aria-label="Limpiar búsqueda"
              onClick={() => onQueryChange("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

function MenuSection({
  section,
  onSelectItem,
}: {
  section: MenuSectionData;
  onSelectItem: (item: MenuItem) => void;
}) {
  const Icon = SECTION_ICONS[section.id];

  return (
    <section id={section.id} className="scroll-mt-36">
      <header className="mb-10">
        <div className="flex items-center gap-3">
          <span className="font-display text-3xl text-primary leading-none">
            {section.number}
          </span>
          <span className="h-px w-12 bg-primary/40" />
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary/90">
            {section.kicker}
          </span>
        </div>
        <div className="mt-3 flex items-end gap-5">
          <h2 className="font-display text-5xl md:text-7xl leading-none">
            {section.title}
          </h2>
          <Icon className="text-primary mb-2" size={28} />
        </div>
        {section.intro && (
          <p className="mt-4 max-w-2xl text-muted-foreground">
            {section.intro}
          </p>
        )}
        <div className="mt-6 h-[2px] w-24 bg-gradient-to-r from-primary to-transparent" />
      </header>

      <div className="space-y-12">
        {section.groups.map((g, i) => (
          <GroupBlock key={i} group={g} onSelectItem={onSelectItem} />
        ))}

        {section.extras?.map((ex) => (
          <ExtrasCard key={ex.title} extra={ex} />
        ))}
      </div>

      <div className="mt-16 flex items-center justify-center gap-3 opacity-60">
        <div className="h-px w-16 bg-primary/30" />
        <Flame size={14} className="text-primary" />
        <div className="h-px w-16 bg-primary/30" />
      </div>
    </section>
  );
}

function GroupBlock({
  group,
  onSelectItem,
}: {
  group: MenuGroup;
  onSelectItem: (item: MenuItem) => void;
}) {
  return (
    <div>
      {group.title && (
        <h3 className="font-display text-3xl text-primary mb-6">
          {group.title}
        </h3>
      )}
      <div className="grid gap-5 sm:gap-6 grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {group.items.map((item) => (
          <ProductCard
            key={item.name}
            item={item}
            onClick={() => onSelectItem(item)}
          />
        ))}
      </div>
    </div>
  );
}

function ProductCard({
  item,
  onClick,
}: {
  item: MenuItem;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative flex flex-col text-left rounded-2xl overflow-hidden bg-card border border-border shadow-card hover:-translate-y-1 hover:border-primary hover:shadow-glow transition-all duration-300 cursor-pointer"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-black">
        <img
          src={item.image}
          alt={item.name}
          width={1024}
          height={1024}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {item.tag && (
          <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-primary text-primary-foreground px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider shadow-glow">
            <Flame size={11} /> {item.tag}
          </span>
        )}
        <span className="absolute bottom-2.5 right-2.5 rounded-full bg-black/80 backdrop-blur-sm border border-primary/40 text-primary px-3 py-1 text-sm font-bold tabular-nums shadow-lg">
          {item.price}
        </span>
      </div>
      <div className="flex-1 flex flex-col p-4 w-full">
        <h4 className="font-display text-lg sm:text-xl leading-tight">
          {item.name}
        </h4>
        {item.desc && (
          <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground leading-snug line-clamp-3">
            {item.desc}
          </p>
        )}
        {item.canBeMenu && (
          <span className="mt-auto pt-3 text-[11px] font-semibold uppercase tracking-wider text-primary/90">
            +3 € en Menú
          </span>
        )}
      </div>
    </button>
  );
}

function ExtrasCard({ extra }: { extra: MenuExtra }) {
  return (
    <aside className="relative overflow-hidden rounded-3xl border border-primary/40 bg-gradient-to-br from-primary/10 via-card to-card p-6 md:p-8 shadow-card">
      <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-primary blur-3xl opacity-20" />
      <div className="relative">
        <div className="flex items-center gap-2 text-primary">
          <Sparkles size={18} />
          <span className="text-xs font-bold uppercase tracking-[0.3em]">
            {extra.badge ?? "A tu manera"}
          </span>
        </div>
        <h4 className="mt-2 font-display text-3xl">{extra.title}</h4>
        <ul className="mt-4 grid sm:grid-cols-2 gap-2.5 text-sm md:text-base text-foreground/85">
          {extra.lines.map((l) => (
            <li key={l} className="flex gap-3">
              <span className="mt-2 inline-block h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
              <span>{l}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

function FinalCta() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-grain text-primary-foreground p-8 md:p-14 text-center">
      <span className="inline-flex items-center gap-2 rounded-full bg-black/35 px-4 py-1.5 text-xs font-bold uppercase tracking-widest">
        <Bike size={14} /> {BUSINESS.deliveryText} · Solo {BUSINESS.deliveryPrice}
      </span>
      <h2 className="mt-4 font-display text-4xl md:text-5xl">
        ¿Listo para pedir?
      </h2>
      <p className="mt-3 max-w-xl mx-auto opacity-90">
        Llámanos para pedir a domicilio ({BUSINESS.deliveryPrice}; fuera de Torremolinos pedido mínimo {BUSINESS.deliveryOutsideMin}) o recógelo gratis en {BUSINESS.addressLine1}, Torremolinos.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <a
          href={BUSINESS.phoneHref}
          className="group inline-flex items-center gap-2 rounded-full bg-black text-white px-7 py-3.5 font-bold uppercase text-sm tracking-wide hover:scale-105 transition-transform"
        >
          <Phone size={18} />
          Llamar · {BUSINESS.phoneDisplay}
        </a>
        <Link
          to="/contacto"
          className="group inline-flex items-center gap-2 rounded-full bg-white text-black px-7 py-3.5 font-bold uppercase text-sm tracking-wide hover:scale-105 transition-transform"
        >
          Cómo llegar
          <ArrowRight
            size={18}
            className="group-hover:translate-x-1 transition-transform"
          />
        </Link>
      </div>
      <p className="mt-8 text-xs opacity-70">
        * Carta orientativa. Precios y disponibilidad pueden variar según
        promociones.
      </p>
    </section>
  );
}
