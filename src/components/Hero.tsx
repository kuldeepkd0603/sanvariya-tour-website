import { ArrowRight, Car, Phone } from 'lucide-react';
import { config } from '../data/config';

const Hero = () => {
  return (
    <section
      id="home"
      aria-label="Sanvariya Tour & Travels Ujjain"
      className="bg-white pt-20 pb-4 lg:pt-24 lg:pb-6 border-b border-brand-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 py-3">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent-soft border border-brand-border mb-2">
              <span className="w-2 h-2 rounded-full bg-brand-saffron" />
              <span className="text-xs font-semibold text-brand-ink font-devanagari">
                {config.business.devotionalLine} · Ujjain, Madhya Pradesh · 24×7 Dispatch
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-brand-ink tracking-tight">
              {config.business.heroHeadline}
            </h1>
            <p className="text-sm sm:text-base text-brand-muted mt-1">
              {config.business.heroSubheading}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
            <a
              href="#booking-form"
              id="hero-book-btn"
              className="inline-flex items-center justify-center gap-2 bg-brand-accent hover:bg-brand-accent-dark text-white px-5 py-2.5 rounded-full font-semibold text-sm transition-colors shadow-sm"
            >
              Plan Your Journey
              <ArrowRight size={15} />
            </a>
            <a
              href="#vehicles"
              className="inline-flex items-center justify-center gap-2 bg-brand-surface hover:bg-brand-border/60 text-brand-ink border border-brand-border px-5 py-2.5 rounded-full font-semibold text-sm transition-colors"
            >
              <Car size={16} className="text-brand-saffron" />
              Explore Our Fleet
            </a>
            <a
              href={`tel:${config.business.phone.replace(/\s/g, '')}`}
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink hover:text-brand-saffron px-3 py-2"
            >
              <Phone size={15} className="text-brand-saffron" />
              {config.business.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
