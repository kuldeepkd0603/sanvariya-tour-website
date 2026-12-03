import { useState } from 'react';
import { MessageSquare, Clock, Car, MapPin, CheckCircle, XCircle, ChevronDown } from 'lucide-react';
import { config } from '../data/config';
import OptimizedImage from './OptimizedImage';

type PackageItem = (typeof config.packages)[0];

const typeColors: Record<string, string> = {
  Local: 'bg-brand-accent-soft text-brand-accent-dark border border-brand-accent/25',
  Outstation: 'bg-white text-brand-ink border border-brand-border',
  'Local + Outstation': 'bg-brand-surface text-brand-ink border border-brand-border',
};

const PackageCard = ({ pkg }: { pkg: PackageItem }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="group surface-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
      <div className="relative h-52 overflow-hidden bg-brand-surface">
        <OptimizedImage
          src={pkg.image}
          fallbackSrc={pkg.fallbackImage}
          alt={`${pkg.name} – taxi package from Ujjain by Sanvariya Tour & Travels`}
          width={480}
          height={208}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        <div
          className={`absolute top-3.5 left-3.5 text-xs font-semibold px-3 py-1 rounded-full ${
            typeColors[pkg.type] ?? 'bg-white text-brand-ink'
          }`}
        >
          {pkg.type}
        </div>

        <div className="absolute top-3.5 right-3.5 bg-white/95 text-brand-ink text-xs font-semibold px-3 py-1 rounded-full border border-brand-border flex items-center gap-1.5">
          <Clock size={12} className="text-brand-accent" /> {pkg.duration}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <p className="text-brand-accent text-xs font-semibold font-devanagari mb-0.5">{pkg.subtitle}</p>
        <h3 className="text-xl font-bold text-brand-ink mb-2">{pkg.name}</h3>
        <p className="text-brand-muted text-sm leading-relaxed mb-4">{pkg.description}</p>

        <div className="mb-4">
          <p className="text-[11px] font-semibold text-brand-muted uppercase tracking-wider mb-2">
            Highlights
          </p>
          <div className="flex flex-wrap gap-1.5">
            {pkg.highlights.map((h) => (
              <span
                key={h}
                className="inline-flex items-center gap-1 text-xs bg-brand-surface text-brand-ink border border-brand-border px-2.5 py-0.5 rounded-full"
              >
                <MapPin size={10} className="text-brand-accent" /> {h}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 mb-4 text-xs font-medium text-brand-muted">
          <Car size={15} className="text-brand-accent flex-shrink-0" />
          <span>{pkg.vehicles.join(' · ')}</span>
        </div>

        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          className="flex items-center justify-between w-full text-xs font-semibold text-brand-ink bg-brand-surface hover:bg-brand-border/50 border border-brand-border px-3.5 py-2.5 rounded-xl transition mb-3"
        >
          <span>Inclusions &amp; Exclusions</span>
          <ChevronDown size={14} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />
        </button>

        {expanded && (
          <div className="mb-4 grid grid-cols-1 gap-3 text-xs bg-brand-surface p-3.5 rounded-xl border border-brand-border">
            <div>
              <p className="font-semibold text-brand-accent mb-1 flex items-center gap-1">
                <CheckCircle size={12} /> Included
              </p>
              <ul className="space-y-1 text-brand-muted pl-4">
                {pkg.inclusions.map((i) => (
                  <li key={i} className="list-disc">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-semibold text-rose-600 mb-1 flex items-center gap-1">
                <XCircle size={12} /> Excluded
              </p>
              <ul className="space-y-1 text-brand-muted pl-4">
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
          className="mt-auto w-full flex items-center justify-center gap-2 bg-brand-accent hover:bg-brand-accent-dark text-white text-center py-2.5 rounded-xl font-semibold text-sm transition-colors"
        >
          <MessageSquare size={15} /> Get Free Quote
        </a>
      </div>
    </article>
  );
};

const PackagesSection = () => (
  <section id="packages" aria-labelledby="packages-heading" className="py-16 lg:py-24 bg-white border-t border-brand-border">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <p className="eyebrow-accent mb-2.5">Curated Itineraries</p>
        <h2 id="packages-heading" className="section-heading mb-4">
          Ujjain Pilgrimage &amp; Tour Packages
        </h2>
        <div className="divider-accent mx-auto mb-5" />
        <p className="section-subheading">
          Carefully arranged local darshan and outstation tour packages across Madhya Pradesh and major
          pilgrimage centres.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {config.packages.map((pkg) => (
          <PackageCard key={pkg.id} pkg={pkg} />
        ))}
      </div>

      <div className="text-center mt-12">
        <p className="text-brand-muted text-sm mb-4">Planning a custom multi-city pilgrimage or family trip?</p>
        <a
          href={`https://wa.me/${config.business.whatsapp}?text=I%20want%20to%20create%20a%20custom%20tour%20package.%20Please%20help%20me%20plan.`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-white px-7 py-3 rounded-full font-semibold text-sm transition-colors"
        >
          <MessageSquare size={16} /> Request Custom Package
        </a>
      </div>
    </div>
  </section>
);

export default PackagesSection;
