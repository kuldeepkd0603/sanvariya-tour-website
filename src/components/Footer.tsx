import { Phone, Mail, MapPin, MessageSquare, Clock } from 'lucide-react';
import { config } from '../data/config';
import OptimizedImage from './OptimizedImage';

const CURRENT_YEAR = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className="bg-white text-brand-muted pt-16 pb-8 border-t border-brand-border" aria-label="Site footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Original Brand & Logo */}
          <div itemScope itemType="https://schema.org/TaxiService">
            <a href="#home" aria-label="Sanvariya Tour & Travels – Home" className="inline-block mb-4">
              <OptimizedImage
                src="/images/logo.webp"
                fallbackSrc="/images/logo.png"
                alt="Sanvariya Tour and Travels – Taxi Service Ujjain"
                width={160}
                height={64}
                className="h-14 object-contain"
              />
            </a>
            <p className="mb-1 text-brand-ink font-bold" itemProp="name">
              {config.business.name}
            </p>
            <p className="mb-3 text-brand-accent text-xs font-semibold italic" itemProp="description">
              {config.business.tagline}
            </p>
            <p className="text-brand-muted text-sm mb-6 leading-relaxed">
              Trusted taxi &amp; cab service in <strong className="text-brand-ink">Ujjain</strong>,{' '}
              <strong className="text-brand-ink">Indore</strong> &amp;{' '}
              <strong className="text-brand-ink">Dewas</strong>. Pilgrimage tours, outstation travel, and
              airport transfers 24×7.
            </p>
            <div className="flex gap-3">
              <a
                href={`https://wa.me/${config.business.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="w-10 h-10 rounded-full bg-brand-surface border border-brand-border text-brand-ink flex items-center justify-center hover:bg-brand-accent hover:text-white hover:border-brand-accent transition-colors"
              >
                <MessageSquare size={18} aria-hidden="true" />
              </a>
              <a
                href={`tel:${config.business.phone.replace(/[^0-9+]/g, '')}`}
                aria-label="Call us"
                className="w-10 h-10 rounded-full bg-brand-surface border border-brand-border text-brand-ink flex items-center justify-center hover:bg-brand-accent hover:text-white hover:border-brand-accent transition-colors"
              >
                <Phone size={18} aria-hidden="true" />
              </a>
              <a
                href={`mailto:${config.business.email}`}
                aria-label="Email us"
                className="w-10 h-10 rounded-full bg-brand-surface border border-brand-border text-brand-ink flex items-center justify-center hover:bg-brand-accent hover:text-white hover:border-brand-accent transition-colors"
              >
                <Mail size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Quick links">
            <h4 className="text-sm font-bold uppercase tracking-wider text-brand-ink mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#home" className="hover:text-brand-accent transition-colors">Home</a></li>
              <li><a href="#experience-3d" className="hover:text-brand-accent transition-colors">3D Office &amp; Fleet</a></li>
              <li><a href="#about" className="hover:text-brand-accent transition-colors">About Us</a></li>
              <li><a href="#vehicles" className="hover:text-brand-accent transition-colors">Our Fleet</a></li>
              <li><a href="#services" className="hover:text-brand-accent transition-colors">Services</a></li>
              <li><a href="#destinations" className="hover:text-brand-accent transition-colors">Destinations</a></li>
              <li><a href="#packages" className="hover:text-brand-accent transition-colors">Tour Packages</a></li>
              <li><a href="#faq" className="hover:text-brand-accent transition-colors">FAQ</a></li>
            </ul>
          </nav>

          {/* Popular Services */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-brand-ink mb-4">Services &amp; Routes</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#booking-form" className="hover:text-brand-accent transition-colors">Taxi Service in Ujjain</a></li>
              <li><a href="#booking-form" className="hover:text-brand-accent transition-colors">Mahakal Darshan Cab</a></li>
              <li><a href="#booking-form" className="hover:text-brand-accent transition-colors">Ujjain to Indore Taxi</a></li>
              <li><a href="#booking-form" className="hover:text-brand-accent transition-colors">Ujjain to Omkareshwar Cab</a></li>
              <li><a href="#service-areas" className="hover:text-brand-accent transition-colors">Taxi Service in Indore</a></li>
              <li><a href="#service-areas" className="hover:text-brand-accent transition-colors">Taxi Service in Dewas</a></li>
              <li><a href="#packages" className="hover:text-brand-accent transition-colors">Pilgrimage Tour Packages</a></li>
              <li><a href="#booking-form" className="hover:text-brand-accent transition-colors">Outstation Cab Service</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div itemScope itemType="https://schema.org/TaxiService">
            <h4 className="text-sm font-bold uppercase tracking-wider text-brand-ink mb-4">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-brand-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p itemProp="areaServed" className="text-brand-ink font-semibold">Service Area</p>
                  <p>Ujjain, Indore &amp; Dewas, Madhya Pradesh</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-brand-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <a
                    href={`tel:${config.business.phone.replace(/[^0-9+]/g, '')}`}
                    itemProp="telephone"
                    className="hover:text-brand-accent text-brand-ink font-medium transition-colors block"
                  >
                    {config.business.phone} ({config.business.phoneName})
                  </a>
                  <a
                    href={`tel:${config.business.secondaryPhone.replace(/[^0-9+]/g, '')}`}
                    className="hover:text-brand-accent text-brand-ink font-medium transition-colors block mt-1"
                  >
                    {config.business.secondaryPhone} ({config.business.secondaryPhoneName})
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <MessageSquare size={18} className="text-brand-accent flex-shrink-0" aria-hidden="true" />
                <a
                  href={`https://wa.me/${config.business.whatsapp}?text=Hello%20Sanvariya%20Tour%20%26%20Travels%20🙏%0AI%20want%20to%20book%20a%20taxi%20in%20Ujjain.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-accent transition-colors"
                >
                  WhatsApp: +{config.business.whatsapp}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-brand-accent flex-shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${config.business.email}`}
                  itemProp="email"
                  className="hover:text-brand-accent transition-colors"
                >
                  {config.business.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={18} className="text-brand-accent flex-shrink-0" aria-hidden="true" />
                <span itemProp="openingHours" content="Mo-Su 00:00-23:59">
                  Available 24×7 — including early morning
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-border pt-8 flex flex-col md:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
          <p>© {CURRENT_YEAR} {config.business.name}. All rights reserved.</p>
          <p className="text-center">
            Taxi Service in <a href="#home" className="hover:text-brand-accent transition-colors">Ujjain</a> ·{' '}
            <a href="#service-areas" className="hover:text-brand-accent transition-colors">Indore</a> ·{' '}
            <a href="#service-areas" className="hover:text-brand-accent transition-colors">Dewas</a>
          </p>
          <p>
            <a href="/sitemap.xml" className="hover:text-brand-accent transition-colors" target="_blank" rel="noopener">
              Sitemap
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
