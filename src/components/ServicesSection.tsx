import { motion, useReducedMotion } from 'framer-motion';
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
  8: 'Group travel Ujjain – Force Urbania and mini bus booking',
};

const ServicesSection = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-20 lg:py-28 bg-brand-navy text-white border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="eyebrow-gold mb-3">What We Offer</p>
          <h2 id="services-heading" className="section-heading mb-4">
            Cab &amp; Tour Services in Ujjain, Indore &amp; Dewas
          </h2>
          <div className="divider-gold mx-auto mb-5" />
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Dependable taxi and travel solutions for pilgrims, families, corporate guests, and wedding
            groups across Madhya Pradesh and all-India routes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {config.services.map((s, index) => (
            <motion.article
              key={s.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.25) }}
              className="group card-dark rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-48 overflow-hidden bg-brand-obsidian">
                <OptimizedImage
                  src={s.image}
                  fallbackSrc={s.fallbackImage}
                  alt={serviceAltMap[s.id] || s.name}
                  width={440}
                  height={220}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-obsidian/90 via-brand-obsidian/25 to-transparent" />
                <span className="absolute top-3.5 left-3.5 bg-brand-obsidian/85 text-brand-saffron text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-sm border border-brand-saffron/30">
                  {s.category}
                </span>
              </div>

              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-brand-saffron transition-colors">
                  {s.name}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-5 flex-1">{s.description}</p>

                <a
                  href={`https://wa.me/${config.business.whatsapp}?text=Hello%20Sanvariya%20Tour%20%26%20Travels%20🙏%0AI%20want%20to%20enquire%20about:%20${encodeURIComponent(s.name)}%0APlease%20share%20details.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between pt-3 border-t border-white/10 text-sm font-semibold text-brand-saffron hover:text-white transition-colors"
                >
                  <span>Enquire on WhatsApp</span>
                  <ArrowUpRight size={16} className="text-brand-saffron" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
