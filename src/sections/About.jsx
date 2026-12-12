import { motion } from 'framer-motion';
import { Phone, MessageCircle, MapPin, Compass, User } from 'lucide-react';
import SectionWrapper from '../components/SectionWrapper';
import { BUSINESS } from '../data/constants';

export default function About() {
  return (
    <SectionWrapper id="about" className="py-20 lg:py-24 bg-white relative overflow-hidden">
      <div className="absolute -right-24 top-20 w-80 h-80 rounded-full bg-field-100/40 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-field-600 bg-field-100 border border-field-200 px-4 py-1.5 rounded-full mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-paddy-500" />
            About Us
          </span>
          <h2 className="font-tamil text-3xl md:text-[2.75rem] font-black text-field-950 leading-tight mb-3">
            எங்களைப் பற்றி
          </h2>
          <p className="font-display italic text-field-800/70 text-lg">
            Rooted in the fields, grown with farmers
          </p>
          <div className="flex items-center justify-center gap-2 mt-5">
            <span className="h-px w-10 bg-paddy-400" />
            <span className="w-2 h-2 rotate-45 bg-paddy-400" />
            <span className="h-px w-10 bg-paddy-400" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* ── About card ── */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 bg-field-50/70 border border-field-100 rounded-[2rem] p-7 md:p-9 flex flex-col"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-field-800 text-paddy-300 flex items-center justify-center shrink-0 shadow-md">
                <User size={24} />
              </div>
              <div>
                <h3 className="font-display font-semibold text-field-950 text-xl leading-tight">K.A.S Harvesters</h3>
                <p className="font-tamil text-field-600 text-xs font-bold mt-0.5">{BUSINESS.owner}</p>
              </div>
            </div>

            <div className="space-y-3.5 text-ink/65 font-tamil text-[13px] md:text-sm leading-relaxed">
              <p>
                K.A.S Harvesters என்பது விவசாயிகளின் அறுவடை மற்றும் விவசாய இயந்திர தேவைகளுக்கு நம்பிக்கையான சேவையை வழங்கும் ஒரு உள்ளூர் விவசாய இயந்திர சேவை நிறுவனம்.
              </p>
              <p>
                நவீன விவசாய இயந்திரங்களை பயன்படுத்தி விவசாயப் பணிகளை எளிதாகவும் திறமையாகவும் செய்ய உதவுவதே எங்கள் நோக்கம்.
              </p>
              <p className="font-black text-field-800">
                விவசாயிகளின் தேவையே எங்கள் முன்னுரிமை.
              </p>
            </div>

            <a
              href={BUSINESS.phoneLink}
              className="mt-auto inline-flex items-center gap-2 bg-field-800 hover:bg-field-700 text-white px-6 py-3 rounded-full font-bold text-sm shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 w-fit"
            >
              <Phone size={15} />
              இன்றே அழைக்கவும்
            </a>
          </motion.div>

          {/* ── Location card ── */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 bg-white border border-field-100 rounded-[2rem] p-7 md:p-8 shadow-[0_2px_20px_rgba(18,38,18,0.05)] flex flex-col"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-paddy-100 text-paddy-700 flex items-center justify-center">
                <MapPin size={20} />
              </div>
              <h3 className="font-tamil font-black text-field-950 text-lg">எங்கள் இருப்பிடம்</h3>
            </div>

            <div className="space-y-1 font-tamil font-bold text-ink/70 text-[13px] mb-5">
              <p>{BUSINESS.address.line1}</p>
              <p>{BUSINESS.address.line2}</p>
              <p>{BUSINESS.address.line3}</p>
              <p>{BUSINESS.address.line4}</p>
              <p>{BUSINESS.address.line5}</p>
            </div>

            <div className="rounded-2xl overflow-hidden border border-field-100 bg-field-50 flex-grow min-h-[180px]">
              <iframe
                title="K.A.S Harvesters Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.0418436838363!2d79.67096992534144!3d11.331652288968177!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a54dd4f9e41980f%3A0x8e019eea0debf09f!2sKAS%20Harvesters!5e0!3m2!1sen!2sin!4v1797069132975!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '180px', display: 'block' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>

            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 w-full inline-flex items-center justify-center gap-2 bg-white border border-field-200 text-field-800 hover:bg-field-50 py-3 rounded-full font-bold text-sm transition-all duration-300"
            >
              <Compass size={15} className="text-paddy-600" />
              வழிகளைப் பெறுங்கள்
            </a>
          </motion.div>

          {/* ── Contact card ── */}
          <motion.div
            id="contact"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 bg-field-950 rounded-[2rem] p-7 md:p-9 text-white flex flex-col relative overflow-hidden"
          >
            <div
              className="absolute inset-0 opacity-[0.07] pointer-events-none"
              style={{ backgroundImage: 'radial-gradient(#e6b435 1px, transparent 1px)', backgroundSize: '22px 22px' }}
            />
            <div className="relative">
              <h3 className="font-tamil font-black text-2xl mb-1.5">தொடர்பு கொள்ளுங்கள்</h3>
              <p className="font-tamil text-field-200/70 text-xs mb-7">இன்றே தொடர்பு கொள்ளுங்கள் — விரைவான பதில்</p>

              <a
                href={BUSINESS.phoneLink}
                className="flex items-center gap-3 text-paddy-300 hover:text-white transition-colors mb-8 group"
              >
                <span className="w-12 h-12 rounded-2xl bg-white/10 group-hover:bg-paddy-400/20 flex items-center justify-center transition-colors">
                  <Phone size={22} />
                </span>
                <span className="font-display font-semibold text-3xl tracking-wide">{BUSINESS.phone}</span>
              </a>

              <div className="space-y-3">
                <a
                  href={BUSINESS.phoneLink}
                  className="w-full flex items-center justify-center gap-2 bg-paddy-400 hover:bg-paddy-300 text-field-950 py-3.5 rounded-full font-black text-sm transition-all duration-300 hover:-translate-y-0.5"
                >
                  <Phone size={15} />
                  இன்றே அழைக்கவும்
                </a>
                <a
                  href={BUSINESS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebd56] text-white py-3.5 rounded-full font-black text-sm transition-all duration-300 hover:-translate-y-0.5"
                >
                  <MessageCircle size={15} />
                  WhatsApp
                </a>
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/15 text-white py-3.5 rounded-full font-black text-sm transition-all duration-300"
                >
                  <MapPin size={15} />
                 Get Directions
                </a>
              </div>

              <p className="font-tamil text-center text-field-200/60 text-[11px] mt-7 leading-relaxed">
                <span className="text-[#FAB818]">உங்கள் வயல்... எங்கள் பொறுப்பு!</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
