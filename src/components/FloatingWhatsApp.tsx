import { MessageSquare } from 'lucide-react';
import { config } from '../data/config';

const FloatingWhatsApp = () => {
  return (
    <a
      href={`https://wa.me/${config.business.whatsapp}?text=Hello%20${encodeURIComponent(config.business.shortName)},%20I%20want%20to%20book%20a%20vehicle.`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 bg-[#25D366] hover:bg-[#1fb858] text-white p-3 sm:p-4 rounded-full shadow-lg transition-all hover:-translate-y-0.5 z-40 flex items-center justify-center group"
      aria-label="Chat on WhatsApp"
    >
      <MessageSquare size={22} className="sm:w-6 sm:h-6" />
      <span className="hidden sm:block absolute right-16 bg-brand-ink text-white text-xs font-semibold py-2 px-4 rounded-xl shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Need a cab? Chat on WhatsApp
      </span>
    </a>
  );
};

export default FloatingWhatsApp;
