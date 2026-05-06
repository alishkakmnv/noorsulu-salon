import { Scissors, Palette, Sparkles, Eye, Heart, Crown, ArrowRight, type LucideIcon } from "lucide-react";
import { TEMPLATE_DATA } from "@/data/template";
import { Reveal, Stagger, StaggerItem, GoldDivider } from "./Reveal";
import { motion } from "framer-motion";

const ICONS: Record<string, LucideIcon> = { Scissors, Palette, Sparkles, Eye, Heart, Crown };

export const Services = () => (
  <section id="services" className="py-24 lg:py-32">
    <div className="container">
      <GoldDivider />
      <div className="text-center mt-16 mb-14 max-w-2xl mx-auto">
        <Reveal>
          <p className="font-display italic text-primary text-lg">— наши услуги —</p>
          <h2 className="font-display text-5xl lg:text-6xl text-foreground mt-3">[УСЛУГИ]</h2>
          <p className="font-display italic text-foreground/60 text-xl mt-4">
            [ПОДЗАГОЛОВОК ПРО УСЛУГИ — ЧТО ОТЛИЧАЕТ ВАС]
          </p>
        </Reveal>
      </div>

      <Stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {TEMPLATE_DATA.services.map((s) => {
          const Icon = ICONS[s.icon] ?? Sparkles;
          return (
            <StaggerItem key={s.name}>
              <motion.article
                whileHover={{ scale: 1.02, y: -4 }}
                transition={{ duration: 0.3 }}
                className="group bg-card border border-primary/15 hover:border-gold rounded-3xl p-7 shadow-soft hover:shadow-lift transition-all h-full flex flex-col"
              >
                <div className="h-12 w-12 rounded-full bg-background border border-primary/20 flex items-center justify-center text-primary mb-5">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-2xl text-foreground">{s.name}</h3>
                <p className="text-sm text-foreground/60 mt-2 flex-1">{s.desc}</p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="font-display italic text-primary text-lg">
                    от {s.price} ₽
                  </span>
                  <ArrowRight className="h-4 w-4 text-primary group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.article>
            </StaggerItem>
          );
        })}
      </Stagger>
    </div>
  </section>
);
