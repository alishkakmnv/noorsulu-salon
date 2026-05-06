import { MapPin, Phone, Clock, Instagram, MessageCircle, Send } from "lucide-react";
import { TEMPLATE_DATA } from "@/data/template";
import { Reveal } from "./Reveal";

export const Contacts = () => {
  const c = TEMPLATE_DATA.contacts;
  return (
    <section id="contacts" className="py-24 lg:py-32 bg-card">
      <div className="container grid lg:grid-cols-2 gap-12 items-start">
        <Reveal>
          <h2 className="font-display text-4xl lg:text-5xl text-foreground mb-8">
            Как нас найти
          </h2>

          <ul className="space-y-4">
            {[
              { Icon: MapPin, label: "Адрес", value: c.address },
              { Icon: Phone, label: "Телефон", value: c.phone },
              { Icon: Clock, label: "Режим работы", value: c.hours },
            ].map(({ Icon, label, value }) => (
              <li
                key={label}
                className="bg-background rounded-3xl border border-primary/15 p-5 flex items-start gap-4 shadow-soft"
              >
                <span className="h-10 w-10 rounded-full bg-card border border-primary/20 flex items-center justify-center text-primary shrink-0">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-foreground/50">{label}</p>
                  <p className="text-foreground mt-1">{value}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full bg-background border border-primary/20 px-4 py-2 text-sm text-foreground hover:border-primary"
            >
              <Instagram className="h-4 w-4 text-primary" /> {c.instagram}
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full bg-background border border-primary/20 px-4 py-2 text-sm text-foreground hover:border-primary"
            >
              <MapPin className="h-4 w-4 text-primary" /> {c.twogis}
            </a>
          </div>

          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white px-6 py-3 font-medium hover:opacity-90 transition-opacity"
            >
              <MessageCircle className="h-4 w-4" /> Написать в WhatsApp
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full border border-[#229ED9] text-[#229ED9] px-6 py-3 font-medium hover:bg-[#229ED9] hover:text-white transition-colors"
            >
              <Send className="h-4 w-4" /> Написать в Telegram
            </a>
          </div>
        </Reveal>

        <Reveal>
          <div className="aspect-[4/5] lg:aspect-square rounded-3xl bg-background border border-primary/20 flex flex-col items-center justify-center text-center p-8 shadow-soft">
            <span className="h-16 w-16 rounded-full bg-card flex items-center justify-center text-primary mb-4">
              <MapPin className="h-7 w-7" />
            </span>
            <p className="font-display text-2xl text-foreground">[КАРТА]</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
