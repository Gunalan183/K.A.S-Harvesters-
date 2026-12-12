import { motion } from 'framer-motion';
import { Phone, MapPin, Wheat, Tractor, Truck, ShieldCheck } from 'lucide-react';
import { BUSINESS, MARQUEE_ITEMS, STATS } from '../data/constants';

function WaIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} className="fill-white shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.197 1.45 4.817 1.453 5.461 0 9.897-4.432 9.9-9.898.002-2.65-1.03-5.138-2.906-7.01C16.58 1.83 14.09.798 11.447.798c-5.468 0-9.91 4.433-9.913 9.9-.001 1.77.462 3.5 1.34 5.03l-.974 3.56 3.65-.957zm12.385-6.917c-.328-.164-1.942-.958-2.242-1.069-.3-.109-.519-.164-.736.164-.219.328-.847 1.069-1.038 1.287-.19.219-.382.245-.71.082-.328-.164-1.386-.51-2.64-1.627-.975-.87-1.633-1.946-1.824-2.274-.19-.329-.02-.507.143-.671.147-.148.328-.383.492-.575.164-.19.219-.328.328-.548.11-.219.055-.41-.027-.574-.082-.164-.736-1.778-1.009-2.434-.265-.636-.53-.55-.736-.56-.19-.01-.41-.01-.628-.01s-.574.083-.874.41c-.3.328-1.147 1.12-1.147 2.733 0 1.614 1.175 3.174 1.339 3.393.164.219 2.313 3.532 5.6 4.95 2.736 1.18 3.293 1.124 4.475.956.883-.127 1.942-.794 2.215-1.52.274-.727.274-1.35.19-1.479-.083-.129-.3-.185-.628-.348z" />
    </svg>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (d = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: d, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-cream">
      {/* ── Soft background decoration ── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-field-100/60 blur-3xl" />
        <div className="absolute top-1/3 -left-40 w-[420px] h-[420px] rounded-full bg-paddy-100/50 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: 'radial-gradient(#d3e8cc 1px, transparent 1px)',
            backgroundSize: '26px 26px',
          }}
        />
      </div>

      {/* ── Main content ── */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 md:pt-32 pb-14 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">

          {/* ── Left: copy ── */}
          <div className="lg:col-span-6 xl:col-span-6">
            <motion.div
              variants={fadeUp} initial="hidden" animate="show" custom={0.05}
              className="inline-flex items-center gap-2 bg-white border border-field-200 text-field-700 text-xs font-bold px-4 py-1.5 rounded-full mb-6 shadow-sm"
            >
              <Wheat size={13} className="text-paddy-500" />
              <span className="font-tamil">சிதம்பரம் • கடலூர் • தமிழ்நாடு</span>
            </motion.div>

            <motion.h1
              variants={fadeUp} initial="hidden" animate="show" custom={0.12}
              className="font-tamil font-black text-field-950 leading-[1.12] tracking-tight"
              style={{ fontSize: 'clamp(2.1rem, 6vw, 3.6rem)' }}
            >
              விவசாயிகளின்
              <br />
              நம்பிக்கையான{' '}
              <span className="relative inline-block text-field-700">
                அறுவடை சேவை
                <svg viewBox="0 0 300 14" className="absolute -bottom-1 left-0 w-full h-3 text-paddy-400" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 10 C 60 2, 140 2, 298 8" stroke="currentColor" strokeWidth="5" strokeLinecap="round" fill="none" />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp} initial="hidden" animate="show" custom={0.2}
              className="font-display italic text-field-800/80 text-lg md:text-xl mt-4 mb-1"
            >
              {BUSINESS.taglineEn}
            </motion.p>

            <motion.p
              variants={fadeUp} initial="hidden" animate="show" custom={0.26}
              className="font-tamil text-ink/60 text-sm md:text-[15px] max-w-md mb-8 leading-relaxed"
            >
              K.A.S Harvesters — combining modern machinery with trusted local service for paddy farmers across Chidambaram & Cuddalore district.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp} initial="hidden" animate="show" custom={0.32}
              className="flex flex-wrap items-center gap-3 mb-10"
            >
              <a
                href={BUSINESS.phoneLink}
                className="group flex items-center gap-2.5 bg-field-800 hover:bg-field-700 text-white font-bold text-sm pl-3 pr-6 py-3 rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-field-800/25 hover:-translate-y-0.5"
              >
                <span className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center group-hover:bg-paddy-400 group-hover:text-field-950 transition-colors">
                  <Phone size={16} />
                </span>
                இன்றே அழைக்கவும்
              </a>
              <a
                href={BUSINESS.whatsapp}
                target="_blank" rel="noopener noreferrer"
                className="group flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebd56] text-white font-bold text-sm pl-3 pr-6 py-3 rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/25 hover:-translate-y-0.5"
              >
                <span className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center">
                  <WaIcon size={16} />
                </span>
                WhatsApp அனுப்பு
              </a>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 bg-white hover:bg-field-50 border border-field-200 text-field-800 font-bold text-sm px-5 py-3 rounded-full transition-all duration-300 hover:-translate-y-0.5"
              >
                <MapPin size={15} className="text-paddy-600" />
                வழிகளைப் பெறுங்கள்
              </a>
            </motion.div>

            {/* Mini stats */}
            <motion.div
              variants={fadeUp} initial="hidden" animate="show" custom={0.4}
              className="grid grid-cols-3 gap-4 max-w-md"
            >
              {STATS.map((s) => (
                <div key={s.value} className="border-l-2 border-paddy-400 pl-3">
                  <p className="font-display font-semibold text-field-900 text-lg md:text-xl leading-tight">{s.value}</p>
                  <p className="font-tamil text-[11px] text-ink/55 leading-tight mt-0.5">{s.labelTa}</p>
                  <p className="text-[10px] text-ink/40 uppercase tracking-wide">{s.labelEn}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Right: hero image ── */}
          <div className="lg:col-span-6 xl:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.25, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Arch-shaped image frame */}
              <div className="relative rounded-t-[180px] rounded-b-[2.5rem] overflow-hidden shadow-2xl shadow-field-950/20 border-4 border-white">
                <img
                  src="/images/karthar-hero.png"
                  alt="K.A.S Harvesters Kartar 4000 Combine Harvester"
                  fetchPriority="high"
                  className="w-full h-[380px] md:h-[460px] lg:h-[520px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-field-950/25 via-transparent to-transparent" />
              </div>

              {/* Floating badge — machine */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="absolute -left-3 md:-left-8 top-16 animate-float"
              >
                <div className="bg-white/95 backdrop-blur rounded-2xl shadow-lg shadow-field-950/10 px-4 py-3 flex items-center gap-3 border border-field-100">
                  <div className="w-10 h-10 rounded-xl bg-field-100 flex items-center justify-center text-field-700">
                    <Tractor size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-field-950 text-sm leading-tight">Kartar 4000</p>
                    <p className="font-tamil text-[11px] text-ink/55">காம்பைன் ஹார்வெஸ்டர்</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating badge — trust */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.85, duration: 0.5 }}
                className="absolute -right-2 md:-right-6 bottom-20 animate-float-soft"
              >
                <div className="bg-field-950/95 backdrop-blur rounded-2xl shadow-lg px-4 py-3 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-paddy-400/20 flex items-center justify-center text-paddy-300">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <p className="font-tamil font-bold text-white text-sm leading-tight">விவசாயி நம்பிக்கை</p>
                    <p className="text-[10px] text-field-200/80 uppercase tracking-wide">Trusted by Farmers</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating badge — transport */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute -left-1 md:-left-10 bottom-8 animate-float"
                style={{ animationDelay: '1.2s' }}
              >
                <div className="bg-white/95 backdrop-blur rounded-2xl shadow-lg shadow-field-950/10 px-4 py-3 flex items-center gap-3 border border-field-100">
                  <div className="w-10 h-10 rounded-xl bg-paddy-100 flex items-center justify-center text-paddy-700">
                    <Truck size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-field-950 text-sm leading-tight">Transport Ready</p>
                    <p className="font-tamil text-[11px] text-ink/55">லாரி வசதி</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Marquee strip ── */}
      <div className="relative border-y border-field-200/70 bg-white/70 backdrop-blur-sm py-3.5 overflow-hidden">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center shrink-0" aria-hidden={copy === 1}>
              {MARQUEE_ITEMS.map((item, i) => (
                <span key={`${copy}-${i}`} className="flex items-center gap-6 px-6">
                  <span className={`font-tamil font-bold text-sm ${i % 2 === 0 ? 'text-field-800' : 'text-ink/50'}`}>
                    {item}
                  </span>
                  <Wheat size={13} className="text-paddy-500 shrink-0" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
