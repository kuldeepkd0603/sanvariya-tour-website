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

const AboutSection = () => (
  <section id="about" aria-labelledby="about-heading" className="py-16 lg:py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Authentic Imagery */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl overflow-hidden border border-brand-border shadow-card bg-brand-surface">
            <OptimizedImage
              src="/images/ReligiousPilgrimage.webp"
              fallbackSrc="/images/ReligiousPilgrimage.png"
              alt="Sanvariya Tour & Travels fleet for pilgrimage travel in Ujjain"
              width={1200}
              height={750}
              loading="lazy"
              className="w-full h-72 sm:h-96 object-cover"
            />
            <div className="p-5 bg-brand-surface border-t border-brand-border flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Operating Across Malwa &amp; All India
                </p>
                <p className="text-sm font-medium text-brand-ink mt-0.5">
                  Doorstep Pickup · Ujjain · Indore · Dewas
                </p>
              </div>
              <OptimizedImage
                src="/images/logo.webp"
                fallbackSrc="/images/logo.png"
                alt="Sanvariya Tour & Travels"
                width={100}
                height={34}
                className="h-8 object-contain"
              />
            </div>
          </div>
        </div>

        {/* Business Details */}
        <div className="lg:col-span-6">
          <p className="eyebrow-accent mb-2.5">About Us</p>
          <h2 id="about-heading" className="section-heading mb-4">
            Trusted Travel &amp; Pilgrimage Partner in Ujjain
          </h2>
          <div className="divider-accent mb-6" />

          <p className="text-brand-muted text-base sm:text-lg leading-relaxed mb-4">
            Based in Ujjain, Madhya Pradesh, <strong className="text-brand-ink">{config.business.name}</strong>{' '}
            serves pilgrims, families, and corporate travellers across Ujjain, Indore, Dewas, and all-India
            outstation routes. Managed directly by <strong className="text-brand-ink">{config.business.phoneName}</strong>{' '}
            and <strong className="text-brand-ink">{config.business.secondaryPhoneName}</strong>, we prioritise clean
            vehicles, on-time arrivals, and transparent communication.
          </p>
          <p className="text-brand-muted text-base leading-relaxed mb-8">
            From 2:30 AM Mahakal Bhasma Aarti pickups and Indore Airport transfers to multi-day Omkareshwar,
            Baglamukhi, Khatu Shyam, and Somnath yatras, our fleet covers solo travellers and large groups alike.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="bg-brand-surface border border-brand-border rounded-xl p-4">
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <span className="w-8 h-8 rounded-lg bg-brand-accent-soft text-brand-accent flex items-center justify-center flex-shrink-0">
                      <Icon size={16} />
                    </span>
                    <h3 className="font-bold text-brand-ink text-sm">{p.title}</h3>
                  </div>
                  <p className="text-xs text-brand-muted leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={`tel:${config.business.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center justify-center gap-2 bg-brand-ink hover:bg-brand-charcoal text-white px-6 py-3 rounded-full text-sm font-semibold transition-colors"
            >
              <Phone size={16} className="text-brand-accent" />
              Call {config.business.phoneName}: {config.business.phone}
            </a>
            <a
              href={`https://wa.me/${config.business.whatsapp}?text=Hello%20Sanvariya%20Tour%20%26%20Travels,%20I%20would%20like%20to%20enquire%20about%20a%20journey.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-brand-accent hover:bg-brand-accent-dark text-white px-6 py-3 rounded-full text-sm font-semibold transition-colors"
            >
              <MessageSquare size={16} />
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
