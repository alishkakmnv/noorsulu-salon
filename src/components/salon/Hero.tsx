import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { TEMPLATE_DATA } from "@/data/template";

export const Hero = () => {
  const h = TEMPLATE_DATA.hero;
  return (
    <section id="top" className="relative pt-32 pb-20 lg:min-h-screen lg:pt-40 overflow-hidden">
      <div className="blob bg-accent w-[420px] h-[420px] -top-20 -left-20 animate-blob-drift" />
      <div className="blob bg-gold/40 w-[360px] h-[360px] bottom-0 right-10 animate-blob-drift" />

      <div className="container relative grid lg:grid-cols-[55fr_45fr] gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="font-display italic text-primary text-base mb-6">
            — {h.eyebrow} —
          </p>
          <h1 className="font-display text-foreground leading-[0.95] text-5xl sm:text-6xl lg:text-[6.5rem]">
            {h.headline}
          </h1>
          <p className="font-display italic text-primary text-3xl sm:text-4xl lg:text-5xl mt-2">
            {h.accentLine}
          </p>
          <p className="mt-8 max-w-[460px] text-[17px] text-foreground/70 leading-relaxed">
            {h.subheadline}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#booking"
              className="btn-gold-shimmer rounded-full px-7 py-3.5 text-foreground font-medium shadow-soft"
            >
              Записаться онлайн
            </a>
            <a
              href="#prices"
              className="rounded-full border border-primary text-primary px-7 py-3.5 font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              Посмотреть прайс
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-foreground/70">
            <span className="inline-flex items-center gap-1.5 text-primary">
              <Star className="h-4 w-4 fill-primary" /> {h.rating} на 2GIS
            </span>
            <span className="text-primary/40">·</span>
            <span>{h.reviews}+ отзывов</span>
            <span className="text-primary/40">·</span>
            <span>{h.years} лет работы</span>
          </div>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.95, rotate: 0 }}
          animate={{ opacity: 1, scale: 1, rotate: -2 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
        >
          <div className="relative aspect-square rounded-[2rem] overflow-hidden shadow-lift">
            <img
              src={h.image}
              alt="Интерьер салона красоты"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>
          <motion.div
            className="absolute -top-4 -left-6 bg-card border border-primary/20 rounded-2xl px-4 py-2 shadow-soft"
            initial={{ rotate: 0 }}
            animate={{ rotate: 3 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <span className="text-sm text-primary font-medium">✓ {h.badge}</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
