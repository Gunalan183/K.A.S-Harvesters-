import { Phone, MessageCircle } from 'lucide-react';
import { BUSINESS } from '../data/constants';

export default function MobileActionBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-white/95 backdrop-blur-md border-t border-field-200 shadow-[0_-8px_30px_rgba(18,38,18,0.12)]">
      <div className="flex">
        <a
          href={BUSINESS.phoneLink}
          className="flex-1 flex flex-col items-center justify-center py-2.5 gap-0.5 bg-field-800 text-white hover:bg-field-700 transition-colors active:scale-[0.98]"
          aria-label="Call K.A.S Harvesters"
        >
          <Phone size={18} className="text-paddy-300" />
          <span className="text-[10px] sm:text-xs font-bold font-tamil">அழைக்கவும்</span>
        </a>
        <a
          href={BUSINESS.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex flex-col items-center justify-center py-2.5 gap-0.5 bg-[#25D366] text-white hover:bg-[#1ebd56] transition-colors active:scale-[0.98]"
          aria-label="WhatsApp K.A.S Harvesters"
        >
          <MessageCircle size={18} />
          <span className="text-[10px] sm:text-xs font-bold">WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
