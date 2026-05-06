import { TEMPLATE_DATA } from "@/data/template";
import { Reveal } from "./Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Prices = () => (
  <section id="prices" className="py-24 lg:py-32 bg-card">
    <div className="container max-w-4xl">
      <div className="text-center mb-12">
        <Reveal>
          <h2 className="font-display text-4xl lg:text-6xl text-foreground">Прайс-лист</h2>
        </Reveal>
      </div>

      <Reveal>
        <Accordion type="single" collapsible className="space-y-3">
          {TEMPLATE_DATA.priceList.map((cat) => (
            <AccordionItem
              key={cat.category}
              value={cat.category}
              className="bg-background border border-primary/15 rounded-3xl px-6 shadow-soft data-[state=open]:shadow-lift"
            >
              <AccordionTrigger className="font-display text-xl text-foreground hover:text-primary hover:no-underline py-5">
                {cat.category}
              </AccordionTrigger>
              <AccordionContent className="pb-5">
                <ul className="space-y-3">
                  {cat.items.map((it) => (
                    <li
                      key={it.name}
                      className="flex items-baseline gap-3 text-foreground/80"
                    >
                      <span className="text-sm">{it.name}</span>
                      <span className="flex-1 border-b border-dotted border-primary/30" />
                      <span className="font-display italic text-primary text-lg">
                        {it.price} ₽
                      </span>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <p className="text-center font-display italic text-foreground/60 mt-8">
          {TEMPLATE_DATA.priceNote}
        </p>
      </Reveal>
    </div>
  </section>
);
