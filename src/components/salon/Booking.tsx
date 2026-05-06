import { useState } from "react";
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import { CalendarIcon, Check } from "lucide-react";
import { TEMPLATE_DATA } from "@/data/template";
import { Reveal } from "./Reveal";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const TIMES = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30", "19:00"];
const STEPS = ["Услуга", "Мастер", "Дата и контакты"];

export const Booking = () => {
  const [step, setStep] = useState(0);
  const [service, setService] = useState<string | null>(null);
  const [master, setMaster] = useState<string>("Любой мастер");
  const [date, setDate] = useState<Date | undefined>();
  const [time, setTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const next = () => setStep((s) => Math.min(s + 1, 2));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Заявка отправлена", {
      description: `Подтверждение придёт в WhatsApp за ${TEMPLATE_DATA.booking.confirmMinutes} минут.`,
    });
  };

  return (
    <section id="booking" className="py-24 lg:py-32">
      <div className="container max-w-4xl">
        <div className="text-center mb-12">
          <Reveal>
            <p className="font-display italic text-primary text-lg">— запись онлайн —</p>
            <h2 className="font-display text-4xl lg:text-6xl text-foreground mt-3">
              Запишитесь за 30 секунд
            </h2>
            <p className="font-display italic text-foreground/60 text-xl mt-4">
              Подтверждение в WhatsApp за {TEMPLATE_DATA.booking.confirmMinutes} минут
            </p>
          </Reveal>
        </div>

        <Reveal>
          <div className="bg-card rounded-3xl border border-primary/15 p-6 sm:p-10 shadow-soft">
            {/* Stepper */}
            <ol className="flex items-center gap-2 sm:gap-4 mb-10">
              {STEPS.map((label, i) => (
                <li key={label} className="flex items-center gap-2 sm:gap-4 flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "h-8 w-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors",
                        i <= step
                          ? "bg-primary text-primary-foreground"
                          : "bg-background text-primary/50 border border-primary/20"
                      )}
                    >
                      {i < step ? <Check className="h-4 w-4" /> : i + 1}
                    </span>
                    <span className="hidden sm:inline text-sm text-foreground/70">{label}</span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <span className={cn("flex-1 h-px", i < step ? "bg-primary" : "bg-primary/20")} />
                  )}
                </li>
              ))}
            </ol>

            <form onSubmit={submit}>
              {step === 0 && (
                <div>
                  <h3 className="font-display text-2xl text-foreground mb-5">Выберите услугу</h3>
                  <div className="flex flex-wrap gap-3">
                    {TEMPLATE_DATA.services.map((s) => (
                      <button
                        type="button"
                        key={s.name}
                        onClick={() => setService(s.name)}
                        className={cn(
                          "rounded-full px-5 py-2.5 text-sm border transition-all",
                          service === s.name
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-background border-primary/20 text-foreground hover:border-primary"
                        )}
                      >
                        {s.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 1 && (
                <div>
                  <h3 className="font-display text-2xl text-foreground mb-5">
                    Выберите мастера <span className="text-foreground/40 text-base font-body">(необязательно)</span>
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    {[{ name: "Любой мастер", photo: null }, ...TEMPLATE_DATA.masters].map((m) => (
                      <button
                        type="button"
                        key={m.name}
                        onClick={() => setMaster(m.name)}
                        className={cn(
                          "rounded-2xl p-3 border text-left transition-all",
                          master === m.name
                            ? "border-primary bg-background shadow-soft"
                            : "border-primary/15 bg-background hover:border-primary/40"
                        )}
                      >
                        <div className="aspect-square rounded-xl bg-card overflow-hidden mb-2 flex items-center justify-center">
                          {m.photo ? (
                            <img src={m.photo} alt={m.name} className="w-full h-full object-cover" loading="lazy" />
                          ) : (
                            <span className="font-display text-3xl text-primary">∞</span>
                          )}
                        </div>
                        <span className="text-xs text-foreground line-clamp-1">{m.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-2xl text-foreground mb-4">Дата</h3>
                    <Popover>
                      <PopoverTrigger asChild>
                        <button
                          type="button"
                          className={cn(
                            "w-full sm:w-auto inline-flex items-center gap-3 rounded-full border border-primary/30 bg-background px-5 py-3 text-left",
                            !date && "text-foreground/50"
                          )}
                        >
                          <CalendarIcon className="h-4 w-4 text-primary" />
                          {date ? format(date, "d MMMM yyyy", { locale: ru }) : "Выберите дату"}
                        </button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          disabled={(d) => d < new Date(new Date().setHours(0, 0, 0, 0))}
                          initialFocus
                          locale={ru}
                          className={cn("p-3 pointer-events-auto")}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl text-foreground mb-4">Время</h3>
                    <div className="flex flex-wrap gap-2">
                      {TIMES.map((t) => (
                        <button
                          type="button"
                          key={t}
                          onClick={() => setTime(t)}
                          className={cn(
                            "rounded-full px-4 py-2 text-sm border transition-all",
                            time === t
                              ? "bg-primary text-primary-foreground border-primary"
                              : "bg-background border-primary/20 text-foreground hover:border-primary"
                          )}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      required
                      placeholder="Ваше имя"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-full border border-primary/25 bg-background px-5 py-3 text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/40"
                    />
                    <input
                      required
                      type="tel"
                      placeholder="+7 (___) ___-__-__"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-full border border-primary/25 bg-background px-5 py-3 text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/40"
                    />
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between gap-4 mt-10">
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={back}
                    className="rounded-full px-5 py-2.5 text-sm text-foreground/70 hover:text-primary"
                  >
                    ← Назад
                  </button>
                ) : <span />}

                {step < 2 ? (
                  <button
                    type="button"
                    onClick={next}
                    disabled={step === 0 && !service}
                    className="btn-gold-shimmer rounded-full px-7 py-3 text-foreground font-medium shadow-soft disabled:opacity-50"
                  >
                    Далее →
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="btn-gold-shimmer rounded-full px-8 py-3.5 text-foreground font-medium shadow-soft w-full sm:w-auto"
                  >
                    Подтвердить запись
                  </button>
                )}
              </div>
            </form>

            <p className="text-center text-sm text-foreground/60 mt-8">
              Бесплатно · Без предоплаты · Отмена за {TEMPLATE_DATA.booking.cancelHours} часов
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
