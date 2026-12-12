import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Play, Camera, Clapperboard } from 'lucide-react';
import SectionWrapper from '../components/SectionWrapper';
import { VIDEOS, BUSINESS } from '../data/constants';

function VideoModal({ video, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-field-950/90 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-5 right-5 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
        aria-label="Close video"
      >
        <X size={20} />
      </button>
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 16 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0, y: 16 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <video
          src={video.src}
          poster={video.poster}
          controls
          autoPlay
          playsInline
          className="w-full rounded-2xl shadow-2xl bg-black max-h-[80vh]"
        />
        <div className="mt-4 text-center">
          <p className="font-tamil text-white font-bold text-lg">{video.titleTa}</p>
          <p className="font-tamil text-field-200/70 text-sm mt-1">{video.descTa}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

const PHOTO_ITEMS = [
  { src: '/images/tractor-karthar-lorry.jpeg',   alt: 'K.A.S Harvesters Kartar 4000 Combine Harvester', caption: 'Kartar 4000 Combine Harvester' },
  { src: '/images/karthar-01.jpeg',             alt: 'Kartar Harvester close view',                     caption: 'Kartar Harvester' },
  { src: '/images/karthar-in-place.jpeg',       alt: 'Kartar Harvester in field',                       caption: 'Kartar Harvester in field' },
  { src: '/images/karthar-with-lorry-02.jpeg',  alt: 'K.A.S Harvesters combine harvester with lorry',   caption: 'Harvester with Lorry' },
  { src: '/images/karthar-with-lorry-03.jpeg',  alt: 'Harvester with transport lorry',                  caption: 'Harvester with transport lorry' },
  { src: '/images/karthar-with-lorry.jpeg',     alt: 'Kartar harvester loaded on lorry',                caption: 'Harvester on Transport' },
];

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const prev = () => setLightboxIndex((i) => (i - 1 + PHOTO_ITEMS.length) % PHOTO_ITEMS.length);
  const next = () => setLightboxIndex((i) => (i + 1) % PHOTO_ITEMS.length);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex]);

  return (
    <SectionWrapper id="gallery" className="py-20 lg:py-24 bg-cream relative overflow-hidden">
      <div className="absolute -left-20 bottom-0 w-72 h-72 rounded-full bg-field-100/50 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-field-600 bg-white border border-field-200 px-4 py-1.5 rounded-full mb-4 shadow-sm">
            <Camera size={12} className="text-paddy-600" />
            Gallery & Videos
          </span>
          <h2 className="font-tamil text-3xl md:text-[2.75rem] font-black text-field-950 leading-tight">
            எங்கள் பணியின் புகைப்படங்கள்
          </h2>
          <p className="font-display italic text-field-800/70 text-lg mt-1">
            Moments from the fields
          </p>
          <div className="flex items-center gap-2 mt-5">
            <span className="h-px w-10 bg-paddy-400" />
            <span className="w-2 h-2 rotate-45 bg-paddy-400" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

          {/* ── Photos ── */}
          <div className="lg:col-span-7">
            <div className="flex flex-col gap-4">

              {/* Featured */}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55 }}
                onClick={() => openLightbox(0)}
                className="relative group w-full rounded-[1.75rem] overflow-hidden bg-field-100 cursor-pointer focus:outline-none focus:ring-2 focus:ring-field-600"
                style={{ height: '300px' }}
                aria-label={PHOTO_ITEMS[0].alt}
              >
                <img
                  src={PHOTO_ITEMS[0].src}
                  alt={PHOTO_ITEMS[0].alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-field-950/60 via-field-950/10 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                  <span className="font-tamil font-bold text-white text-base drop-shadow">{PHOTO_ITEMS[0].caption}</span>
                  <span className="shrink-0 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                    <Camera size={15} />
                  </span>
                </div>
              </motion.button>

              {/* 2 medium */}
              <div className="grid grid-cols-2 gap-4">
                {PHOTO_ITEMS.slice(1, 3).map((img, i) => (
                  <motion.button
                    key={img.src}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    onClick={() => openLightbox(i + 1)}
                    className="relative group rounded-[1.25rem] overflow-hidden bg-field-100 cursor-pointer focus:outline-none focus:ring-2 focus:ring-field-600"
                    style={{ height: '180px' }}
                    aria-label={img.alt}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-field-950/55 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <span className="font-tamil font-bold text-white text-xs leading-tight line-clamp-1 drop-shadow">{img.caption}</span>
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* 3 small */}
              <div className="grid grid-cols-3 gap-4">
                {PHOTO_ITEMS.slice(3, 6).map((img, i) => (
                  <motion.button
                    key={img.src}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.06 }}
                    onClick={() => openLightbox(i + 3)}
                    className="relative group rounded-[1rem] overflow-hidden bg-field-100 cursor-pointer focus:outline-none focus:ring-2 focus:ring-field-600"
                    style={{ height: '130px' }}
                    aria-label={img.alt}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-field-950/60 via-transparent to-transparent" />
                    <div className="absolute bottom-2 left-2 right-2">
                      <span className="font-tamil font-bold text-white text-[10px] leading-tight line-clamp-2 drop-shadow block">{img.caption}</span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <a
                href={BUSINESS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-field-800 hover:bg-field-700 text-white px-6 py-3 rounded-full font-bold text-sm shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
              >
                <Camera size={15} />
                View More Photos
              </a>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden lg:block lg:col-span-1 w-px bg-field-200 h-full justify-self-center" />

          {/* ── Videos ── */}
          <div id="videos" className="lg:col-span-4">
            <h3 className="font-tamil text-2xl md:text-3xl font-black text-field-950 mb-1.5">
              இயந்திரங்கள் செயல்பாட்டில்
            </h3>
            <p className="font-tamil text-ink/50 text-xs md:text-sm mb-7">
              எங்கள் இயந்திரங்கள் வயலில் எப்படி செயல்படுகின்றன என்பதை பாருங்கள்
            </p>

            <div className="space-y-4 mb-8">
              {VIDEOS.map((video) => (
                <motion.div
                  key={video.src}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.25 }}
                  className="flex gap-4 items-center bg-white border border-field-100 rounded-2xl p-3 shadow-[0_2px_14px_rgba(18,38,18,0.05)] hover:shadow-[0_12px_30px_rgba(18,38,18,0.1)] transition-shadow duration-300"
                >
                  <button
                    onClick={() => setActiveVideo(video)}
                    className="relative w-28 h-20 rounded-xl overflow-hidden bg-field-100 shrink-0 cursor-pointer block group focus:outline-none focus:ring-2 focus:ring-field-600"
                    aria-label={`Play: ${video.title}`}
                  >
                    <img
                      src={video.poster}
                      alt={video.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-field-950/15" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-9 h-9 rounded-full bg-field-800/90 backdrop-blur flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <Play size={14} className="text-paddy-300 fill-current ml-0.5" />
                      </div>
                    </div>
                  </button>

                  <div className="min-w-0 flex-1">
                    <h4 className="font-sans font-bold text-field-950 text-[13px] leading-snug truncate">
                      {video.title}
                    </h4>
                    <p className="font-tamil font-bold text-field-700 text-[11px] mt-0.5 truncate">
                      {video.titleTa}
                    </p>
                    <p className="font-tamil text-ink/45 text-[10px] mt-1 leading-tight line-clamp-2">
                      {video.descTa}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <a
              href={BUSINESS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white border border-field-200 text-field-800 hover:bg-field-50 px-6 py-3 rounded-full font-bold text-sm shadow-sm hover:shadow-md transition-all duration-300"
            >
              <Clapperboard size={15} className="text-paddy-600" />
              மேலும் வீடியோக்கள்
            </a>
          </div>
        </div>
      </div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-field-950/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-5 right-5 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              aria-label="Close lightbox"
            >
              <X size={20} />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft size={22} />
            </button>

            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-4xl max-h-[85vh] flex flex-col items-center gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl bg-field-950/40">
                <img
                  src={PHOTO_ITEMS[lightboxIndex]?.src}
                  alt={PHOTO_ITEMS[lightboxIndex]?.alt}
                  className="max-h-[72vh] max-w-full object-contain"
                />
              </div>
              <div className="text-center">
                <p className="font-tamil text-white font-bold">{PHOTO_ITEMS[lightboxIndex]?.caption}</p>
                <p className="text-field-200/60 text-xs mt-1">{lightboxIndex + 1} / {PHOTO_ITEMS.length}</p>
              </div>
            </motion.div>

            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              aria-label="Next image"
            >
              <ChevronRight size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video modal */}
      <AnimatePresence>
        {activeVideo && (
          <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
