import { motion, useReducedMotion } from 'framer-motion';
import { Phone, MessageSquare, ShieldCheck, Clock, MapPin, FileText } from 'lucide-react';
import { config } from '../data/config';
import OptimizedImage from './OptimizedImage';

const pillars = [
  {
    icon: MapPin,
    title: 'Rooted in Ujjain',
    desc: 'Serving Ujjain, Indore, Dewas & all-India pilgrimage and family routes.',
  },
  {
    icon: Clock,
    title: '24×7 Punctual Dispatch',
    desc: 'Early morning 2:30 AM Bhasma Aarti pickups, railway & Indore airport transfers.',
  },
  {
    icon: ShieldCheck,
    title: 'Clean Fleet & Drivers',
    desc: 'Licensed, courteous drivers experienced on highway & temple circuits.',
  },
  {
    icon: FileText,
    title: 'Transparent Billing',
    desc: 'Clear upfront quotes via WhatsApp or call, plus GST invoices for corporate trips.',
  },
];

const AboutSection = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 lg:py-28 bg-brand-navy text-white border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Authentic Imagery Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-editorial border border-white/15 bg-brand-obsidian">
              <OptimizedImage
                src="/images/ReligiousPilgrimage.webp"
                fallbackSrc="/images/ReligiousPilgrimage.png"
                alt="Sanvariya Tour & Travels fleet outside Mahakaleshwar Temple Ujjain"
                width={1200}
                height={750}
                loading="lazy"
                className="w-full h-[320px] sm:h-[420px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-obsidian via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3">
                <div className="bg-brand-obsidian/90 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-3 text-white">
                  <p className="text-[11px] uppercase tracking-widest text-brand-saffron font-semibold">
                    Service-Area Operations
                  </p>
                  <p className="text-sm font-medium mt-0.5">
                    Doorstep Pickup · Ujjain · Indore · Dewas
                  </p>
                </div>
                <div className="bg-white/95 rounded-xl px-3 py-1.5 shadow-md">
                  <OptimizedImage
                    src="/images/logo.webp"
                    fallbackSrc="/images/logo.png"
                    alt="Sanvariya Tour & Travels"
                    width={105}
                    height={36}
                    className="h-8 object-contain"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Editorial Content Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <p className="eyebrow-gold mb-3">About Sanvariya Tour &amp; Travels</p>
            <h2 id="about-heading" className="section-heading mb-5">
              Trusted Pilgrimage &amp; Family Travel Partner in Ujjain
            </h2>
            <div className="divider-gold mb-6" />

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-5">
              Based in the sacred city of Ujjain, Madhya Pradesh, <strong className="text-white">{config.business.name}</strong> serves
              pilgrims, families, and corporate travellers across Ujjain, Indore, Dewas, and all-India outstation
              routes. Led directly by <strong className="text-white">{config.business.phoneName}</strong> and{' '}
              <strong className="text-white">{config.business.secondaryPhoneName}</strong>, our focus is simple: clean vehicles, punctual
              pickups, and respectful hospitality from doorstep to darshan.
            </p>
            <p className="text-slate-400 text-base leading-relaxed mb-8">
              Whether you need a pre-dawn cab at 2:30 AM for Mahakal Bhasma Aarti, a direct pickup from Devi
              Ahilyabai Holkar Airport in Indore, or a multi-day Force Urbania or Mini Bus for a family yatra, we
              dispatch directly to your hotel, station, or home.
            </p>

            {/* 4 Grounded Business Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {pillars.map((p) => {
                const Icon = p.icon;
                return (
                  <div
                    key={p.title}
                    className="card-dark rounded-2xl p-4"
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <span className="w-8 h-8 rounded-lg bg-brand-saffron/15 text-brand-saffron flex items-center justify-center flex-shrink-0">
                        <Icon size={16} />
                      </span>
                      <h3 className="font-sans font-bold text-white text-sm">{p.title}</h3>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{p.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Direct Owner Contact Strip */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`tel:${config.business.phone.replace(/\s/g, '')}`}
                className="inline-flex items-center justify-center gap-2 bg-brand-saffron hover:bg-brand-gold text-brand-obsidian px-6 py-3.5 rounded-full text-sm font-bold transition-all"
              >
                <Phone size={16} />
                Call {config.business.phoneName}: {config.business.phone}
              </a>
              <a
                href={`https://wa.me/${config.business.whatsapp}?text=Hello%20Sanvariya%20Tour%20%26%20Travels,%20I%20would%20like%20to%20enquire%20about%20a%20journey.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1fb858] text-white px-6 py-3.5 rounded-full text-sm font-semibold transition-all"
              >
                <MessageSquare size={16} />
                WhatsApp Enquiry
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
