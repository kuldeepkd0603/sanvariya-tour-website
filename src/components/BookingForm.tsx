import { useState } from 'react';
import { Phone, Mail, MapPin, MessageSquare, Clock } from 'lucide-react';
import { config } from '../data/config';

interface BookingFormProps {
  selectedVehicle: string;
  onVehicleChange: (vehicleName: string) => void;
}

const BookingForm = ({ selectedVehicle, onVehicleChange }: BookingFormProps) => {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    pickup: '',
    drop: '',
    travelDate: '',
    returnDate: '',
    passengers: '',
    tripType: 'One Way',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    if (e.target.name === 'vehicleType') {
      onVehicleChange(e.target.value);
      return;
    }
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const message = `Hello ${config.business.name},

I want to book a vehicle.

*Name:* ${formData.name}
*Mobile:* ${formData.mobile}
*Pickup:* ${formData.pickup}
*Drop:* ${formData.drop}
*Travel Date:* ${formData.travelDate}
*Return Date:* ${formData.returnDate || 'N/A'}
*Passengers:* ${formData.passengers}
*Vehicle:* ${selectedVehicle || 'Suggest Best Vehicle'}
*Trip Type:* ${formData.tripType}

Please share the best available price.`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${config.business.whatsapp}?text=${encodedMessage}`, '_blank');
  };

  return (
    <section
      id="booking-form"
      aria-labelledby="booking-heading"
      className="py-16 lg:py-24 bg-brand-surface border-t border-brand-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Information */}
          <div id="contact" className="lg:col-span-5">
            <p className="eyebrow-accent mb-2.5">Book &amp; Contact</p>
            <h2 id="booking-heading" className="section-heading mb-4">
              Booking &amp; 24×7 Dispatch
            </h2>
            <div className="divider-accent mb-6" />
            <p className="text-brand-muted text-base leading-relaxed mb-8">
              Share your pickup point, destination, travel date, and preferred vehicle. Your enquiry opens
              directly in WhatsApp with our Ujjain team for fast confirmation.
            </p>

            <div className="space-y-4">
              <div className="surface-card p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-accent-soft text-brand-accent flex items-center justify-center flex-shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted mb-1">
                    Direct Phone Numbers
                  </p>
                  <a
                    href={`tel:${config.business.phone.replace(/[^0-9+]/g, '')}`}
                    className="block font-bold text-brand-ink hover:text-brand-accent transition-colors text-base"
                  >
                    {config.business.phone}{' '}
                    <span className="font-normal text-sm text-brand-muted">({config.business.phoneName})</span>
                  </a>
                  <a
                    href={`tel:${config.business.secondaryPhone.replace(/[^0-9+]/g, '')}`}
                    className="block font-bold text-brand-ink hover:text-brand-accent transition-colors text-base mt-1"
                  >
                    {config.business.secondaryPhone}{' '}
                    <span className="font-normal text-sm text-brand-muted">
                      ({config.business.secondaryPhoneName})
                    </span>
                  </a>
                </div>
              </div>

              <div className="surface-card p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-accent text-white flex items-center justify-center flex-shrink-0">
                  <MessageSquare size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted mb-1">
                    WhatsApp Dispatch
                  </p>
                  <a
                    href={`https://wa.me/${config.business.whatsapp}?text=Hello%20Sanvariya%20Tour%20%26%20Travels,%20I%20want%20to%20book%20a%20cab.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-brand-ink hover:text-brand-accent transition-colors text-base"
                  >
                    +{config.business.whatsapp}
                  </a>
                  <p className="text-xs text-brand-muted mt-0.5">Instant fare quote &amp; trip confirmation</p>
                </div>
              </div>

              <div className="surface-card p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-accent-soft text-brand-accent flex items-center justify-center flex-shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted mb-1">
                    Email &amp; Hours
                  </p>
                  <a
                    href={`mailto:${config.business.email}`}
                    className="font-semibold text-brand-ink hover:text-brand-accent transition-colors text-sm block"
                  >
                    {config.business.email}
                  </a>
                  <p className="text-xs text-brand-muted mt-1 flex items-center gap-1.5">
                    <Clock size={12} className="text-brand-accent" /> {config.business.hours} ·{' '}
                    <MapPin size={12} className="text-brand-accent" /> Ujjain, Indore &amp; Dewas
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-7">
            <div className="surface-card overflow-hidden">
              <div className="bg-white px-6 py-6 sm:px-8 border-b border-brand-border">
                <h3 className="text-2xl font-bold text-brand-ink">Quick Booking &amp; Enquiry</h3>
                <p className="text-brand-muted text-sm mt-1">
                  Get a free fare quote directly on WhatsApp — zero booking app needed
                </p>
              </div>

              <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5 bg-white" aria-label="Taxi booking enquiry form">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="booking-name" className="block text-sm font-semibold text-brand-ink mb-1.5">
                      Name *
                    </label>
                    <input
                      id="booking-name"
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 bg-white border border-brand-border rounded-xl text-brand-ink placeholder-brand-muted/70 focus:ring-2 focus:ring-brand-accent focus:border-brand-accent outline-none transition text-sm"
                      placeholder="Your Full Name"
                    />
                  </div>
                  <div>
                    <label htmlFor="booking-mobile" className="block text-sm font-semibold text-brand-ink mb-1.5">
                      Mobile Number *
                    </label>
                    <input
                      id="booking-mobile"
                      required
                      type="tel"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 bg-white border border-brand-border rounded-xl text-brand-ink placeholder-brand-muted/70 focus:ring-2 focus:ring-brand-accent focus:border-brand-accent outline-none transition text-sm"
                      placeholder="+91 9XXXXXXXXX"
                    />
                  </div>
                  <div>
                    <label htmlFor="booking-pickup" className="block text-sm font-semibold text-brand-ink mb-1.5">
                      Pickup Location *
                    </label>
                    <input
                      id="booking-pickup"
                      required
                      type="text"
                      name="pickup"
                      value={formData.pickup}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 bg-white border border-brand-border rounded-xl text-brand-ink placeholder-brand-muted/70 focus:ring-2 focus:ring-brand-accent focus:border-brand-accent outline-none transition text-sm"
                      placeholder="e.g. Ujjain Station / Indore Airport"
                    />
                  </div>
                  <div>
                    <label htmlFor="booking-drop" className="block text-sm font-semibold text-brand-ink mb-1.5">
                      Destination / Drop Location *
                    </label>
                    <input
                      id="booking-drop"
                      required
                      type="text"
                      name="drop"
                      value={formData.drop}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 bg-white border border-brand-border rounded-xl text-brand-ink placeholder-brand-muted/70 focus:ring-2 focus:ring-brand-accent focus:border-brand-accent outline-none transition text-sm"
                      placeholder="e.g. Mahakaleshwar / Omkareshwar"
                    />
                  </div>
                  <div>
                    <label htmlFor="booking-travel-date" className="block text-sm font-semibold text-brand-ink mb-1.5">
                      Travel Date *
                    </label>
                    <input
                      id="booking-travel-date"
                      required
                      type="date"
                      name="travelDate"
                      value={formData.travelDate}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 bg-white border border-brand-border rounded-xl text-brand-ink focus:ring-2 focus:ring-brand-accent focus:border-brand-accent outline-none transition text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="booking-return-date" className="block text-sm font-semibold text-brand-ink mb-1.5">
                      Return Date (Optional)
                    </label>
                    <input
                      id="booking-return-date"
                      type="date"
                      name="returnDate"
                      value={formData.returnDate}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 bg-white border border-brand-border rounded-xl text-brand-ink focus:ring-2 focus:ring-brand-accent focus:border-brand-accent outline-none transition text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="booking-passengers" className="block text-sm font-semibold text-brand-ink mb-1.5">
                      Number of Passengers *
                    </label>
                    <input
                      id="booking-passengers"
                      required
                      type="number"
                      min="1"
                      name="passengers"
                      value={formData.passengers}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 bg-white border border-brand-border rounded-xl text-brand-ink placeholder-brand-muted/70 focus:ring-2 focus:ring-brand-accent focus:border-brand-accent outline-none transition text-sm"
                      placeholder="e.g. 4"
                    />
                  </div>
                  <div>
                    <label htmlFor="booking-trip-type" className="block text-sm font-semibold text-brand-ink mb-1.5">
                      Trip Type *
                    </label>
                    <select
                      id="booking-trip-type"
                      required
                      name="tripType"
                      value={formData.tripType}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 bg-white border border-brand-border rounded-xl text-brand-ink focus:ring-2 focus:ring-brand-accent focus:border-brand-accent outline-none transition text-sm"
                    >
                      <option>One Way</option>
                      <option>Round Trip</option>
                      <option>Local</option>
                      <option>Outstation</option>
                      <option>Airport Transfer</option>
                      <option>Full Day</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="booking-vehicle" className="block text-sm font-semibold text-brand-ink mb-1.5">
                      Vehicle Preference
                    </label>
                    <select
                      id="booking-vehicle"
                      name="vehicleType"
                      value={selectedVehicle}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 bg-white border border-brand-border rounded-xl text-brand-ink focus:ring-2 focus:ring-brand-accent focus:border-brand-accent outline-none transition text-sm"
                    >
                      <option value="">Let us suggest the best vehicle</option>
                      {config.vehicles.map((v) => (
                        <option key={v.id} value={v.name}>
                          {v.name} ({v.capacity})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  id="get-quote-btn"
                  type="submit"
                  className="w-full bg-brand-accent hover:bg-brand-accent-dark text-white py-3.5 rounded-full text-base font-semibold transition-colors shadow-sm flex items-center justify-center gap-2"
                >
                  <MessageSquare size={18} />
                  Get a Free Quote via WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
