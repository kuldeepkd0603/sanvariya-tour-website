import { useState, useEffect, lazy, Suspense } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import VehicleSection from './components/VehicleSection';
import ServicesSection from './components/ServicesSection';
import DestinationsSection from './components/DestinationsSection';
import PackagesSection from './components/PackagesSection';
import JourneySection from './components/JourneySection';
import LocalSeoSection from './components/LocalSeoSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import TestimonialsSection from './components/TestimonialsSection';
import FaqSection from './components/FaqSection';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

// Lazy-load heavy 3D WebGL scene so initial load & Core Web Vitals stay fast
const OfficeFleetShowcase = lazy(() => import('./components/OfficeFleetShowcase'));

function App() {
  const [selectedVehicle, setSelectedVehicle] = useState('');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || window.innerWidth < 768) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const handleSelectVehicleForBooking = (vehicleName: string) => {
    setSelectedVehicle(vehicleName);
    const el = document.getElementById('booking-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-brand-cream font-sans text-brand-charcoal">
      <Navbar />
      <main id="main-content">
        {/* Section 01: Cinematic Hero */}
        <Hero onSelectVehicleForBooking={handleSelectVehicleForBooking} />

        {/* Section 02: About Sanvariya Travels */}
        <AboutSection />

        {/* Section 03: Real 6-Vehicle Fleet Gallery */}
        <VehicleSection onSelectVehicleForBooking={handleSelectVehicleForBooking} />

        {/* Section 04: Sanvariya Office & Complete Fleet 3D Experience (Lazy-Loaded) */}
        <Suspense
          fallback={
            <section id="fleet-showcase" className="py-20 bg-brand-navy text-white text-center">
              <p className="text-sm text-slate-300">Loading 3D Fleet Forecourt Showcase…</p>
            </section>
          }
        >
          <OfficeFleetShowcase onSelectVehicleForBooking={handleSelectVehicleForBooking} />
        </Suspense>

        {/* Section 05: Our Services */}
        <ServicesSection />

        {/* Section 06: Destinations & Curated Pilgrimage Packages */}
        <DestinationsSection />
        <PackagesSection />

        {/* Section 07: Journey Experience & Coverage Routes */}
        <JourneySection />
        <LocalSeoSection />

        {/* Section 08: Why Choose Us & FAQ */}
        <WhyChooseUsSection />
        <FaqSection />

        {/* Section 09: Customer Testimonials */}
        <TestimonialsSection />

        {/* Section 10: Booking and Contact */}
        <BookingForm selectedVehicle={selectedVehicle} onVehicleChange={setSelectedVehicle} />
      </main>

      {/* Section 11: Footer */}
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
