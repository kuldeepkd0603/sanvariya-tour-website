import { useState } from 'react';
import { Users, Snowflake, Briefcase, Fuel, MessageSquare, Box, AlertCircle } from 'lucide-react';
import { config } from '../data/config';
import OptimizedImage from './OptimizedImage';

interface VehicleSectionProps {
  onSelectVehicleForBooking: (vehicleName: string) => void;
}

const vehicleAltText: Record<string, string> = {
  v1: 'Maruti Suzuki Dzire taxi service in Ujjain – book sedan cab',
  v2: 'Maruti Suzuki Eeco cab in Ujjain – family and group travel',
  v3: 'Maruti Suzuki Ertiga taxi Ujjain – premium MPV for outstation',
  v4: 'Toyota Innova taxi Ujjain – luxury MUV for outstation and corporate travel',
  v5: 'Force Urbania group travel Ujjain – 13 to 17 seater traveller',
  v6: 'Force Traveller group tour Ujjain – large group transportation',
};

type FilterKey = 'all' | 'sedan-muv' | 'suv-group';

const filterTabs: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All 6 Vehicles' },
  { key: 'sedan-muv', label: 'Sedans & MPVs' },
  { key: 'suv-group', label: 'Innova & Travellers' },
];

const VehicleSection = ({ onSelectVehicleForBooking }: VehicleSectionProps) => {
  const [filter, setFilter] = useState<FilterKey>('all');

  const filteredVehicles =
    filter === 'all'
      ? config.vehicles
      : config.vehicles.filter((v) => v.categoryGroup === filter);

  return (
    <section id="vehicles" aria-labelledby="vehicles-heading" className="py-16 lg:py-24 bg-white border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="eyebrow-accent mb-2.5">Our Fleet</p>
            <h2 id="vehicles-heading" className="section-heading mb-3">
              Six Vehicles for Solo, Family &amp; Group Travel
            </h2>
            <div className="divider-accent mb-4" />
            <p className="section-subheading max-w-2xl">
              Air-conditioned vehicles maintained for Ujjain darshan, Indore airport transfers, and all-India
              outstation journeys.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter fleet by vehicle category">
            {filterTabs.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.key)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors ${
                    active
                      ? 'bg-brand-accent text-white border-brand-accent'
                      : 'bg-brand-surface text-brand-ink border-brand-border hover:border-brand-accent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredVehicles.map((v, index) => (
            <article
              key={v.id}
              className="group surface-card overflow-hidden hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-56 overflow-hidden bg-brand-surface">
                {v.hasVerifiedPhoto ? (
                  <OptimizedImage
                    src={v.image}
                    fallbackSrc={v.fallbackImage}
                    alt={vehicleAltText[v.id] || v.name}
                    width={480}
                    height={224}
                    loading={index < 2 ? 'eager' : 'lazy'}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-brand-surface">
                    <AlertCircle size={28} className="text-brand-accent mb-2" />
                    <p className="text-sm font-bold text-brand-ink">{v.name}</p>
                    <p className="text-xs text-brand-muted mt-1 max-w-xs">
                      Authentic Force Traveller exterior photograph &amp; 3D scan pending client capture.
                    </p>
                  </div>
                )}
                <span className="absolute top-3.5 left-3.5 bg-white/95 text-brand-ink text-xs font-semibold px-3 py-1 rounded-full border border-brand-border">
                  {v.badge}
                </span>
                <span className="absolute top-3.5 right-3.5 bg-brand-ink text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {v.type}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-brand-ink mb-2">{v.name}</h3>
                <p className="text-sm text-brand-muted mb-4 leading-relaxed">{v.description}</p>

                <div className="grid grid-cols-2 gap-2.5 text-xs text-brand-ink mb-5">
                  <div className="flex items-center gap-1.5 bg-brand-surface border border-brand-border px-2.5 py-2 rounded-lg">
                    <Users size={14} className="text-brand-accent flex-shrink-0" />
                    <span className="font-medium">{v.capacity}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-brand-surface border border-brand-border px-2.5 py-2 rounded-lg">
                    <Snowflake size={14} className="text-brand-accent flex-shrink-0" />
                    <span className="font-medium">{v.ac ? 'AC' : 'Non-AC'}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-brand-surface border border-brand-border px-2.5 py-2 rounded-lg">
                    <Fuel size={14} className="text-brand-accent flex-shrink-0" />
                    <span className="font-medium">{v.fuel}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-brand-surface border border-brand-border px-2.5 py-2 rounded-lg">
                    <Briefcase size={14} className="text-brand-accent flex-shrink-0" />
                    <span className="font-medium truncate">{v.luggage}</span>
                  </div>
                </div>

                <div className="mt-auto flex gap-2.5 pt-2">
                  <button
                    type="button"
                    id={`book-${v.id}`}
                    onClick={() => onSelectVehicleForBooking(v.name)}
                    className="flex-1 bg-brand-accent hover:bg-brand-accent-dark text-white text-center py-2.5 rounded-xl font-semibold text-sm transition-colors"
                  >
                    Book Now
                  </button>
                  <a
                    href="#experience-3d"
                    className="px-3.5 py-2.5 bg-brand-surface hover:bg-brand-border/60 text-brand-ink border border-brand-border rounded-xl font-semibold text-sm transition-colors inline-flex items-center gap-1.5"
                    aria-label={`Inspect ${v.name} in 3D`}
                  >
                    <Box size={15} className="text-brand-accent" />
                    3D
                  </a>
                  <a
                    href={`https://wa.me/${config.business.whatsapp}?text=Hello%20Sanvariya%20Tour%20%26%20Travels%20🙏%0AI%20want%20a%20quote%20for%20${encodeURIComponent(v.name)}%20(${encodeURIComponent(v.capacity)}).%0APlease%20share%20availability%20and%20fare.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    id={`quote-${v.id}`}
                    className="px-3.5 py-2.5 bg-brand-ink hover:bg-brand-charcoal text-white rounded-xl font-semibold text-sm transition-colors inline-flex items-center gap-1.5"
                    aria-label={`Get WhatsApp quote for ${v.name}`}
                  >
                    <MessageSquare size={15} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VehicleSection;
