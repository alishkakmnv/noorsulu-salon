import { Star } from "lucide-react";
import { TEMPLATE_DATA } from "@/data/template";
import { Reveal, Stagger, StaggerItem } from "./Reveal";

const ROTATIONS = ["-rotate-1", "rotate-0", "rotate-1", "-rotate-[0.5deg]"];

export const Reviews = () => (
  <section id="reviews" className="py-24 lg:py-32">
    <div className="container max-w-6xl">
      <div className="text-center mb-14">
        <Reveal>
          <p className="font-display italic text-primary text-lg">— отзывы гостей —</p>
          <h2 className="font-display text-4xl lg:text-6xl text-foreground mt-3">
            Что говорят клиенты
          </h2>
          <p className="text-foreground/60 mt-4">
            <span className="text-primary font-medium">{TEMPLATE_DATA.hero.rating}/5</span> на 2GIS · {TEMPLATE_DATA.hero.reviews} отзывов
          </p>
        </Reveal>
      </div>

      <Stagger className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {TEMPLATE_DATA.reviews.map((r, i) => (
          <StaggerItem key={i} className={ROTATIONS[i % ROTATIONS.length]}>
            <article className="bg-background border border-primary/20 rounded-3xl p-6 shadow-soft hover:shadow-lift transition-shadow h-full flex flex-col">
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: r.stars }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="font-display italic text-lg text-foreground/85 leading-relaxed flex-1">
                «{r.text}»
              </p>
              <div className="my-5 h-px bg-primary/20" />
              <div className="flex items-center gap-3">
                <span className="h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-display text-sm">
                  {r.initials}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground font-medium truncate">{r.name}</p>
                  <p className="text-xs text-foreground/50 truncate">{r.detail}</p>
                </div>
              </div>
              <p className="text-xs text-foreground/40 mt-3">{r.date}</p>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  </section>
);
