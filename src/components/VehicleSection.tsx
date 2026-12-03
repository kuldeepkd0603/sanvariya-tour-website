import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Users, Snowflake, Briefcase, Fuel, MessageSquare, Car, CheckCircle2 } from 'lucide-react';
import { config, type VehicleItem } from '../data/config';
import OptimizedImage from './OptimizedImage';

interface VehicleSectionProps {
  onSelectVehicleForBooking: (vehicleName: string) => void;
}

const vehicleAltText: Record<string, string> = {
  v1: 'Maruti Suzuki Dzire taxi service in Ujjain – book sedan cab',
  v2: 'Maruti Suzuki Eeco cab in Ujjain – family and group travel',
  v3: 'Maruti Suzuki Ertiga taxi Ujjain – premium MPV for outstation',
  v4: 'Innova Crysta taxi Ujjain – luxury SUV for outstation and corporate travel',
  v5: 'Force Urbania group travel Ujjain – 13 to 17 seater traveller',
  v6: 'Mini bus pilgrimage tour Ujjain – large group transportation',
};

type FilterKey = 'all' | 'sedan-muv' | 'suv-group';

const filterTabs: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All 6 Vehicles' },
  { key: 'sedan-muv', label: 'Sedans & Family MPVs' },
  { key: 'suv-group', label: 'SUV & Group Coaches' },
];

const VehicleSection = ({ onSelectVehicleForBooking }: VehicleSectionProps) => {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<FilterKey>('all');
  const [spotlight, setSpotlight] = useState<VehicleItem>(config.vehicles[0]);

  const filteredVehicles =
    filter === 'all'
      ? config.vehicles
      : config.vehicles.filter((v) => v.categoryGroup === filter);

  const handleFilterChange = (nextFilter: FilterKey) => {
    setFilter(nextFilter);
    const list =
      nextFilter === 'all'
        ? config.vehicles
        : config.vehicles.filter((v) => v.categoryGroup === nextFilter);
    if (!list.some((item) => item.id === spotlight.id) && list[0]) {
      setSpotlight(list[0]);
    }
  };

  return (
    <section
      id="vehicles"
      aria-labelledby="vehicles-heading"
      className="py-20 lg:py-28 bg-brand-obsidian text-white border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="eyebrow-gold mb-3">Our Real Vehicle Fleet</p>
            <h2 id="vehicles-heading" className="section-heading mb-4">
              Six Verified Vehicles for Every Journey
            </h2>
            <div className="divider-gold mb-4" />
            <p className="text-slate-300 max-w-2xl text-base sm:text-lg leading-relaxed">
              Clean, air-conditioned commercial vehicles in original white finish — from agile sedans for
              Mahakal Darshan to 25-seater coaches for group yatras.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter fleet by vehicle category">
            {filterTabs.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleFilterChange(tab.key)}
                  className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                    active
                      ? 'bg-brand-saffron text-brand-obsidian shadow-gold'
                      : 'bg-white/5 text-slate-300 border border-white/15 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Interactive Spotlight Gallery */}
        <div className="hidden lg:grid grid-cols-12 gap-8 mb-14 card-dark rounded-3xl overflow-hidden shadow-editorial">
          <div className="col-span-7 relative min-h-[420px] bg-brand-charcoal overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={spotlight.id}
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.45 }}
                className="w-full h-full relative"
              >
                <OptimizedImage
                  src={spotlight.image}
                  fallbackSrc={spotlight.fallbackImage}
                  alt={vehicleAltText[spotlight.id] || spotlight.name}
                  width={900}
                  height={600}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-obsidian/85 via-transparent to-brand-obsidian/25" />
                <div className="absolute top-5 left-5 flex items-center gap-2">
                  <span className="px-3.5 py-1.5 rounded-full bg-brand-saffron text-brand-obsidian text-xs font-bold shadow">
                    {spotlight.badge}
                  </span>
                  <span className="px-3.5 py-1.5 rounded-full bg-brand-obsidian/85 text-white text-xs font-medium backdrop-blur-sm border border-white/15">
                    {spotlight.type}
                  </span>
                </div>
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs text-slate-200">
                  <span className="font-devanagari bg-brand-obsidian/85 px-3 py-1.5 rounded-full border border-brand-saffron/40 text-brand-saffron-light">
                    {config.business.windshieldInscription}
                  </span>
                  <span className="bg-brand-obsidian/85 px-3 py-1.5 rounded-full border border-white/15">
                    Minimal Sanvariya Fleet Identity
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="col-span-5 p-8 xl:p-10 text-white flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-brand-saffron font-semibold mb-2">
                {spotlight.bayLabel}
              </p>
              <h3 className="text-3xl font-semibold text-white mb-3">{spotlight.name}</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">{spotlight.description}</p>

              <div className="grid grid-cols-2 gap-3.5 mb-6">
                <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                  <div className="flex items-center gap-2 text-brand-saffron text-xs font-semibold mb-1">
                    <Users size={14} /> Seating
                  </div>
                  <p className="text-sm font-medium text-white">{spotlight.capacity}</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                  <div className="flex items-center gap-2 text-brand-saffron text-xs font-semibold mb-1">
                    <Briefcase size={14} /> Luggage
                  </div>
                  <p className="text-sm font-medium text-white">{spotlight.luggage}</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                  <div className="flex items-center gap-2 text-brand-saffron text-xs font-semibold mb-1">
                    <Snowflake size={14} /> Climate
                  </div>
                  <p className="text-sm font-medium text-white">{spotlight.ac ? 'Full AC Cabin' : 'Non-AC'}</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                  <div className="flex items-center gap-2 text-brand-saffron text-xs font-semibold mb-1">
                    <Fuel size={14} /> Fuel Type
                  </div>
                  <p className="text-sm font-medium text-white">{spotlight.fuel}</p>
                </div>
              </div>

              <div className="flex items-start gap-2 text-xs text-slate-300 bg-white/5 border border-white/10 rounded-xl p-3.5 mb-6">
                <CheckCircle2 size={15} className="text-brand-saffron flex-shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Ideal For:</strong> {spotlight.suitableFor}
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => onSelectVehicleForBooking(spotlight.name)}
                className="flex-1 bg-brand-saffron hover:bg-brand-gold text-brand-obsidian py-3 px-5 rounded-full font-bold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <Car size={16} /> Book {spotlight.shortName}
              </button>
              <a
                href={`https://wa.me/${config.business.whatsapp}?text=Hello%20Sanvariya%20Tour%20%26%20Travels%20🙏%0AI%20want%20a%20quote%20for%20${encodeURIComponent(spotlight.name)}%20(${encodeURIComponent(spotlight.capacity)}).%0APlease%20share%20availability%20and%20fare.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-[#25D366] hover:bg-[#1fb858] text-white py-3 px-5 rounded-full font-bold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <MessageSquare size={16} /> WhatsApp Quote
              </a>
            </div>
          </div>
        </div>

        {/* Fleet Grid (Desktop) & Horizontal Snap Carousel (Mobile) */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-4 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
          {filteredVehicles.map((v, index) => {
            const isSpotlight = spotlight.id === v.id;
            return (
              <article
                key={v.id}
                onClick={() => setSpotlight(v)}
                className={`min-w-[84vw] sm:min-w-[340px] md:min-w-0 snap-center group card-dark rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer flex flex-col ${
                  isSpotlight
                    ? 'border-brand-saffron shadow-card-hover ring-1 ring-brand-saffron/45'
                    : 'shadow-card hover:shadow-card-hover hover:-translate-y-1'
                }`}
              >
                <div className="relative h-56 overflow-hidden bg-brand-charcoal">
                  <OptimizedImage
                    src={v.image}
                    fallbackSrc={v.fallbackImage}
                    alt={vehicleAltText[v.id] || v.name}
                    width={480}
                    height={224}
                    loading={index < 2 ? 'eager' : 'lazy'}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-obsidian/80 via-transparent to-transparent" />
                  <span className="absolute top-3.5 left-3.5 bg-brand-obsidian/90 text-brand-saffron text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm border border-brand-saffron/30">
                    {v.badge}
                  </span>
                  <span className="absolute top-3.5 right-3.5 bg-white/15 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full border border-white/20">
                    {v.type}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2">{v.name}</h3>
                  <p className="text-xs text-slate-300 mb-4 line-clamp-2">{v.description}</p>

                  <div className="grid grid-cols-2 gap-2.5 text-xs text-slate-200 mb-4">
                    <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-2.5 py-2 rounded-lg">
                      <Users size={14} className="text-brand-saffron flex-shrink-0" />
                      <span className="font-medium">{v.capacity}</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-2.5 py-2 rounded-lg">
                      <Snowflake size={14} className="text-brand-saffron flex-shrink-0" />
                      <span className="font-medium">{v.ac ? 'AC' : 'Non-AC'} · {v.fuel}</span>
                    </div>
                    <div className="col-span-2 flex items-center gap-1.5 bg-white/5 border border-white/10 px-2.5 py-2 rounded-lg">
                      <Briefcase size={14} className="text-brand-saffron flex-shrink-0" />
                      <span>{v.luggage} · {v.suitableFor}</span>
                    </div>
                  </div>

                  <div className="mt-auto flex gap-2.5 pt-2">
                    <button
                      type="button"
                      id={`book-${v.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectVehicleForBooking(v.name);
                      }}
                      className="flex-1 bg-white/10 hover:bg-white/20 border border-white/15 text-white text-center py-2.5 rounded-xl font-semibold text-sm transition-colors"
                    >
                      Book Now
                    </button>
                    <a
                      href={`https://wa.me/${config.business.whatsapp}?text=Hello%20Sanvariya%20Tour%20%26%20Travels%20🙏%0AI%20want%20a%20quote%20for%20${encodeURIComponent(v.name)}%20(${encodeURIComponent(v.capacity)}).%0APlease%20share%20availability%20and%20fare.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      id={`quote-${v.id}`}
                      onClick={(e) => e.stopPropagation()}
                      className="flex-1 bg-brand-saffron hover:bg-brand-gold text-brand-obsidian text-center py-2.5 rounded-xl font-bold text-sm transition-colors"
                    >
                      Get Quote
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="md:hidden text-center text-xs text-slate-400 mt-3">
          Swipe horizontally to view all 6 vehicles →
        </p>
      </div>
    </section>
  );
};

export default VehicleSection;
