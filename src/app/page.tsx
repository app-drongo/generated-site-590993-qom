import Hero from '@/components/Hero';
import Features from '@/components/Features';
import About from '@/components/About';
import Services from '@/components/Services';
import Pricing from '@/components/Pricing';

export default function PhotographyMasterclassPage() {
  return (
    <main className="min-h-screen">
      <section id="hero" className="scroll-mt-16">
        <Hero />
      </section>
      <section id="features" className="scroll-mt-16">
        <Features />
      </section>
      <section id="about" className="scroll-mt-16">
        <About />
      </section>
      <section id="services" className="scroll-mt-16">
        <Services />
      </section>
      <section id="pricing" className="scroll-mt-16">
        <Pricing />
      </section>
    </main>
  );
}