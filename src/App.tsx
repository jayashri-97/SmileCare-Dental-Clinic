import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { AppointmentSection } from './components/AppointmentSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSelectService = useCallback((serviceTitle: string) => {
    setSelectedService(serviceTitle);
  }, []);

  const handleServiceConsumed = useCallback(() => {
    setSelectedService('');
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <Header />

      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectService={handleSelectService} />
        <WhyChooseUsSection />
        <TestimonialsSection />
        <AppointmentSection
          selectedService={selectedService}
          onServiceConsumed={handleServiceConsumed}
        />
        <ContactSection />
      </main>

      <Footer onSelectService={handleSelectService} />

      {/* Back-to-top floating button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        className={`fixed right-5 bottom-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-teal-600 text-white shadow-lg shadow-teal-700/25 transition-all duration-300 hover:bg-teal-700 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 ${
          showScrollTop
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <ArrowUp className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );
}
