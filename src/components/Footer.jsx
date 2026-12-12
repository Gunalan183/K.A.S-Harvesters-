import { Phone, MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS, NAV_LINKS } from '../data/constants';

function FacebookIcon() {
  return (
    <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
function YoutubeIcon() {
  return (
    <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#d99a22" />
    </svg>
  );
}
function InstagramIcon() {
  return (
    <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path fill="#e6b435" d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="white" strokeWidth="2" />
    </svg>
  );
}

export default function Footer() {
  const handleNav = (href) => {
    const el = document.querySelector(href);
    if (el) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const offsetPosition = elementRect - bodyRect - offset;

      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-field-950 text-white relative overflow-hidden">
      {/* top gold hairline */}
      <div className="h-1 bg-gradient-to-r from-paddy-600 via-paddy-400 to-paddy-600" />

      {/* decorative wheat */}
      <div className="absolute right-0 bottom-0 w-56 h-56 opacity-10 pointer-events-none hidden md:block text-paddy-400">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
          <path d="M10 90 C 20 80, 40 50, 70 20 C 75 15, 80 10, 85 5 C 80 12, 75 25, 76 30 C 77 35, 60 60, 10 90 Z" />
          <path d="M25 80 C 35 68, 55 42, 60 38 C 65 34, 70 30, 75 28 C 70 32, 62 46, 52 56 C 42 66, 25 80, 25 80 Z" />
          <path d="M40 70 C 48 58, 62 38, 66 34 C 70 30, 78 24, 82 20 C 76 26, 68 40, 58 52 C 48 64, 40 70, 40 70 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <img
                src="/Logo/K.A.S Logo.png"
                alt="K.A.S Harvesters Logo"
                className="h-12 w-auto object-contain"
              />
              <div className="leading-none">
                <div className="font-black text-white text-lg tracking-tight">K.A.S</div>
                <div className="font-black text-paddy-400 text-lg tracking-tight">HARVESTERS</div>
              </div>
            </div>
            <p className="font-tamil text-sm text-field-200/70 leading-relaxed mb-6">
              விவசாயிகளின் நம்பிக்கையான அறுவடை சேவை.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center hover:scale-110 transition-transform"
              >
                <FacebookIcon />
              </a>
              <a
                href={BUSINESS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-[#25D366] flex items-center justify-center hover:scale-110 transition-transform"
              >
                <MessageCircle size={16} fill="white" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-red-600 flex items-center justify-center hover:scale-110 transition-transform"
              >
                <YoutubeIcon />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-gradient-to-tr from-paddy-500 via-paddy-600 to-field-800 flex items-center justify-center hover:scale-110 transition-transform"
              >
                <InstagramIcon />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-sans font-bold text-white mb-5 text-sm uppercase tracking-[0.15em]">
              Quick Links
            </h3>
            <ul className="space-y-2.5 font-tamil text-sm text-field-200/70">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="hover:text-paddy-300 transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-paddy-500 group-hover:w-4 transition-all duration-300" />
                    <span>{link.labelTa}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="font-tamil">
            <h3 className="font-sans font-bold text-white mb-5 text-sm uppercase tracking-[0.15em]">
              Contact Info
            </h3>
            <div className="space-y-3.5 text-sm text-field-200/70">
              <a
                href={BUSINESS.phoneLink}
                className="flex items-center gap-2.5 text-white font-bold text-lg hover:text-paddy-300 transition-colors"
              >
                <Phone size={16} className="text-paddy-400" />
                <span>{BUSINESS.phone}</span>
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-paddy-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Kathirimedu, Vadakumangudi (Post),<br />
                  Katumanarkovil (TK), Cuddalore District,<br />
                  Tamil Nadu - India.
                </span>
              </div>
              <a
                href={BUSINESS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-paddy-300 transition-colors text-xs"
              >
                <MessageCircle size={14} className="text-emerald-400" />
                <span>WhatsApp-இல் தொடர்பு கொள்ளுங்கள்</span>
              </a>
            </div>
          </div>

          {/* Hours */}
          <div className="font-tamil">
            <h3 className="font-sans font-bold text-white mb-5 text-sm uppercase tracking-[0.15em]">
              Business Hours
            </h3>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <svg className="w-4 h-4 text-paddy-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
                </svg>
                <p className="font-bold text-white">24/7 சேவை</p>
              </div>
              <p className="text-field-200/50 text-xs leading-relaxed">
                ஞாயிறு உட்பட அனைத்து நாட்களும்,<br />
                அறுவடை பருவம் முழுவதும்.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 bg-black/10 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-field-200/50">
          <p>© 2026 K.A.S Harvesters. All Rights Reserved.</p>
          <p className="flex items-center gap-1.5">
            Made with <span className="text-paddy-400">♥</span> for Farmers
          </p>
        </div>
      </div>
    </footer>
  );
}
