import { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { BUSINESS, NAV_LINKS } from '../data/constants';

const linkVariants = {
  hidden: { opacity: 0, x: -16 },
  show: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.06 * i, duration: 0.3, ease: 'easeOut' },
  }),
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active section on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    NAV_LINKS.forEach((l) => {
      const el = document.querySelector(l.href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNav = (href) => {
    setOpen(false);
    setActive(href);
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
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* ── Top utility bar ── */}
      <div className="bg-field-950 text-field-100 text-[11px] py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between font-tamil">
          <div className="flex items-center gap-2">
            <MapPin size={12} className="text-paddy-400" />
            <span className="tracking-wide">
              Kathirimedu, Vadakumangudi (Post), Katumanarkovil (TK), Cuddalore
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={BUSINESS.phoneLink}
              className="flex items-center gap-1.5 hover:text-paddy-300 transition-colors"
            >
              <Phone size={12} className="text-paddy-400" />
              <span className="font-semibold">{BUSINESS.phone}</span>
            </a>
            <a
              href={BUSINESS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-paddy-300 hover:text-white transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.197 1.45 4.817 1.453 5.461 0 9.897-4.432 9.9-9.898.002-2.65-1.03-5.138-2.906-7.01C16.58 1.83 14.09.798 11.447.798c-5.468 0-9.91 4.433-9.913 9.9-.001 1.77.462 3.5 1.34 5.03l-.974 3.56 3.65-.957zm12.385-6.917c-.328-.164-1.942-.958-2.242-1.069-.3-.109-.519-.164-.736.164-.219.328-.847 1.069-1.038 1.287-.19.219-.382.245-.71.082-.328-.164-1.386-.51-2.64-1.627-.975-.87-1.633-1.946-1.824-2.274-.19-.329-.02-.507.143-.671.147-.148.328-.383.492-.575.164-.19.219-.328.328-.548.11-.219.055-.41-.027-.574-.082-.164-.736-1.778-1.009-2.434-.265-.636-.53-.55-.736-.56-.19-.01-.41-.01-.628-.01s-.574.083-.874.41c-.3.328-1.147 1.12-1.147 2.733 0 1.614 1.175 3.174 1.339 3.393.164.219 2.313 3.532 5.6 4.95 2.736 1.18 3.293 1.124 4.475.956.883-.127 1.942-.794 2.215-1.52.274-.727.274-1.35.19-1.479-.083-.129-.3-.185-.628-.348z" />
              </svg>
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* ── Main navbar ── */}
      <div
        className={`bg-white/85 backdrop-blur-md border-b transition-all duration-300 ${
          scrolled ? 'border-field-200 shadow-sm' : 'border-transparent shadow-none'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button
              onClick={() => handleNav('#home')}
              className="flex items-center shrink-0 group"
              aria-label="K.A.S Harvesters Home"
            >
              <img
                src="/Logo/K.A.S Logo.png"
                alt="K.A.S Harvesters Logo"
                className="h-10 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
              />
            </button>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = active === link.href;
                return (
                  <button
                    key={link.href}
                    onClick={() => handleNav(link.href)}
                    className={`relative font-tamil font-semibold text-sm px-3.5 py-2 rounded-full transition-colors duration-200 ${
                      isActive ? 'text-field-800' : 'text-ink/70 hover:text-field-800'
                    }`}
                  >
                    {link.labelTa}
                    <span
                      className={`absolute left-3.5 right-3.5 -bottom-0.5 h-0.5 rounded-full bg-paddy-500 transition-all duration-300 ${
                        isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-50'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            {/* Right controls */}
            <div className="flex items-center gap-2.5">
              <a
                href={BUSINESS.phoneLink}
                className="hidden sm:flex items-center gap-2 bg-field-800 hover:bg-field-700 text-white font-bold text-sm px-5 py-2.5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-field-800/25 hover:-translate-y-0.5"
              >
                <Phone size={15} className="text-paddy-300" />
                <span>{BUSINESS.phone}</span>
              </a>

              {/* Compact phone — small screens only, left of menu icon */}
              <a
                href={BUSINESS.phoneLink}
                className="sm:hidden flex items-center gap-1 bg-paddy-400 hover:bg-paddy-300 text-field-950 font-black text-[11px] px-3 py-2 rounded-full transition-colors shrink-0"
                aria-label={`Call ${BUSINESS.phone}`}
              >
                <Phone size={12} className="fill-current" />
                {BUSINESS.phone}
              </a>

              <button
                onClick={() => setOpen(!open)}
                className="lg:hidden p-2 rounded-xl text-field-900 hover:bg-field-100 transition-colors"
                aria-label="Toggle menu"
              >
                {open ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden bg-white/95 backdrop-blur-md border-b border-field-100 shadow-xl overflow-hidden"
          >
            <nav className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.href}
                  custom={i}
                  variants={linkVariants}
                  initial="hidden"
                  animate="show"
                  onClick={() => handleNav(link.href)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl font-tamil font-bold text-[15px] transition-colors text-left ${
                    active === link.href
                      ? 'bg-field-50 text-field-800'
                      : 'text-ink/80 hover:bg-field-50'
                  }`}
                >
                  <span>{link.labelTa}</span>
                  <span className="text-field-300 text-xs">{link.label}</span>
                </motion.button>
              ))}
              <motion.a
                custom={NAV_LINKS.length}
                variants={linkVariants}
                initial="hidden"
                animate="show"
                href={BUSINESS.phoneLink}
                className="mt-3 flex items-center justify-center gap-2 w-full bg-field-800 text-white py-3.5 rounded-2xl font-bold text-sm"
              >
                <Phone size={16} className="text-paddy-300" />
                {BUSINESS.phone}
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
