import { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, BadgeCheck } from 'lucide-react';
import { config } from '../data/config';

const TestimonialsSection = () => {
  const testimonials = config.testimonials;
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="py-20 lg:py-28 bg-brand-navy text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="eyebrow-gold text-brand-saffron mb-3">Customer Reviews</p>
          <h2 id="testimonials-heading" className="section-heading-light mb-4">
            What Our Travellers Say
          </h2>
          <div className="divider-gold mx-auto mb-5" />
          <p className="text-slate-300 text-base sm:text-lg">
            Verified feedback from families, pilgrims, and outstation guests who travelled with us.
          </p>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="group relative bg-white/5 hover:bg-white/10 border border-white/10 hover:border-brand-saffron/45 rounded-2xl p-6 transition-all duration-300 flex flex-col"
            >
              <div className="absolute top-5 right-5 text-brand-saffron/20">
                <Quote size={34} aria-hidden="true" />
              </div>

              <div className="flex gap-1 mb-4" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={15} className="fill-brand-saffron text-brand-saffron" />
                ))}
              </div>

              <p className="text-slate-200 text-sm leading-relaxed mb-6 flex-1">"{t.review}"</p>

              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div className="w-10 h-10 rounded-full bg-brand-saffron text-brand-navy flex items-center justify-center font-bold text-sm flex-shrink-0">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="text-white font-semibold text-sm">{t.name}</p>
                    {t.verified && <BadgeCheck size={14} className="text-brand-saffron" />}
                  </div>
                  <p className="text-slate-400 text-xs">{t.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 relative min-h-[220px]">
            <div className="absolute top-5 right-5 text-brand-saffron/20">
              <Quote size={32} aria-hidden="true" />
            </div>
            <div className="flex gap-1 mb-4">
              {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                <Star key={i} size={15} className="fill-brand-saffron text-brand-saffron" />
              ))}
            </div>
            <p className="text-slate-200 text-sm leading-relaxed mb-6">"{testimonials[current].review}"</p>
            <div className="flex items-center gap-3 pt-3 border-t border-white/10">
              <div className="w-10 h-10 rounded-full bg-brand-saffron text-brand-navy flex items-center justify-center font-bold flex-shrink-0">
                {testimonials[current].name.charAt(0)}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <p className="text-white font-semibold text-sm">{testimonials[current].name}</p>
                  {testimonials[current].verified && <BadgeCheck size={14} className="text-brand-saffron" />}
                </div>
                <p className="text-slate-400 text-xs">{testimonials[current].city}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-brand-saffron hover:text-brand-navy text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setCurrent(i)}
                  aria-label={`View review ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    i === current ? 'bg-brand-saffron w-6' : 'bg-white/30 w-2.5'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-brand-saffron hover:text-brand-navy text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
