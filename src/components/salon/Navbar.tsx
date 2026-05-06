import { useEffect, useState } from "react";
import { Menu, X, Star } from "lucide-react";
import { TEMPLATE_DATA } from "@/data/template";

const links = [
  { href: "#services", label: "Услуги" },
  { href: "#masters", label: "Мастера" },
  { href: "#prices", label: "Цены" },
  { href: "#booking", label: "Запись" },
  { href: "#contacts", label: "Контакты" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/95 backdrop-blur border-b border-primary/20 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <nav className="container flex items-center justify-between gap-6">
        <a href="#top" className="flex flex-col leading-none">
          <span className="font-display text-2xl text-primary tracking-wide">
            {TEMPLATE_DATA.brand.name}
          </span>
          <span className="mt-1 h-px w-10 bg-primary/60" />
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-foreground/80 hover:text-primary transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <span className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-card px-3 py-1.5 text-xs text-primary">
            <Star className="h-3 w-3 fill-primary" />
            {TEMPLATE_DATA.hero.rating}
          </span>
          <a
            href="#booking"
            className="btn-gold-shimmer rounded-full px-5 py-2.5 text-sm font-medium text-foreground shadow-soft"
          >
            Записаться онлайн
          </a>
        </div>

        <button
          className="lg:hidden text-primary"
          onClick={() => setOpen(true)}
          aria-label="Открыть меню"
        >
          <Menu className="h-6 w-6" />
        </button>
      </nav>

      {open && (
        <div className="fixed inset-0 z-50 bg-background flex flex-col">
          <div className="container flex justify-between items-center py-5">
            <span className="font-display text-2xl text-primary">
              {TEMPLATE_DATA.brand.name}
            </span>
            <button onClick={() => setOpen(false)} aria-label="Закрыть меню">
              <X className="h-7 w-7 text-primary" />
            </button>
          </div>
          <ul className="flex-1 flex flex-col items-center justify-center gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  onClick={() => setOpen(false)}
                  href={l.href}
                  className="font-display text-3xl text-foreground"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <a
              href="#booking"
              onClick={() => setOpen(false)}
              className="btn-gold-shimmer rounded-full px-8 py-3 text-foreground mt-4"
            >
              Записаться онлайн
            </a>
          </ul>
        </div>
      )}
    </header>
  );
};
