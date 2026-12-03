import { useState, lazy, Suspense } from 'react';
import {
  MessageSquare,
  Phone,
  Move3d,
  LayoutGrid,
  Car,
  Sparkles,
  Calendar,
  MapPin,
  Users,
} from 'lucide-react';
import { config } from '../data/config';

const Hero3DScene = lazy(() => import('./Hero3DScene'));

interface HeroProps {
  onSelectVehicleForBooking: (vehicleName: string) => void;
}

const ujjainQuickPresets = [
  {
    label: 'Mahakal Darshan',
    pickup: 'Ujjain Railway Station / Hotel',
    drop: 'Mahakaleshwar & Local Ujjain Temples',
    vehicle: 'Maruti Suzuki Dzire',
  },
  {
    label: 'Bhasma Aarti (2:30 AM)',
    pickup: 'Ujjain Hotel / Home Pickup',
    drop: 'Mahakaleshwar Temple Gate',
    vehicle: 'Maruti Suzuki Dzire',
  },
  {
    label: 'Indore Airport ↔ Ujjain',
    pickup: 'Devi Ahilyabai Holkar Airport, Indore',
    drop: 'Ujjain City / Mahakal',
    vehicle: 'Maruti Suzuki Ertiga',
  },
  {
    label: 'Ujjain → Omkareshwar',
    pickup: 'Ujjain City',
    drop: 'Omkareshwar Jyotirlinga (Full Day)',
    vehicle: 'Innova Crysta',
  },
  {
    label: 'Ujjain → Baglamukhi',
    pickup: 'Ujjain City',
    drop: 'Maa Baglamukhi Mandir, Nalkheda',
    vehicle: 'Maruti Suzuki Ertiga',
  },
];

const Hero = ({ onSelectVehicleForBooking }: HeroProps) => {
  const [selectedBay, setSelectedBay] = useState<number | null>(null);
  const [quickForm, setQuickForm] = useState({
    pickup: '',
    drop: '',
    date: '',
    passengers: '4 Passengers',
    vehicle: '',
  });

  const activeVehicle = selectedBay !== null ? config.vehicles[selectedBay] : null;

  const applyPreset = (preset: (typeof ujjainQuickPresets)[0]) => {
    setQuickForm((prev) => ({
      ...prev,
      pickup: preset.pickup,
      drop: preset.drop,
      vehicle: preset.vehicle,
    }));
  };

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hello ${config.business.name} 🙏\n\nI want to book a cab in Ujjain:\n\n📍 *Pickup:* ${quickForm.pickup}\n🏁 *Destination:* ${quickForm.drop}\n📅 *Date:* ${quickForm.date || 'Flexible'}\n👥 *Passengers:* ${quickForm.passengers}\n🚗 *Vehicle:* ${quickForm.vehicle || 'Suggest Best Vehicle'}\n\nPlease share availability & fare quote.`;
    window.open(`https://wa.me/${config.business.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <section
      id="home"
      aria-label="Hero – 3D Sanvariya Travels Ujjain Office & Fleet"
      className="relative bg-brand-obsidian text-white pt-20 overflow-hidden"
    >
      {/* ─── FULL-WIDTH INTERACTIVE 3D UJJAIN OFFICE + ALL 6 CARS VIEW ─── */}
      <div className="relative w-full h-[500px] sm:h-[560px] lg:h-[620px] bg-gradient-to-b from-[#060E1E] via-[#0A1628] to-[#050B16] border-b border-white/10">
        <Suspense
          fallback={
            <div className="w-full h-full flex flex-col items-center justify-center bg-[#060E1E] text-slate-300">
              <p className="text-sm font-medium">Loading 3D Ujjain Office &amp; Fleet View…</p>
            </div>
          }
        >
          <Hero3DScene selectedBay={selectedBay} onSelectBay={setSelectedBay} />
        </Suspense>

        {/* Top-Left Compact Brand & Headline Overlay */}
        <div className="pointer-events-none absolute top-4 left-4 right-4 sm:top-6 sm:left-8 sm:right-auto max-w-xl z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-obsidian/80 backdrop-blur-md border border-brand-saffron/45 mb-2.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] sm:text-xs font-semibold text-brand-saffron-light font-devanagari">
              {config.business.devotionalLine} · Ujjain 24×7 Cab Dispatch
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.1] text-white text-shadow-lg">
            Every Journey, A Story Worth Remembering.
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-200 text-shadow max-w-md">
            Interactive 3D Ujjain Forecourt — drag to rotate 3D view or click any parked vehicle to inspect &amp; book.
          </p>
        </div>

        {/* Top-Right Interactive 3D Hint & Transparency Pill */}
        <div className="hidden md:flex items-center gap-2 absolute top-6 right-8 z-10 px-3.5 py-2 rounded-full bg-brand-obsidian/80 backdrop-blur-md border border-white/15 text-xs text-slate-300">
          <Move3d size={15} className="text-brand-saffron" />
          <span>Drag to Orbit 3D View · Illustrative Ujjain Office</span>
        </div>

        {/* Floating Active Vehicle Info Card when a Bay is Focused */}
        {activeVehicle && (
          <div className="hidden sm:flex items-center justify-between gap-4 absolute bottom-20 right-6 z-20 max-w-md bg-brand-obsidian/92 backdrop-blur-xl border border-brand-saffron/50 rounded-2xl p-4 shadow-2xl">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-brand-saffron">
                {activeVehicle.bayLabel} · {activeVehicle.capacity}
              </p>
              <h2 className="text-lg font-semibold text-white">{activeVehicle.name}</h2>
              <p className="text-xs text-slate-300 line-clamp-1">{activeVehicle.suitableFor}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setQuickForm((prev) => ({ ...prev, vehicle: activeVehicle.name }));
                onSelectVehicleForBooking(activeVehicle.name);
              }}
              className="bg-brand-saffron hover:bg-brand-gold text-brand-navy px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors"
            >
              Book {activeVehicle.shortName}
            </button>
          </div>
        )}

        {/* Bottom-Docked 3D Camera Bay Selector Rail */}
        <div className="absolute bottom-3 left-3 right-3 sm:left-6 sm:right-6 z-20">
          <div className="max-w-6xl mx-auto bg-brand-obsidian/88 backdrop-blur-xl border border-white/15 rounded-2xl p-2 flex items-center gap-1.5 overflow-x-auto">
            <button
              type="button"
              onClick={() => setSelectedBay(null)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 ${
                selectedBay === null
                  ? 'bg-brand-saffron text-brand-navy shadow-gold'
                  : 'bg-white/5 text-slate-200 hover:bg-white/10'
              }`}
            >
              <LayoutGrid size={14} />
              All 6 Cars &amp; Office
            </button>

            {config.vehicles.map((v, idx) => {
              const active = selectedBay === idx;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => {
                    setSelectedBay(idx);
                    setQuickForm((prev) => ({ ...prev, vehicle: v.name }));
                  }}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex-shrink-0 ${
                    active
                      ? 'bg-brand-saffron text-brand-navy font-bold shadow-gold'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Car size={13} className={active ? 'text-brand-navy' : 'text-brand-saffron'} />
                  <span>0{idx + 1} {v.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ─── INSTANT UJJAIN VISITOR QUICK-BOOKING DOCK (ABOVE THE FOLD) ─── */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="glass-dark rounded-3xl p-5 sm:p-7 shadow-editorial border border-brand-saffron/25">
          {/* 1-Tap Ujjain Pilgrim Quick Route Presets */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-5 border-b border-white/10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-brand-saffron font-semibold flex items-center gap-1.5">
                <Sparkles size={13} /> Instant Ujjain Visitor Booking
              </p>
              <h2 className="text-xl sm:text-2xl font-semibold text-white mt-0.5">
                Tap a Popular Ujjain Route or Enter Your Trip Details
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {ujjainQuickPresets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/5 hover:bg-brand-saffron hover:text-brand-navy text-slate-200 border border-white/15 hover:border-brand-saffron transition-all"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleQuickSubmit}
            aria-label="Instant Ujjain cab quote form"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end"
          >
            <div className="lg:col-span-3">
              <label htmlFor="hero-pickup" className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 mb-1.5">
                <MapPin size={13} className="text-brand-saffron" /> Pickup Location *
              </label>
              <input
                id="hero-pickup"
                required
                type="text"
                value={quickForm.pickup}
                onChange={(e) => setQuickForm({ ...quickForm, pickup: e.target.value })}
                placeholder="Ujjain Station / Indore Airport"
                className="w-full bg-brand-obsidian/90 border border-white/15 rounded-xl px-3.5 py-3 text-sm text-white placeholder-slate-500 focus:border-brand-saffron outline-none"
              />
            </div>

            <div className="lg:col-span-3">
              <label htmlFor="hero-drop" className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 mb-1.5">
                <MapPin size={13} className="text-brand-saffron" /> Destination *
              </label>
              <input
                id="hero-drop"
                required
                type="text"
                value={quickForm.drop}
                onChange={(e) => setQuickForm({ ...quickForm, drop: e.target.value })}
                placeholder="Mahakal / Omkareshwar / Outstation"
                className="w-full bg-brand-obsidian/90 border border-white/15 rounded-xl px-3.5 py-3 text-sm text-white placeholder-slate-500 focus:border-brand-saffron outline-none"
              />
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="hero-date" className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 mb-1.5">
                <Calendar size={13} className="text-brand-saffron" /> Travel Date *
              </label>
              <input
                id="hero-date"
                required
                type="date"
                value={quickForm.date}
                onChange={(e) => setQuickForm({ ...quickForm, date: e.target.value })}
                className="w-full bg-brand-obsidian/90 border border-white/15 rounded-xl px-3.5 py-3 text-sm text-white focus:border-brand-saffron outline-none"
              />
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="hero-vehicle" className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 mb-1.5">
                <Users size={13} className="text-brand-saffron" /> Vehicle
              </label>
              <select
                id="hero-vehicle"
                value={quickForm.vehicle}
                onChange={(e) => setQuickForm({ ...quickForm, vehicle: e.target.value })}
                className="w-full bg-brand-obsidian/90 border border-white/15 rounded-xl px-3.5 py-3 text-sm text-white focus:border-brand-saffron outline-none"
              >
                <option value="">Any Vehicle</option>
                {config.vehicles.map((v) => (
                  <option key={v.id} value={v.name}>
                    {v.shortName} ({v.capacity})
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2 flex gap-2">
              <button
                type="submit"
                id="hero-quick-quote-btn"
                className="flex-1 bg-[#25D366] hover:bg-[#1fb858] text-white py-3 px-4 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-1.5 shadow-lg"
              >
                <MessageSquare size={16} />
                Get Quote
              </button>
              <a
                href={`tel:${config.business.phone.replace(/\s/g, '')}`}
                aria-label="Call Sanvariya Travels now"
                className="bg-brand-saffron hover:bg-brand-gold text-brand-navy p-3 rounded-xl font-bold transition-colors flex items-center justify-center"
              >
                <Phone size={17} />
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Hero;
