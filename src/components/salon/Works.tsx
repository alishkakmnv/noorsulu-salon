import { Reveal, Stagger, StaggerItem } from "./Reveal";
import workLashes from "@/assets/work-lashes.png";
import workNails from "@/assets/work-nails.png";
import workLed from "@/assets/work-led.png";

const WORKS = [
  { image: workLashes, caption: "Наращивание ресниц" },
  { image: workNails, caption: "Маникюр гель-лак" },
  { image: workLed, caption: "LED-терапия лица" },
];

export const Works = () => (
  <section id="works" className="py-24 lg:py-32 bg-card">
    <div className="container">
      <div className="text-center mb-14 max-w-2xl mx-auto">
        <Reveal>
          <p className="font-display italic text-primary text-lg">— портфолио —</p>
          <h2 className="font-display text-5xl lg:text-6xl text-foreground mt-3">Наши работы</h2>
          <p className="font-display italic text-foreground/60 text-xl mt-4">
            Реальные результаты мастеров Beauty Club
          </p>
        </Reveal>
      </div>

      <Stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {WORKS.map((w) => (
          <StaggerItem key={w.caption}>
            <figure className="group bg-background border border-primary/15 rounded-3xl overflow-hidden shadow-soft hover:shadow-lift transition-shadow">
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={w.image}
                  alt={w.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              <figcaption className="p-5 font-display text-lg text-foreground text-center">
                {w.caption}
              </figcaption>
            </figure>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  </section>
);
