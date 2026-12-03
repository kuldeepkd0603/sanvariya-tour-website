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
  <section id="why-us" aria-labelledby="why-us-heading" className="py-16 lg:py-24 bg-white border-t border-brand-border">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="eyebrow-accent mb-2.5">Why Choose Us</p>
        <h2 id="why-us-heading" className="section-heading mb-4">
          Why Travellers Trust Sanvariya Travels
        </h2>
        <div className="divider-accent mx-auto mb-5" />
        <p className="section-subheading">
          Dependable operations, deep Malwa route experience, and straightforward booking.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {config.whyChooseUs.map((item) => {
          const Icon = iconMap[item.icon] || Car;
          return (
            <div
              key={item.title}
              className="surface-card p-6 hover:border-brand-accent hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-accent-soft text-brand-accent flex items-center justify-center mb-4">
                <Icon size={20} aria-hidden="true" />
              </div>
              <h3 className="font-bold text-brand-ink text-base mb-2">{item.title}</h3>
              <p className="text-brand-muted text-sm leading-relaxed">{item.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export default WhyChooseUsSection;
