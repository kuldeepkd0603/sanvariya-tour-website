import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, MessageSquare } from 'lucide-react';
import { config } from '../data/config';
import OptimizedImage from './OptimizedImage';

const DestinationsSection = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="destinations"
      aria-labelledby="destinations-heading"
      className="py-20 lg:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="eyebrow-gold mb-3">Sacred &amp; Regional Destinations</p>
          <h2 id="destinations-heading" className="section-heading mb-4">
            Pilgrimage &amp; Darshan Destinations
          </h2>
          <div className="divider-gold mx-auto mb-5" />
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Book direct cabs from Ujjain for Jyotirlinga darshan, Shakti Peeth temples, and Madhya Pradesh
            heritage circuits.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {config.destinations.map((dest, idx) => (
            <motion.article
              key={dest.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: Math.min(idx * 0.06, 0.25) }}
              className="group relative rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover h-80 border border-brand-navy/10 bg-brand-navy"
            >
              <OptimizedImage
                src={dest.image}
                fallbackSrc={dest.fallbackImage}
                alt={`${dest.name} – taxi service from Ujjain, ${dest.city}`}
                width={540}
                height={340}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/45 to-transparent" />

              <div className="absolute top-4 left-4 bg-brand-navy/85 backdrop-blur-md text-brand-saffron border border-brand-saffron/35 text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1.5">
                <MapPin size={12} aria-hidden="true" />
                {dest.city}
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-brand-saffron-light text-sm font-medium font-devanagari mb-1">
                  {dest.hindi}
                </p>
                <h3 className="text-2xl font-semibold text-white mb-2">{dest.name}</h3>
                <p className="text-slate-200 text-sm leading-relaxed mb-4 line-clamp-2">
                  {dest.desc}
                </p>
                <a
                  href={`https://wa.me/${config.business.whatsapp}?text=Hello%20Sanvariya%20Tour%20%26%20Travels%20🙏%0AI%20want%20to%20book%20a%20cab%20for%20${encodeURIComponent(dest.name)},%20${encodeURIComponent(dest.city)}.%0APlease%20share%20vehicle%20options%20and%20fare.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-brand-saffron hover:text-white font-semibold transition-colors text-sm"
                >
                  <MessageSquare size={15} aria-hidden="true" />
                  Enquire Cab Availability →
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DestinationsSection;
