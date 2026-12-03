import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Car, Route, CheckCircle2 } from 'lucide-react';
import OptimizedImage from './OptimizedImage';

gsap.registerPlugin(ScrollTrigger);

const journeyStages = [
  {
    step: '01',
    title: 'Doorstep Pickup',
    subtitle: 'Ujjain · Indore Airport · Railway Station',
    desc: 'Punctual arrival at your hotel, residence, railway station, or airport — including 2:30–3:00 AM Bhasma Aarti pickups.',
    icon: MapPin,
  },
  {
    step: '02',
    title: 'Verified Vehicle & Driver',
    subtitle: 'Clean AC Cab · Local Route Expertise',
    desc: 'Settle into a clean Dzire, Eeco, Ertiga, Innova Crysta, Force Urbania, or Mini Bus driven by an experienced route specialist.',
    icon: Car,
  },
  {
    step: '03',
    title: 'Highway & Temple Transit',
    subtitle: 'Smooth MP & All-India Journeys',
    desc: 'Unrushed travel across Malwa highways to Mahakaleshwar, Omkareshwar, Baglamukhi, Dewas Tekri, and outstation yatras.',
    icon: Route,
  },
  {
    step: '04',
    title: 'Safe Drop & Clear Billing',
    subtitle: 'Transparent Quotes · GST Invoice Ready',
    desc: 'Reliable return drop-off with transparent pricing shared upfront and GST invoices available for corporate bookings.',
    icon: CheckCircle2,
  },
];

const JourneySection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const path = pathRef.current;
    const section = sectionRef.current;
    if (prefersReduced || !path || !section) return;

    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          end: 'bottom 65%',
          scrub: 0.7,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      aria-labelledby="journey-heading"
      className="py-20 lg:py-28 bg-brand-navy text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-14">
          <div className="lg:col-span-6">
            <p className="eyebrow-gold text-brand-saffron mb-3">From Pickup to Darshan</p>
            <h2 id="journey-heading" className="section-heading-light mb-4">
              How Every Sanvariya Journey Unfolds
            </h2>
            <div className="divider-gold mb-5" />
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Whether it is a 45-minute hop to Dewas Tekri, an airport transfer from Indore, or a multi-day
              pilgrimage across India, every trip follows a calm, dependable rhythm.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
              <OptimizedImage
                src="/images/airport.webp"
                fallbackSrc="/images/airport.png"
                alt="Sanvariya Tour & Travels airport and highway pickup service"
                width={1000}
                height={560}
                loading="lazy"
                className="w-full h-64 sm:h-72 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-5 right-5 text-xs sm:text-sm text-slate-200">
                Flight-tracked Indore Airport pickups, Ujjain Railway Station arrivals &amp; outstation highway transfers.
              </p>
            </div>
          </div>
        </div>

        {/* Animated SVG Route Connector (Desktop) */}
        <div className="hidden lg:block relative h-12 mb-4">
          <svg
            viewBox="0 0 1200 48"
            fill="none"
            className="w-full h-full"
            aria-hidden="true"
            preserveAspectRatio="none"
          >
            <path
              d="M 40 24 C 240 6, 360 42, 600 24 C 840 6, 960 42, 1160 24"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <path
              ref={pathRef}
              d="M 40 24 C 240 6, 360 42, 600 24 C 840 6, 960 42, 1160 24"
              stroke="#D4A24C"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* 4 Route Stages */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {journeyStages.map((stage) => {
            const Icon = stage.icon;
            return (
              <div
                key={stage.step}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-brand-saffron/45 transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold tracking-widest text-brand-saffron">
                    STEP {stage.step}
                  </span>
                  <span className="w-9 h-9 rounded-xl bg-brand-saffron/15 text-brand-saffron flex items-center justify-center">
                    <Icon size={17} />
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-1">{stage.title}</h3>
                <p className="text-xs font-medium text-brand-teal-light mb-3">{stage.subtitle}</p>
                <p className="text-sm text-slate-300 leading-relaxed">{stage.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default JourneySection;
