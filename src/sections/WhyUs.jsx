import { motion } from 'framer-motion';
import { Check, PhoneCall, ClipboardList, CalendarDays, Tractor } from 'lucide-react';
import SectionWrapper from '../components/SectionWrapper';

const reasons = [
  {
    titleTa: 'நவீன இயந்திரங்கள்',
    descTa: 'நவீன மற்றும் நன்கு பராமரிக்கப்பட்ட இயந்திரங்கள்.',
  },
  {
    titleTa: 'விவசாயிகள் முதன்மை',
    descTa: 'விவசாயிகளின் தேவையை புரிந்து செயல்படும் சேவை.',
  },
  {
    titleTa: 'நம்பிக்கையான கருவிகள்',
    descTa: 'நன்கு பராமரிக்கப்படும் மற்றும் சிறந்த நிலையான இயந்திரங்கள்.',
  },
  {
    titleTa: 'நேர்மையான சேவை',
    descTa: 'பொறுப்பான மற்றும் நேர்மையான சேவை.',
  },
  {
    titleTa: 'உள்ளூர் சேவை',
    descTa: 'கடலூர் மற்றும் சுற்றுவட்டார பகுதிகளில் விரைவான சேவை.',
  },
];

const steps = [
  {
    num: '01',
    icon: <PhoneCall size={20} />,
    title: 'தொடர்பு கொள்ளுங்கள்',
    desc: 'அழைக்கவும் அல்லது வாட்ஸ்அப் மூலம் தொடர்பு கொள்ளவும்.',
  },
  {
    num: '02',
    icon: <ClipboardList size={20} />,
    title: 'விவரங்கள் தெரிவிக்கவும்',
    desc: 'இடம், வயல் விவரம் மற்றும் தேவைகளை தெரிவிக்கவும்.',
  },
  {
    num: '03',
    icon: <CalendarDays size={20} />,
    title: 'தேதி திட்டமிடுங்கள்',
    desc: 'இயந்திரம் கிடைக்கும் தேதி உறுதி செய்யலாம்.',
  },
  {
    num: '04',
    icon: <Tractor size={20} />,
    title: 'அறுவடை சேவை',
    desc: 'எங்கள் இயந்திரங்கள் உங்கள் வயலுக்கே வரும்.',
  },
];

export default function WhyUs() {
  return (
    <SectionWrapper id="why-us" className="py-20 lg:py-24 bg-white relative overflow-hidden">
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
            Why Choose Us
          </span>
          <h2 className="font-tamil text-3xl md:text-[2.75rem] font-black text-field-950 leading-tight mb-3">
            ஏன் K.A.S Harvesters?
          </h2>
          <p className="font-display italic text-field-800/70 text-lg">
            The difference is in the details
          </p>
          <div className="flex items-center justify-center gap-2 mt-5">
            <span className="h-px w-10 bg-paddy-400" />
            <span className="w-2 h-2 rotate-45 bg-paddy-400" />
            <span className="h-px w-10 bg-paddy-400" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-start">

          {/* ── Reasons ── */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="bg-field-50/70 border border-field-100 rounded-[2rem] p-7 md:p-9"
          >
            <h3 className="font-tamil font-black text-field-950 text-xl mb-7 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-field-800 text-paddy-300 flex items-center justify-center">
                <Check size={16} strokeWidth={3} />
              </span>
              எங்கள் வாக்குறுதி
            </h3>

            <div className="space-y-5">
              {reasons.map((re, idx) => (
                <motion.div
                  key={re.titleTa}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + idx * 0.08, duration: 0.45 }}
                  className="group flex items-start gap-4"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + idx * 0.08, type: 'spring', stiffness: 300, damping: 18 }}
                    className="w-7 h-7 rounded-full bg-field-800 flex items-center justify-center shrink-0 mt-0.5 text-paddy-300 group-hover:bg-paddy-500 group-hover:text-field-950 transition-colors duration-300"
                  >
                    <Check size={14} strokeWidth={3.5} />
                  </motion.div>
                  <div>
                    <h4 className="font-tamil font-black text-field-950 text-[15px] leading-snug">
                      {re.titleTa}
                    </h4>
                    <p className="font-tamil text-ink/50 text-xs md:text-[13px] mt-0.5 leading-relaxed">
                      {re.descTa}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ── Steps ── */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white border border-field-100 rounded-[2rem] p-7 md:p-9 shadow-[0_2px_20px_rgba(18,38,18,0.05)]"
          >
            <h3 className="font-tamil font-black text-field-950 text-xl mb-8 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-paddy-400/15 text-paddy-600 flex items-center justify-center">
                <CalendarDays size={16} />
              </span>
              சேவை பெறும் முறை
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {steps.map((st, i) => (
                <motion.div
                  key={st.num}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="relative group"
                >
                  {/* ghost number */}
                  <span className="absolute -top-3 -right-1 font-display font-bold text-6xl text-field-100 select-none pointer-events-none transition-colors duration-500 group-hover:text-paddy-100">
                    {st.num}
                  </span>

                  <div className="relative bg-field-50/70 border border-field-100 rounded-2xl p-5 h-full hover:border-field-300 hover:bg-white hover:shadow-md transition-all duration-400">
                    <div className="w-11 h-11 rounded-xl bg-white border border-field-200 text-field-700 flex items-center justify-center mb-3.5 shadow-sm group-hover:border-paddy-400 group-hover:text-paddy-600 transition-colors duration-300">
                      {st.icon}
                    </div>
                    <h4 className="font-tamil font-black text-field-950 text-sm leading-snug mb-1.5">
                      {st.title}
                    </h4>
                    <p className="font-tamil text-ink/50 text-xs leading-relaxed">
                      {st.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <p className="font-tamil text-center text-field-700 font-bold text-sm mt-8 pt-6 border-t border-field-100">
              இன்றே தொடங்குங்கள் — இது மிகவும் எளிது! 🌾
            </p>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
