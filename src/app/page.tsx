import { Benefits } from "./components/sections/Benefits";
import { ContactSection } from "./components/sections/ContactSection";
import { HeroSection } from "./components/sections/HeroSection";
import { ProductsGrid } from "./components/sections/ProductsGrid";
import { Testimonials } from './components/sections/Testimonials';
import { GoogleBusinessCard } from "./components/sections/GoogleBusinessCard";
import { CallToActionSection } from "./components/sections/CallToActionSection";
import { Footer } from "./components/layout/Footer";



export default function Home() {
  return (
    <>
      <HeroSection />
      <ProductsGrid />
      <Benefits />
      <Testimonials />
      <GoogleBusinessCard />
      <ContactSection />
      <CallToActionSection />
      <Footer />
    </>
  );
}