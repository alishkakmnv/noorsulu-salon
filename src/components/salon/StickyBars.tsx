import { MessageCircle } from "lucide-react";

export const StickyBars = () => (
  <>
    <a
      href="#"
      aria-label="WhatsApp"
      className="fixed bottom-24 right-5 lg:bottom-6 z-40 h-14 w-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lift hover:scale-105 transition-transform"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
    <a
      href="#booking"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 btn-gold-shimmer text-foreground text-center font-medium py-4 shadow-lift"
    >
      Записаться онлайн
    </a>
  </>
);
