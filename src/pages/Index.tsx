import { Navbar } from "@/components/salon/Navbar";
import { Hero } from "@/components/salon/Hero";
import { Services } from "@/components/salon/Services";
import { Masters } from "@/components/salon/Masters";
import { Booking } from "@/components/salon/Booking";
import { Prices } from "@/components/salon/Prices";
import { Works } from "@/components/salon/Works";
import { Reviews } from "@/components/salon/Reviews";
import { Contacts } from "@/components/salon/Contacts";
import { Footer } from "@/components/salon/Footer";
import { StickyBars } from "@/components/salon/StickyBars";

const Index = () => (
  <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
    <Navbar />
    <Hero />
    <Services />
    <Works />
    <Masters />
    <Booking />
    <Prices />
    <Reviews />
    <Contacts />
    <Footer />
    <StickyBars />
  </main>
);

export default Index;
