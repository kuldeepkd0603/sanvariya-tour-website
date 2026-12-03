import { useState, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import VehicleSection from './components/VehicleSection';
import DestinationsSection from './components/DestinationsSection';
import PackagesSection from './components/PackagesSection';
import LocalSeoSection from './components/LocalSeoSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import TestimonialsSection from './components/TestimonialsSection';
import FaqSection from './components/FaqSection';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

const Real3DEnvironment = lazy(() => import('./components/Real3DEnvironment'));

function App() {
  const [selectedVehicle, setSelectedVehicle] = useState('');

  const handleSelectVehicleForBooking = (vehicleName: string) => {
    setSelectedVehicle(vehicleName);
    const el = document.getElementById('booking-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-brand-ink">
      <Navbar />

      <main id="main-content">
        <Hero />
        <Suspense
          fallback={
            <section
              id="experience-3d"
              className="py-12 bg-brand-surface border-b border-brand-border text-center"
            >
              <p className="text-sm font-semibold text-brand-ink">
                Preparing Real-World 3D Environment Architecture…
              </p>
            </section>
          }
        >
          <Real3DEnvironment onSelectVehicleForBooking={handleSelectVehicleForBooking} />
        </Suspense>

        <AboutSection />
        <ServicesSection />
        <VehicleSection onSelectVehicleForBooking={handleSelectVehicleForBooking} />
        <DestinationsSection />
        <PackagesSection />
        <LocalSeoSection />
        <WhyChooseUsSection />
        <TestimonialsSection />
        <FaqSection />
        <BookingForm selectedVehicle={selectedVehicle} onVehicleChange={setSelectedVehicle} />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
