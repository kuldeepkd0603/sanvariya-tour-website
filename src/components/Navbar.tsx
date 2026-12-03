import { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageSquare } from 'lucide-react';
import { config } from '../data/config';
import OptimizedImage from './OptimizedImage';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      aria-label="Main navigation"
      className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-brand-border transition-shadow duration-200 ${
        isScrolled ? 'shadow-soft' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Original Business Logo */}
          <a
            href="#home"
            className="flex items-center gap-3 flex-shrink-0"
            aria-label="Sanvariya Tour & Travels Home"
          >
            <OptimizedImage
              src="/images/logo.webp"
              fallbackSrc="/images/logo.png"
              alt="Sanvariya Tour & Travels Logo"
              width={155}
              height={52}
              loading="eager"
              fetchPriority="high"
              className="object-contain h-10 md:h-12"
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-7">
            {config.navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-brand-ink hover:text-brand-accent transition-colors whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={`tel:${config.business.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-brand-ink hover:text-brand-accent transition-colors px-3 py-2 rounded-full border border-brand-border"
            >
              <Phone size={15} className="text-brand-accent" />
              <span className="hidden xl:inline">{config.business.phone}</span>
            </a>
            <a
              href="#booking-form"
              className="inline-flex items-center justify-center bg-brand-accent hover:bg-brand-accent-dark text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-colors shadow-sm whitespace-nowrap"
            >
              Book Your Ride
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="lg:hidden text-brand-ink p-2 rounded-lg hover:bg-brand-surface transition-colors"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-brand-border shadow-lg">
          <div className="px-4 py-3 space-y-1">
            {config.navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block py-3 px-4 text-brand-ink hover:text-brand-accent hover:bg-brand-surface rounded-xl transition-colors font-medium text-base"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#experience-3d"
              onClick={() => setIsOpen(false)}
              className="block py-3 px-4 text-brand-accent hover:bg-brand-accent-soft rounded-xl transition-colors font-semibold text-base"
            >
              3D Office &amp; Fleet
            </a>
            <a
              href="#booking-form"
              onClick={() => setIsOpen(false)}
              className="block py-3 px-4 text-white bg-brand-accent rounded-xl font-semibold text-center mt-2"
            >
              Book Your Ride
            </a>
          </div>
          <div className="px-4 py-4 flex gap-3 border-t border-brand-border">
            <a
              href={`tel:${config.business.phone.replace(/\s/g, '')}`}
              className="flex-1 flex items-center justify-center gap-2 bg-brand-surface text-brand-ink border border-brand-border py-3 rounded-xl font-semibold text-sm"
            >
              <Phone size={16} className="text-brand-accent" /> Call Us
            </a>
            <a
              href={`https://wa.me/${config.business.whatsapp}?text=Hello%20Sanvariya%20Tour%20%26%20Travels,%20I%20want%20to%20book%20a%20cab.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-brand-accent text-white py-3 rounded-xl font-semibold text-sm"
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
