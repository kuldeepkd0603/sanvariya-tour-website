import { ArrowUpRight } from 'lucide-react';
import { config } from '../data/config';
import OptimizedImage from './OptimizedImage';

const serviceAltMap: Record<number, string> = {
  1: 'Mahakal Darshan taxi service Ujjain – early morning Bhasma Aarti pickup',
  2: 'Ujjain local sightseeing cab – Mahakal, Kal Bhairav, Ram Ghat tour',
  3: 'Indore airport taxi service – pickup and drop cab Ujjain Indore',
  4: 'Outstation taxi service Ujjain – Madhya Pradesh and all India cab',
  5: 'Religious pilgrimage tour taxi – Ujjain Omkareshwar Baglamukhi cab',
  6: 'Corporate cab service Ujjain – business travel with GST invoice',
  7: 'Wedding transportation Ujjain – baraat and guest cab service',
  8: 'Group travel Ujjain – Force Urbania and group coach booking',
};

const ServicesSection = () => (
  <section id="services" aria-labelledby="services-heading" className="py-16 lg:py-24 bg-brand-surface border-t border-brand-border">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <p className="eyebrow-accent mb-2.5">What We Offer</p>
        <h2 id="services-heading" className="section-heading mb-4">
          Cab &amp; Tour Services in Ujjain, Indore &amp; Dewas
        </h2>
        <div className="divider-accent mx-auto mb-5" />
        <p className="section-subheading">
          Dependable taxi and travel solutions for pilgrims, families, corporate guests, and group tours across
          Madhya Pradesh and all-India routes.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {config.services.map((s) => (
          <article
            key={s.id}
            className="group surface-card overflow-hidden hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col"
          >
            <div className="relative h-48 overflow-hidden bg-brand-surface">
              <OptimizedImage
                src={s.image}
                fallbackSrc={s.fallbackImage}
                alt={serviceAltMap[s.id] || s.name}
                width={440}
                height={220}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 bg-white/95 text-brand-accent text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full border border-brand-border">
                {s.category}
              </span>
            </div>

            <div className="p-5 flex flex-col flex-1">
              <h3 className="text-lg font-bold text-brand-ink mb-2 group-hover:text-brand-accent transition-colors">
                {s.name}
              </h3>
              <p className="text-brand-muted text-sm leading-relaxed mb-5 flex-1">{s.description}</p>

              <a
                href={`https://wa.me/${config.business.whatsapp}?text=Hello%20Sanvariya%20Tour%20%26%20Travels%20🙏%0AI%20want%20to%20enquire%20about:%20${encodeURIComponent(s.name)}%0APlease%20share%20details.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between pt-3 border-t border-brand-border text-sm font-semibold text-brand-accent hover:text-brand-accent-dark transition-colors"
              >
                <span>Enquire on WhatsApp</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
