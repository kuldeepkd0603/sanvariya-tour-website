import { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageSquare, Car } from 'lucide-react';
import { config } from '../data/config';
import OptimizedImage from './OptimizedImage';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      aria-label="Main navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-obsidian/95 backdrop-blur-xl border-b border-white/10 shadow-2xl py-2'
          : 'bg-brand-obsidian/85 backdrop-blur-md border-b border-white/5 py-2.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 md:h-16">
          {/* Original Business Logo */}
          <a href="#home" className="flex items-center gap-3 flex-shrink-0 group" aria-label="Sanvariya Tour & Travels Home">
            <div className="bg-white/95 rounded-xl px-2.5 py-1 shadow-md transition-transform duration-300 group-hover:scale-[1.02]">
              <OptimizedImage
                src="/images/logo.webp"
                fallbackSrc="/images/logo.png"
                alt="Sanvariya Tour & Travels Logo"
                width={140}
                height={48}
                loading="eager"
                fetchPriority="high"
                className="object-contain h-8 md:h-10"
              />
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-7">
            {config.navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-200 hover:text-brand-saffron transition-colors duration-200 whitespace-nowrap tracking-wide"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right CTA Controls */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={`tel:${config.business.phone.replace(/\s/g, '')}`}
              className="flex items-center gap-2 text-sm text-slate-200 hover:text-brand-saffron transition-colors px-3 py-2 rounded-full border border-white/15 hover:border-brand-saffron/45"
              aria-label={`Call ${config.business.phoneName}`}
            >
              <Phone size={15} className="text-brand-saffron" />
              <span className="hidden xl:inline font-medium">{config.business.phone}</span>
            </a>
            <a
              href="#booking-form"
              className="flex items-center gap-2 bg-brand-saffron hover:bg-brand-gold text-brand-obsidian px-5 py-2 rounded-full text-sm font-bold transition-all shadow-gold hover:-translate-y-0.5 whitespace-nowrap"
            >
              <Car size={16} />
              Book Your Ride
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-brand-obsidian/98 backdrop-blur-xl border-t border-white/10 shadow-2xl">
          <div className="px-4 py-4 space-y-1">
            {config.navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block py-3 px-4 text-slate-200 hover:text-brand-saffron hover:bg-white/5 rounded-xl transition-colors font-medium text-base"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#booking-form"
              onClick={() => setIsOpen(false)}
              className="block py-3 px-4 text-brand-obsidian bg-brand-saffron rounded-xl font-bold text-center mt-2"
            >
              Book Your Ride
            </a>
          </div>
          <div className="px-4 py-4 flex gap-3 border-t border-white/10">
            <a
              href={`tel:${config.business.phone.replace(/\s/g, '')}`}
              className="flex-1 flex items-center justify-center gap-2 bg-white/10 text-white py-3 rounded-xl font-semibold text-sm"
            >
              <Phone size={16} className="text-brand-saffron" /> Call Now
            </a>
            <a
              href={`https://wa.me/${config.business.whatsapp}?text=Hello%20Sanvariya%20Tour%20%26%20Travels,%20I%20want%20to%20book%20a%20cab.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-xl font-semibold text-sm"
            >
              <MessageSquare size={16} /> WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
