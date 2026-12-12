import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import SectionWrapper from '../components/SectionWrapper';
import { FAQS } from '../data/constants';

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ delay: index * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`border rounded-3xl overflow-hidden transition-all duration-300 ${
        open
          ? 'bg-white border-field-300 shadow-[0_12px_34px_rgba(18,38,18,0.09)]'
          : 'bg-white/70 border-field-100 hover:border-field-200 hover:bg-white'
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-5 text-left"
        aria-expanded={open}
      >
        <span className="font-tamil font-bold text-field-950 text-[13px] md:text-sm leading-snug">
          {faq.q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${
            open ? 'bg-field-800 text-paddy-300' : 'bg-field-100 text-field-700'
          }`}
        >
          <Plus size={15} strokeWidth={2.5} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-1">
              <div className="h-px w-full bg-field-100 mb-4" />
              <p className="font-tamil text-ink/60 text-xs md:text-[13px] leading-relaxed">
                {faq.a}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <SectionWrapper id="faq" className="py-20 lg:py-24 bg-field-50/60 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-field-600 bg-white border border-field-200 px-4 py-1.5 rounded-full mb-4 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-paddy-500" />
            FAQ
          </span>
          <h2 className="font-tamil text-3xl md:text-[2.75rem] font-black text-field-950 leading-tight mb-3">
            அடிக்கடி கேட்கப்படும் கேள்விகள்
          </h2>
          <p className="font-display italic text-field-800/70 text-lg">
            Everything farmers ask us
          </p>
          <div className="flex items-center justify-center gap-2 mt-5">
            <span className="h-px w-10 bg-paddy-400" />
            <span className="w-2 h-2 rotate-45 bg-paddy-400" />
            <span className="h-px w-10 bg-paddy-400" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FAQS.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
