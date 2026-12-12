import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import SectionWrapper from '../components/SectionWrapper';
import { BUSINESS } from '../data/constants';

const services = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
        <rect x="2" y="10" width="20" height="8" rx="2" />
        <path strokeLinecap="round" d="M6 10V8a6 6 0 0 1 12 0v2" />
        <circle cx="7" cy="18" r="2" />
        <circle cx="17" cy="18" r="2" />
        <path strokeLinecap="round" d="M2 14h20" />
      </svg>
    ),
    titleTa: 'கம்பைன் அறுவடை சேவை',
    descTa: 'Kartar 4000 மூலம் திறமையான அறுவடை சேவை.',
    tag: 'Combine Harvesting',
    featured: true,
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
        <circle cx="6" cy="17" r="2" />
        <circle cx="18" cy="17" r="2" />
        <path strokeLinecap="round" d="M4 17H2V9l4-4h10l4 4v4M4 17h12" />
        <path strokeLinecap="round" d="M14 5v8h6" />
      </svg>
    ),
    titleTa: 'டிராக்டர் சேவைகள்',
    descTa: 'வயல் உழவு மற்றும் பிற விவசாய பணிகள்.',
    tag: 'Tractor Services',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
        <rect x="1" y="11" width="22" height="8" rx="2" />
        <path strokeLinecap="round" d="M1 14h22" />
        <circle cx="6" cy="19" r="2" />
        <circle cx="18" cy="19" r="2" />
        <path strokeLinecap="round" d="M5 11V7l3-3h8l3 3v4" />
      </svg>
    ),
    titleTa: 'விவசாய போக்குவரத்து',
    descTa: 'விவசாய பொருட்கள் மற்றும் இயந்திரங்கள் போக்குவரத்து.',
    tag: 'Transport',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
        <path strokeLinecap="round" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    ),
    titleTa: 'விவசாய இயந்திர போக்குவரத்து',
    descTa: 'இயந்திரங்களை பாதுகாப்பாக வயலுக்கு கொண்டு வருதல்.',
    tag: 'Machinery Delivery',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
        <path strokeLinecap="round" d="M9 12l2 2 4-4" />
        <path strokeLinecap="round" d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z" />
      </svg>
    ),
    titleTa: 'முழுமையான அறுவடை ஆதரவு',
    descTa: 'அறுவடை முதல் போக்குவரத்து வரை முழுமையான ஆதரவு.',
    tag: 'Full Support',
  },
];

export default function Services() {
  const [featured, ...rest] = services;

  return (
    <SectionWrapper id="services" className="py-20 lg:py-24 bg-field-50/60 relative overflow-hidden">
      {/* soft wheat motif */}
      <div className="absolute -right-16 top-10 w-64 h-64 opacity-[0.05] pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 200 200" className="w-full h-full fill-field-800">
          <path d="M100 200 C100 130,70 90,30 50 C45 40,85 70,100 100 C115 70,155 40,170 50 C130 90,100 130,100 200Z" />
          <path d="M100 150 C100 95,60 65,20 35 C35 25,75 50,100 80 C125 50,165 25,180 35 C140 65,100 95,100 150Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-field-600 bg-white border border-field-200 px-4 py-1.5 rounded-full mb-4 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-paddy-500" />
            What We Do
          </span>
          <h2 className="font-tamil text-3xl md:text-[2.75rem] font-black text-field-950 leading-tight mb-3">
            எங்கள் சேவைகள்
          </h2>
          <p className="font-display italic text-field-800/70 text-lg">
            Complete care for every harvest
          </p>
          <div className="flex items-center justify-center gap-2 mt-5">
            <span className="h-px w-10 bg-paddy-400" />
            <span className="w-2 h-2 rotate-45 bg-paddy-400" />
            <span className="h-px w-10 bg-paddy-400" />
          </div>
        </motion.div>

        <div className="flex flex-col gap-5">

          {/* Featured card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative bg-field-950 rounded-[2rem] p-8 md:p-10 overflow-hidden"
          >
            {/* decorative circles */}
            <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full border-[36px] border-white/[0.04] pointer-events-none" />
            <div className="absolute -right-6 -bottom-10 w-40 h-40 rounded-full border-[24px] border-white/[0.04] pointer-events-none" />
            {/* grain texture dots */}
            <div
              className="absolute inset-0 opacity-[0.06] pointer-events-none"
              style={{ backgroundImage: 'radial-gradient(#e6b435 1px, transparent 1px)', backgroundSize: '22px 22px' }}
            />

            <div className="relative flex flex-col md:flex-row md:items-center gap-6">
              <div className="shrink-0 w-16 h-16 rounded-2xl bg-paddy-400/15 border border-paddy-400/30 flex items-center justify-center text-paddy-400">
                {featured.icon}
              </div>
              <div className="flex-1 min-w-0">
                <span className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] text-paddy-300 bg-paddy-400/10 border border-paddy-400/25 px-3 py-1 rounded-full mb-2.5">
                  {featured.tag}
                </span>
                <h3 className="font-tamil font-black text-white text-2xl md:text-3xl leading-tight mb-1.5">
                  {featured.titleTa}
                </h3>
                <p className="font-tamil text-field-200/80 text-sm md:text-base leading-relaxed max-w-xl">
                  {featured.descTa}
                </p>
              </div>
              <a
                href={BUSINESS.phoneLink}
                className="group shrink-0 inline-flex items-center gap-2 bg-paddy-400 hover:bg-paddy-300 text-field-950 font-black text-sm px-7 py-3.5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-paddy-400/25 hover:-translate-y-0.5"
              >
                <Phone size={15} />
                முன்பதிவு செய்யவும்
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* 4-col grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
            {rest.map((svc, i) => (
              <motion.div
                key={svc.titleTa}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="group bg-white border border-field-100 rounded-3xl p-6 shadow-[0_2px_16px_rgba(18,38,18,0.05)] hover:shadow-[0_16px_40px_rgba(18,38,18,0.1)] hover:-translate-y-1.5 hover:border-field-200 transition-all duration-500 flex flex-col"
              >
                <div className="w-12 h-12 rounded-2xl bg-field-50 group-hover:bg-field-800 flex items-center justify-center mb-5 text-field-700 group-hover:text-paddy-300 border border-field-100 group-hover:border-field-800 transition-all duration-500 shrink-0">
                  {svc.icon}
                </div>

                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-paddy-600 mb-1.5">
                  {svc.tag}
                </span>
                <h3 className="font-tamil font-black text-field-950 text-[15px] leading-snug mb-2">
                  {svc.titleTa}
                </h3>
                <p className="font-tamil text-ink/50 text-xs leading-relaxed mt-auto">
                  {svc.descTa}
                </p>

                <div className="mt-5 h-0.5 w-6 rounded-full bg-paddy-400 group-hover:w-full transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
