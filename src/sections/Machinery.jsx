import { motion } from 'framer-motion';
import { ArrowUpRight, Phone, MessageCircle } from 'lucide-react';
import SectionWrapper from '../components/SectionWrapper';
import { BUSINESS } from '../data/constants';

const machines = [
  {
    name: 'Kartar 4000 Combine Harvester',
    nameTa: 'கார்டார் 4000 காம்பைன் ஹார்வெஸ்டர்',
    descTa: 'Kartar 4000 Combine Harvester மூலம் திறமையான மற்றும் நம்பிக்கையான அறுவடை சேவை.',
    tag: 'Primary Machine',
    image: '/images/karthar-with-loory.png',
  },
  {
    name: 'Farm Tractor',
    nameTa: 'விவசாய டிராக்டர்',
    descTa: 'வயல் உழவு, நிலப்படுத்திடுதல் மற்றும் பல விவசாய பணிகளுக்கு.',
    tag: 'Field Work',
    image: '/images/tractor.jpeg',
  },
  {
    name: 'Transport Lorry',
    nameTa: 'போக்குவரத்து லாரி',
    descTa: 'விவசாய இயந்திரங்கள் மற்றும் பொருட்களை பாதுகாப்பாக கொண்டு செல்லும் சேவை.',
    tag: 'Logistics',
    image: '/images/lorry-06.jpeg',
  },
];

export default function Machinery() {
  return (
    <SectionWrapper id="machinery" className="py-20 lg:py-24 bg-white relative overflow-hidden">
      {/* faint field rows decoration */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-field-200 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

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
            Our Fleet
          </span>
          <h2 className="font-tamil text-3xl md:text-[2.75rem] font-black text-field-950 leading-tight mb-3">
            எங்கள் இயந்திரங்கள்
          </h2>
          <p className="font-display italic text-field-800/70 text-lg">
            Modern machines, trusted hands
          </p>
          <div className="flex items-center justify-center gap-2 mt-5">
            <span className="h-px w-10 bg-paddy-400" />
            <span className="w-2 h-2 rotate-45 bg-paddy-400" />
            <span className="h-px w-10 bg-paddy-400" />
          </div>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {machines.map((m, i) => (
            <motion.article
              key={m.name}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-white rounded-[1.75rem] border border-field-100 shadow-[0_2px_20px_rgba(18,38,18,0.06)] hover:shadow-[0_20px_50px_rgba(18,38,18,0.12)] hover:-translate-y-2 transition-all duration-500 overflow-hidden flex flex-col"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden bg-field-50">
                <img
                  src={m.image}
                  alt={m.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-field-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur text-field-800 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                  {m.tag}
                </span>
                <span className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-white text-field-800 flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500 shadow-md">
                  <ArrowUpRight size={18} />
                </span>
              </div>

              {/* Body */}
              <div className="p-6 lg:p-7 flex flex-col flex-grow">
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-paddy-600 mb-1.5">
                  0{i + 1}
                </p>
                <h3 className="font-display font-semibold text-field-950 text-xl leading-snug mb-1">
                  {m.name}
                </h3>
                <p className="font-tamil font-bold text-field-700 text-sm mb-3">
                  {m.nameTa}
                </p>
                <p className="font-tamil text-ink/55 text-[13px] leading-relaxed mb-6 flex-grow">
                  {m.descTa}
                </p>

                <div className="flex gap-2.5 pt-5 border-t border-field-100">
                  <a
                    href={BUSINESS.phoneLink}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 bg-field-800 hover:bg-field-700 text-white py-2.5 rounded-full text-xs font-bold transition-colors duration-300"
                  >
                    <Phone size={13} />
                    விவரங்களுக்கு அழை
                  </a>
                  <a
                    href={BUSINESS.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 bg-field-50 hover:bg-field-100 text-field-800 border border-field-200 py-2.5 rounded-full text-xs font-bold transition-colors duration-300"
                  >
                    <MessageCircle size={13} />
                    தொடர்பு
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
