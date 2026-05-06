import { Instagram, MessageCircle, Send, MapPin } from "lucide-react";
import { TEMPLATE_DATA } from "@/data/template";

export const Footer = () => {
  const c = TEMPLATE_DATA.contacts;
  const year = new Date().getFullYear();
  return (
    <footer className="bg-foreground text-accent">
      <div className="container py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <p className="font-display text-3xl text-gold">{TEMPLATE_DATA.brand.name}</p>
          <p className="mt-3 text-sm text-accent/80">{TEMPLATE_DATA.brand.tagline}</p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wider text-gold/80 mb-4">Навигация</p>
          <ul className="space-y-2 text-sm text-accent/80">
            <li><a href="#services" className="hover:text-gold">Услуги</a></li>
            <li><a href="#masters" className="hover:text-gold">Мастера</a></li>
            <li><a href="#prices" className="hover:text-gold">Цены</a></li>
            <li><a href="#booking" className="hover:text-gold">Запись</a></li>
            <li><a href="#contacts" className="hover:text-gold">Контакты</a></li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wider text-gold/80 mb-4">Контакты</p>
          <ul className="space-y-2 text-sm text-accent/80">
            <li>{c.address}</li>
            <li>{c.phone}</li>
            <li>{c.hours}</li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wider text-gold/80 mb-4">Соцсети</p>
          <div className="flex gap-3">
            {[Instagram, MessageCircle, Send, MapPin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="h-10 w-10 rounded-full border border-gold/40 text-gold flex items-center justify-center hover:bg-gold hover:text-foreground transition-colors"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-gold/20">
        <div className="container py-6 text-center text-xs text-accent/70">
          © {year} {TEMPLATE_DATA.brand.name}. Все права защищены.
        </div>
      </div>
    </footer>
  );
};
