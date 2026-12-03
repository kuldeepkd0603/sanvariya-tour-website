import { Car, MapPin, MessageSquare, Receipt, Clock, Users, ShieldCheck, FileText } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { config } from '../data/config';

const iconMap: Record<string, LucideIcon> = {
  Car,
  MapPin,
  MessageSquare,
  Receipt,
  Clock,
  Users,
  ShieldCheck,
  FileText,
};

const WhyChooseUsSection = () => (
  <section
    id="why-us"
    aria-labelledby="why-us-heading"
    className="py-20 lg:py-24 bg-brand-cream border-t border-brand-navy/5"
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <p className="eyebrow-gold mb-3">Why Travel With Us</p>
        <h2 id="why-us-heading" className="section-heading mb-4">
          Why Choose Sanvariya Travels
        </h2>
        <div className="divider-gold mx-auto mb-5" />
        <p className="text-slate-600 text-base sm:text-lg">
          Reliable operations, local Malwa route familiarity, and straightforward booking across every journey.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {config.whyChooseUs.map((item) => {
          const Icon = iconMap[item.icon] || Car;
          return (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-6 border border-brand-navy/10 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-xl bg-brand-navy text-brand-saffron flex items-center justify-center mb-4">
                <Icon size={20} aria-hidden="true" />
              </div>
              <h3 className="font-sans font-bold text-brand-navy text-base mb-2">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export default WhyChooseUsSection;
