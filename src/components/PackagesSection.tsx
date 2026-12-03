import { useState } from 'react';
import { MessageSquare, Clock, Car, MapPin, CheckCircle, XCircle, ChevronDown } from 'lucide-react';
import { config } from '../data/config';
import OptimizedImage from './OptimizedImage';

type PackageItem = (typeof config.packages)[0];

const typeColors: Record<string, string> = {
  Local: 'bg-brand-teal text-white',
  Outstation: 'bg-brand-navy text-white',
  'Local + Outstation': 'bg-brand-charcoal text-brand-saffron-light',
};

const PackageCard = ({ pkg }: { pkg: PackageItem }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="group bg-white rounded-2xl shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 overflow-hidden border border-brand-navy/10 flex flex-col">
      <div className="relative h-52 overflow-hidden bg-brand-navy">
        <OptimizedImage
          src={pkg.image}
          fallbackSrc={pkg.fallbackImage}
          alt={`${pkg.name} – taxi package from Ujjain by Sanvariya Tour & Travels`}
          width={480}
          height={208}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/30 to-transparent" />

        <div
          className={`absolute top-3.5 left-3.5 text-xs font-semibold px-3 py-1 rounded-full ${
            typeColors[pkg.type] ?? 'bg-brand-navy text-white'
          }`}
        >
          {pkg.type}
        </div>

        <div className="absolute top-3.5 right-3.5 bg-brand-navy/85 text-white text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm flex items-center gap-1.5 border border-white/15">
          <Clock size={12} className="text-brand-saffron" /> {pkg.duration}
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-5">
          <p className="text-brand-saffron-light text-xs font-medium font-devanagari mb-0.5">
            {pkg.subtitle}
          </p>
          <h3 className="text-xl font-semibold text-white leading-tight">{pkg.name}</h3>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <p className="text-slate-600 text-sm leading-relaxed mb-4">{pkg.description}</p>

        <div className="mb-4">
          <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest mb-2">
            Route Highlights
          </p>
          <div className="flex flex-wrap gap-1.5">
            {pkg.highlights.map((h) => (
              <span
                key={h}
                className="inline-flex items-center gap-1 text-xs bg-brand-cream text-brand-navy border border-brand-navy/10 px-2.5 py-0.5 rounded-full"
              >
                <MapPin size={10} className="text-brand-gold" /> {h}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 mb-4 text-xs font-medium text-slate-600">
          <Car size={15} className="text-brand-gold flex-shrink-0" />
          <span>{pkg.vehicles.join(' · ')}</span>
        </div>

        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          className="flex items-center justify-between w-full text-xs font-semibold text-brand-navy bg-brand-cream hover:bg-brand-stone px-3.5 py-2.5 rounded-xl transition mb-3"
        >
          <span>Inclusions &amp; Exclusions</span>
          <ChevronDown size={14} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />
        </button>

        {expanded && (
          <div className="mb-4 grid grid-cols-1 gap-3 text-xs bg-brand-cream/60 p-3.5 rounded-xl border border-brand-navy/8">
            <div>
              <p className="font-semibold text-brand-teal mb-1 flex items-center gap-1">
                <CheckCircle size={12} /> Included
              </p>
              <ul className="space-y-1 text-slate-600 pl-4">
                {pkg.inclusions.map((i) => (
                  <li key={i} className="list-disc">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-semibold text-rose-700 mb-1 flex items-center gap-1">
                <XCircle size={12} /> Excluded
              </p>
              <ul className="space-y-1 text-slate-600 pl-4">
                {pkg.exclusions.map((e) => (
                  <li key={e} className="list-disc">
                    {e}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <a
          href={`https://wa.me/${config.business.whatsapp}?text=I%20want%20to%20get%20a%20quote%20for%20the%20${encodeURIComponent(pkg.name)}%20package%20(${encodeURIComponent(pkg.duration)}).%20Please%20share%20pricing%20details.`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto w-full flex items-center justify-center gap-2 bg-brand-navy hover:bg-brand-navy-light text-white text-center py-3 rounded-xl font-semibold text-sm transition-colors"
        >
          <MessageSquare size={15} className="text-brand-saffron" /> Get Free Quote
        </a>
      </div>
    </article>
  );
};

const PackagesSection = () => (
  <section
    id="packages"
    aria-labelledby="packages-heading"
    className="py-20 lg:py-28 bg-brand-cream border-t border-brand-navy/5"
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <p className="eyebrow-gold mb-3">Curated Itineraries</p>
        <h2 id="packages-heading" className="section-heading mb-4">
          Ujjain Pilgrimage &amp; Tour Packages
        </h2>
        <div className="divider-gold mx-auto mb-5" />
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
          Organised pilgrimage and sightseeing packages — from local Ujjain Mahakal darshan to Omkareshwar,
          Baglamukhi, Khatu Shyam, Somnath, and Pavagadh.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {config.packages.map((pkg) => (
          <PackageCard key={pkg.id} pkg={pkg} />
        ))}
      </div>

      <div className="text-center mt-12">
        <p className="text-slate-600 text-sm mb-4">Planning a multi-city family or temple itinerary?</p>
        <a
          href={`https://wa.me/${config.business.whatsapp}?text=I%20want%20to%20create%20a%20custom%20tour%20package.%20Please%20help%20me%20plan.`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border-2 border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white px-8 py-3 rounded-full font-bold text-sm transition-all"
        >
          <MessageSquare size={17} /> Request Custom Package
        </a>
      </div>
    </div>
  </section>
);

export default PackagesSection;
