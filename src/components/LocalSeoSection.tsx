import { MessageSquare, Phone, MapPin, Plane, Mountain } from 'lucide-react';
import { config } from '../data/config';

const routes = [
  {
    from: 'Ujjain',
    to: 'Indore',
    distance: '~55 km',
    duration: '~1.5 hrs',
    desc: 'Popular route for business, darshan, and airport transfers. One-way and round-trip available.',
    keyword: 'Ujjain to Indore taxi',
  },
  {
    from: 'Ujjain',
    to: 'Omkareshwar',
    distance: '~130 km',
    duration: '~3 hrs',
    desc: 'Full-day cab for Omkareshwar Jyotirlinga darshan on the banks of the sacred Narmada river.',
    keyword: 'Ujjain to Omkareshwar taxi',
  },
  {
    from: 'Ujjain',
    to: 'Dewas',
    distance: '~35 km',
    duration: '~45 min',
    desc: 'Quick trip to Maa Chamunda and Tulja Bhavani temples atop the Dewas Tekri hill.',
    keyword: 'Ujjain to Dewas taxi',
  },
  {
    from: 'Indore',
    to: 'Ujjain',
    distance: '~55 km',
    duration: '~1.5 hrs',
    desc: 'Cab from Indore to Ujjain for Mahakal Darshan, Bhasma Aarti, or connecting to outstation tours.',
    keyword: 'Indore to Ujjain taxi',
  },
  {
    from: 'Dewas',
    to: 'Ujjain',
    distance: '~35 km',
    duration: '~45 min',
    desc: 'Daily cab service from Dewas to Ujjain for temple visits, railway station, and bus stand.',
    keyword: 'Dewas to Ujjain taxi',
  },
  {
    from: 'Ujjain',
    to: 'Baglamukhi',
    distance: '~90 km',
    duration: '~2 hrs',
    desc: 'Half-day or full-day taxi to Maa Baglamukhi Shakti Peeth, Nalkheda, Shajapur.',
    keyword: 'Ujjain to Baglamukhi Mata taxi',
  },
];

const serviceAreas = [
  {
    city: 'Ujjain',
    desc: 'Local sightseeing, Mahakal Darshan, Bhasma Aarti pickup, railway station, bus stand, outstation cab service.',
    icon: MapPin,
  },
  {
    city: 'Indore',
    desc: 'Airport transfers, outstation cab, Indore to Ujjain taxi, local Indore travel and corporate cab service.',
    icon: Plane,
  },
  {
    city: 'Dewas',
    desc: 'Local Dewas cab, Dewas to Ujjain taxi, Dewas to Indore cab, Dewas Tekri temple visits.',
    icon: Mountain,
  },
];

const LocalSeoSection = () => (
  <section
    id="service-areas"
    aria-labelledby="areas-heading"
    className="py-20 lg:py-28 bg-white border-t border-brand-navy/5"
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <p className="eyebrow-gold mb-3">Coverage Area</p>
        <h2 id="areas-heading" className="section-heading mb-4">
          Taxi Service in Ujjain, Indore &amp; Dewas
        </h2>
        <div className="divider-gold mx-auto mb-5" />
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
          Sanvariya Tour &amp; Travels operates as a service-area taxi business across Ujjain, Indore, Dewas
          and all of Madhya Pradesh. We come directly to your pickup point 24×7.
        </p>
      </div>

      {/* Service Cities */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {serviceAreas.map((area) => {
          const Icon = area.icon;
          return (
            <div
              key={area.city}
              className="bg-brand-cream rounded-2xl p-6 border border-brand-navy/10 hover:border-brand-saffron/60 shadow-card transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-brand-navy text-brand-saffron flex items-center justify-center mb-4">
                <Icon size={20} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-semibold text-brand-navy mb-2">
                Taxi Service in {area.city}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">{area.desc}</p>
              <a
                href={`https://wa.me/${config.business.whatsapp}?text=Hello%20Sanvariya%20Tour%20%26%20Travels%20🙏%0AI%20need%20a%20taxi%20in%20${encodeURIComponent(area.city)}.%0APlease%20share%20availability%20and%20fare.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-brand-gold font-bold text-sm hover:text-brand-navy transition-colors"
              >
                <MessageSquare size={14} aria-hidden="true" /> Book {area.city} Taxi →
              </a>
            </div>
          );
        })}
      </div>

      {/* Popular Routes */}
      <div>
        <h3 className="text-2xl sm:text-3xl font-semibold text-brand-navy text-center mb-3">
          Popular Taxi Routes
        </h3>
        <p className="text-slate-600 text-center mb-10 max-w-2xl mx-auto text-sm sm:text-base">
          Pickup available from railway station, bus stand, Indore airport, hotel, or home anywhere across our
          service region.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {routes.map((route) => (
            <div
              key={`${route.from}-${route.to}`}
              className="bg-white rounded-2xl p-5 shadow-sm border border-brand-navy/10 hover:border-brand-saffron/60 hover:shadow-card transition-all group"
            >
              <div className="flex items-center justify-between gap-3 mb-3">
                <div>
                  <div className="flex items-center gap-2 text-brand-navy font-bold text-base">
                    <span>{route.from}</span>
                    <span className="text-brand-gold">→</span>
                    <span>{route.to}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{route.keyword}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-brand-teal">{route.distance}</p>
                  <p className="text-xs text-slate-500">{route.duration}</p>
                </div>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">{route.desc}</p>
              <a
                href={`https://wa.me/${config.business.whatsapp}?text=Hello%20Sanvariya%20Tour%20%26%20Travels%20🙏%0AI%20want%20to%20book%20a%20taxi%20from%20${encodeURIComponent(route.from)}%20to%20${encodeURIComponent(route.to)}.%0APlease%20share%20fare%20and%20availability.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-navy hover:text-brand-gold transition-colors"
              >
                <MessageSquare size={13} aria-hidden="true" /> Book This Route →
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Direct Dispatch Banner */}
      <div className="mt-14 bg-brand-navy rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-editorial">
        <div>
          <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-2">
            Book Your Taxi Now — Available 24×7
          </h3>
          <p className="text-slate-300 text-sm sm:text-base">
            Call Sandeep Verma or Kuldeep Verma directly, or send your trip details on WhatsApp for an instant quote.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0 w-full md:w-auto">
          <a
            href={`tel:${config.business.phone.replace(/[^0-9+]/g, '')}`}
            id="local-seo-call-btn"
            className="flex items-center justify-center gap-2 bg-white text-brand-navy px-6 py-3 rounded-full font-bold text-sm hover:bg-brand-saffron transition-all"
          >
            <Phone size={16} aria-hidden="true" /> {config.business.phone}
          </a>
          <a
            href={`https://wa.me/${config.business.whatsapp}?text=Hello%20Sanvariya%20Tour%20%26%20Travels%20🙏%0AI%20want%20to%20book%20a%20taxi%20in%20Ujjain.%0APlease%20share%20vehicle%20availability%20and%20fare%20details.`}
            target="_blank"
            rel="noopener noreferrer"
            id="local-seo-wa-btn"
            className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1fb858] text-white px-6 py-3 rounded-full font-bold text-sm transition-all"
          >
            <MessageSquare size={16} aria-hidden="true" /> WhatsApp Us
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default LocalSeoSection;
