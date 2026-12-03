import { MapPin, MessageSquare } from 'lucide-react';
import { config } from '../data/config';
import OptimizedImage from './OptimizedImage';

const DestinationsSection = () => (
  <section id="destinations" aria-labelledby="destinations-heading" className="py-16 lg:py-24 bg-brand-surface border-t border-brand-border">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <p className="eyebrow-accent mb-2.5">Destinations</p>
        <h2 id="destinations-heading" className="section-heading mb-4">
          Pilgrimage &amp; Darshan Destinations
        </h2>
        <div className="divider-accent mx-auto mb-5" />
        <p className="section-subheading">
          Book direct cabs from Ujjain for Jyotirlinga darshan, Shakti Peeth temples, and Madhya Pradesh
          heritage circuits.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {config.destinations.map((dest) => (
          <article
            key={dest.id}
            className="group surface-card overflow-hidden hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col"
          >
            <div className="relative h-56 overflow-hidden bg-brand-surface">
              <OptimizedImage
                src={dest.image}
                fallbackSrc={dest.fallbackImage}
                alt={`${dest.name} – taxi service from Ujjain, ${dest.city}`}
                width={540}
                height={320}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3.5 left-3.5 bg-white/95 text-brand-ink border border-brand-border text-xs font-semibold px-3 py-1 rounded-full inline-flex items-center gap-1.5">
                <MapPin size={12} className="text-brand-accent" aria-hidden="true" />
                {dest.city}
              </span>
            </div>

            <div className="p-6 flex flex-col flex-1">
              <p className="text-brand-accent text-xs font-semibold font-devanagari mb-1">{dest.hindi}</p>
              <h3 className="text-xl font-bold text-brand-ink mb-2">{dest.name}</h3>
              <p className="text-brand-muted text-sm leading-relaxed mb-5 flex-1">{dest.desc}</p>

              <a
                href={`https://wa.me/${config.business.whatsapp}?text=Hello%20Sanvariya%20Tour%20%26%20Travels%20🙏%0AI%20want%20to%20book%20a%20cab%20for%20${encodeURIComponent(dest.name)},%20${encodeURIComponent(dest.city)}.%0APlease%20share%20vehicle%20options%20and%20fare.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-brand-accent hover:text-brand-accent-dark font-semibold text-sm pt-3 border-t border-brand-border transition-colors"
              >
                <MessageSquare size={15} aria-hidden="true" />
                Enquire Cab Availability →
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default DestinationsSection;
