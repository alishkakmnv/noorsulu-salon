import { motion } from "framer-motion";
import { TEMPLATE_DATA } from "@/data/template";
import { Reveal, Stagger, StaggerItem } from "./Reveal";

export const Masters = () => (
  <section id="masters" className="py-24 lg:py-32 bg-card">
    <div className="container">
      <div className="text-center mb-14 max-w-2xl mx-auto">
        <Reveal>
          <p className="font-display italic text-primary text-lg">— наша команда —</p>
          <h2 className="font-display text-5xl lg:text-6xl text-foreground mt-3">[МАСТЕРА]</h2>
        </Reveal>
      </div>

      <Stagger className="flex lg:grid lg:grid-cols-4 gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-4 -mx-6 px-6 lg:mx-0 lg:px-0">
        {TEMPLATE_DATA.masters.map((m) => (
          <StaggerItem key={m.name} className="snap-center shrink-0 w-[78%] sm:w-[55%] lg:w-auto">
            <motion.article
              whileHover={{ rotate: 0, y: -6 }}
              initial={{ rotate: -1 }}
              transition={{ duration: 0.4 }}
              className="bg-background rounded-3xl shadow-soft hover:shadow-lift overflow-hidden h-full flex flex-col border border-primary/10"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <motion.img
                  src={m.photo}
                  alt={m.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                  loading="lazy"
                />
              </div>
              <div className="p-6 flex flex-col gap-2 flex-1">
                <h3 className="font-display text-2xl text-foreground">{m.name}</h3>
                <p className="font-display italic text-primary text-sm">{m.specialty}</p>
                <span className="self-start mt-1 rounded-full bg-card px-3 py-1 text-xs text-primary border border-primary/20">
                  {m.years} лет опыта
                </span>
                <p className="text-xs text-foreground/50 mt-2">{m.certs}</p>
                <a
                  href="#booking"
                  className="mt-4 text-center rounded-full border border-primary text-primary px-4 py-2 text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  Записаться
                </a>
              </div>
            </motion.article>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  </section>
);
