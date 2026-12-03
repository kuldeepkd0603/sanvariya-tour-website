import { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, BadgeCheck } from 'lucide-react';
import { config } from '../data/config';

const TestimonialsSection = () => {
  const testimonials = config.testimonials;
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="py-16 lg:py-24 bg-brand-surface border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="eyebrow-accent mb-2.5">Customer Reviews</p>
          <h2 id="testimonials-heading" className="section-heading mb-4">
            What Our Travellers Say
          </h2>
          <div className="divider-accent mx-auto mb-5" />
          <p className="section-subheading">
            Feedback from families, pilgrims, and outstation guests who travelled with us.
          </p>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.id} className="surface-card p-6 relative flex flex-col">
              <div className="absolute top-5 right-5 text-brand-border">
                <Quote size={28} aria-hidden="true" />
              </div>

              <div className="flex gap-1 mb-4" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={15} className="fill-brand-accent text-brand-accent" />
                ))}
              </div>

              <p className="text-brand-muted text-sm leading-relaxed mb-6 flex-1">"{t.review}"</p>

              <div className="flex items-center gap-3 pt-4 border-t border-brand-border">
                <div className="w-10 h-10 rounded-full bg-brand-accent text-white flex items-center justify-center font-bold text-sm flex-shrink-0">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="text-brand-ink font-semibold text-sm">{t.name}</p>
                    {t.verified && <BadgeCheck size={14} className="text-brand-accent" />}
                  </div>
                  <p className="text-brand-muted text-xs">{t.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
          <div className="surface-card p-6 relative min-h-[210px]">
            <div className="flex gap-1 mb-4">
              {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                <Star key={i} size={15} className="fill-brand-accent text-brand-accent" />
              ))}
            </div>
            <p className="text-brand-muted text-sm leading-relaxed mb-6">"{testimonials[current].review}"</p>
            <div className="flex items-center gap-3 pt-3 border-t border-brand-border">
              <div className="w-10 h-10 rounded-full bg-brand-accent text-white flex items-center justify-center font-bold flex-shrink-0">
                {testimonials[current].name.charAt(0)}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <p className="text-brand-ink font-semibold text-sm">{testimonials[current].name}</p>
                  {testimonials[current].verified && <BadgeCheck size={14} className="text-brand-accent" />}
                </div>
                <p className="text-brand-muted text-xs">{testimonials[current].city}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full bg-white border border-brand-border hover:border-brand-accent text-brand-ink flex items-center justify-center"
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
                    i === current ? 'bg-brand-accent w-6' : 'bg-brand-border w-2.5'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full bg-white border border-brand-border hover:border-brand-accent text-brand-ink flex items-center justify-center"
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
