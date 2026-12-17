import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Expand,
  MapPin,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { BeyondStudyEntry } from '../types/portfolio';

interface BeyondStudySectionProps {
  entries: BeyondStudyEntry[];
  isEditMode: boolean;
  onUpdateEntry: (id: string, patch: Partial<BeyondStudyEntry>) => void;
  onAddEntry: (entry: BeyondStudyEntry) => void;
  onRemoveEntry: (id: string) => void;
  onEnableEditMode: () => void;
}

export function BeyondStudySection({
  entries,
  isEditMode,
  onUpdateEntry,
  onAddEntry,
  onRemoveEntry,
  onEnableEditMode,
}: BeyondStudySectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const [draftTitle, setDraftTitle] = useState('');
  const [draftLocation, setDraftLocation] = useState('');
  const [draftCategory, setDraftCategory] = useState('Travel & Exploration');
  const [draftCaption, setDraftCaption] = useState('');
  const [draftImageUrl, setDraftImageUrl] = useState('');

  useEffect(() => {
    if (lightboxIdx === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight' && entries.length > 1) {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % entries.length
        );
      } else if (e.key === 'ArrowLeft' && entries.length > 1) {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + entries.length) % entries.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIdx, entries.length]);

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    targetId?: string
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        if (targetId) {
          setImgErrors((prev) => ({ ...prev, [targetId]: false }));
          onUpdateEntry(targetId, { imageUrl: reader.result });
        } else {
          setDraftImageUrl(reader.result);
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftTitle.trim() || !draftImageUrl.trim()) return;
    onAddEntry({
      id: `bs-${Date.now()}`,
      title: draftTitle.trim(),
      location: draftLocation.trim() || 'India',
      category: draftCategory.trim() || 'Personal Moment',
      caption:
        draftCaption.trim() ||
        'Captured outside the engineering studio and laboratory.',
      imageUrl: draftImageUrl.trim(),
    });
    setDraftTitle('');
    setDraftLocation('');
    setDraftCaption('');
    setDraftImageUrl('');
  };

  const activeLightboxEntry =
    lightboxIdx !== null && entries[lightboxIdx] ? entries[lightboxIdx] : null;

  return (
    <section
      id="beyond-study"
      className="relative py-16 lg:py-24 bg-[#0A0A0C] border-t border-white/10 overflow-hidden"
    >
      {/* Subtle ambient orange glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,107,0,0.12)_0%,transparent_70%)] blur-2xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <p className="font-mono-tech text-xs text-[#FF6B00] tracking-wider uppercase font-medium">
              Life Outside the Lab
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mt-2 text-balance">
              Beyond Study
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <p className="text-sm text-[#A1A1AA] max-w-md">
              Places visited, mountain horizons, and personal moments beyond Polymer Engineering coursework.
            </p>
            {!isEditMode && (
              <button
                type="button"
                onClick={onEnableEditMode}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/15 bg-[#131317] text-xs font-medium text-white hover:border-[#FF6B00]/60 hover:text-[#FF6B00] transition-colors whitespace-nowrap shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Photo
              </button>
            )}
          </div>
        </motion.div>

        {/* Animated Gallery Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {entries.map((entry, idx) => {
            const isHeroFeature = entries.length === 1 && idx === 0;
            const isBentoWithTallPuri =
              (entries.length === 3 || entries.length === 5) && !isEditMode;
            const isTallPortrait = isBentoWithTallPuri && idx === 2;

            let colSpan = 'lg:col-span-6';
            if (isHeroFeature) {
              colSpan = 'lg:col-span-8';
            } else if (isBentoWithTallPuri) {
              if (idx === 0) {
                colSpan = 'lg:col-span-7 lg:col-start-1 lg:row-start-1';
              } else if (idx === 1) {
                colSpan = 'lg:col-span-7 lg:col-start-1 lg:row-start-2';
              } else if (idx === 2) {
                colSpan =
                  'lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2';
              } else if (idx === 3) {
                colSpan = 'lg:col-span-6 lg:col-start-1 lg:row-start-3';
              } else if (idx === 4) {
                colSpan = 'lg:col-span-6 lg:col-start-7 lg:row-start-3';
              }
            } else if (entries.length >= 4) {
              colSpan = 'lg:col-span-4';
            }

            const baseScale = 1;

            return (
              <motion.article
                key={entry.id}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: 28, scale: 0.97 }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className={`${colSpan} group relative rounded-2xl border border-white/10 bg-[#131317] overflow-hidden flex flex-col justify-between shadow-2xl`}
              >
                {/* Animated Photo Container */}
                <div
                  className={`relative w-full overflow-hidden bg-[#0E0E12] ${
                    isTallPortrait
                      ? 'aspect-[3/4] lg:aspect-auto lg:h-full lg:min-h-[540px]'
                      : 'aspect-[16/10]'
                  }`}
                >
                  {!imgErrors[entry.id] ? (
                    <motion.img
                      src={entry.imageUrl}
                      alt={`${entry.title} — ${entry.location}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [entry.id]: true }))
                      }
                      initial={
                        prefersReducedMotion
                          ? false
                          : { scale: baseScale + 0.08, opacity: 0.7 }
                      }
                      whileInView={{ scale: baseScale, opacity: 1 }}
                      viewport={{ once: true, amount: 0.18 }}
                      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                      className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] ${
                        entry.id === 'bs-puri-1'
                          ? 'object-[center_18%]'
                          : 'object-[center_22%]'
                      }`}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#19191F] to-[#0A0A0C]">
                      <Compass className="w-8 h-8 text-[#FF6B00] mb-2" />
                      <p className="font-display text-lg font-semibold text-white">
                        {entry.title}
                      </p>
                    </div>
                  )}

                  {/* Contrast Scrim & Expand Trigger */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0C]/90 via-[#0A0A0C]/20 to-transparent"
                  />

                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    aria-label={`View ${entry.title} fullscreen`}
                    className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0A0A0C]/80 border border-white/15 text-xs font-medium text-white hover:border-[#FF6B00] hover:text-[#FF6B00] transition-colors"
                  >
                    <Expand className="w-3.5 h-3.5" />
                    View
                  </button>

                  {/* Caption Overlay at Bottom of Frame */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#E4E4E7]/90">
                      <span className="inline-flex items-center gap-1 text-[#FF7A00] font-medium">
                        <MapPin className="w-3.5 h-3.5" />
                        {entry.location}
                      </span>
                      <span aria-hidden="true" className="text-white/40">
                        ·
                      </span>
                      <span className="text-[#D4D4D8]">{entry.category}</span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-1.5">
                      {entry.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#D4D4D8] mt-1 max-w-2xl leading-relaxed">
                      {entry.caption}
                    </p>
                  </div>
                </div>

                {/* Inline Editor Controls */}
                {isEditMode && (
                  <div className="p-4 border-t border-white/10 bg-[#0E0E12] space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[11px] text-[#FF6B00]">
                        Edit Memory
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemoveEntry(entry.id)}
                        className="inline-flex items-center gap-1 text-xs text-[#A1A1AA] hover:text-[#FF6B00]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Remove
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={entry.title}
                        onChange={(e) =>
                          onUpdateEntry(entry.id, { title: e.target.value })
                        }
                        placeholder="Title"
                        className="rounded bg-[#131317] border border-white/15 px-2.5 py-1.5 text-xs text-white"
                      />
                      <input
                        type="text"
                        value={entry.location}
                        onChange={(e) =>
                          onUpdateEntry(entry.id, { location: e.target.value })
                        }
                        placeholder="Location"
                        className="rounded bg-[#131317] border border-white/15 px-2.5 py-1.5 text-xs text-white"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={entry.caption}
                      onChange={(e) =>
                        onUpdateEntry(entry.id, { caption: e.target.value })
                      }
                      placeholder="Story or details about this photo..."
                      className="w-full rounded bg-[#131317] border border-white/15 px-2.5 py-1.5 text-xs text-[#E4E4E7]"
                    />
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={entry.imageUrl}
                        onChange={(e) => {
                          setImgErrors((prev) => ({
                            ...prev,
                            [entry.id]: false,
                          }));
                          onUpdateEntry(entry.id, { imageUrl: e.target.value });
                        }}
                        placeholder="Image URL"
                        className="flex-1 rounded bg-[#131317] border border-white/15 px-2.5 py-1 text-xs text-[#A1A1AA]"
                      />
                      <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#19191F] border border-white/15 text-xs text-white hover:border-[#FF6B00] cursor-pointer whitespace-nowrap">
                        <Upload className="w-3.5 h-3.5 text-[#FF6B00]" />
                        Replace
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileUpload(e, entry.id)}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                )}
              </motion.article>
            );
          })}

          {/* Companion Editorial Slot when 1st photo is featured */}
          {entries.length === 1 && !isEditMode && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 rounded-2xl border border-dashed border-white/15 bg-[#131317]/75 p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-[#FF6B00]/15 border border-[#FF6B00]/30 flex items-center justify-center text-[#FF6B00]">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-white mt-5">
                  More Chapters Ahead
                </h3>
                <p className="text-sm text-[#A1A1AA] mt-2 leading-relaxed">
                  From Howrah to Bhubaneswar and mountain journeys like Sikkim—this gallery grows as more travel frames and personal stories are added.
                </p>
              </div>

              <button
                type="button"
                onClick={onEnableEditMode}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#FF6B00] text-[#0A0A0C] text-xs font-semibold hover:bg-[#FF852E] transition-colors whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                Upload More Photos
              </button>
            </motion.div>
          )}
        </div>

        {/* Add New Photo Form in Edit Mode */}
        {isEditMode && (
          <form
            onSubmit={handleAdd}
            className="mt-8 rounded-xl border border-dashed border-[#FF6B00]/40 bg-[#131317] p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
          >
            <div className="md:col-span-3">
              <label className="block font-mono-tech text-xs text-[#A1A1AA] mb-1">
                Photo Title
              </label>
              <input
                type="text"
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                placeholder="e.g. Gangtok Ridge Morning"
                className="w-full rounded-lg bg-[#0A0A0C] border border-white/15 px-3 py-2 text-sm text-white"
              />
            </div>
            <div className="md:col-span-3">
              <label className="block font-mono-tech text-xs text-[#A1A1AA] mb-1">
                Location
              </label>
              <input
                type="text"
                value={draftLocation}
                onChange={(e) => setDraftLocation(e.target.value)}
                placeholder="e.g. Sikkim, India"
                className="w-full rounded-lg bg-[#0A0A0C] border border-white/15 px-3 py-2 text-sm text-white"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block font-mono-tech text-xs text-[#A1A1AA] mb-1">
                Category
              </label>
              <input
                type="text"
                value={draftCategory}
                onChange={(e) => setDraftCategory(e.target.value)}
                placeholder="Travel"
                className="w-full rounded-lg bg-[#0A0A0C] border border-white/15 px-3 py-2 text-sm text-white"
              />
            </div>
            <div className="md:col-span-4">
              <label className="block font-mono-tech text-xs text-[#A1A1AA] mb-1">
                Photo File or Image URL
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={draftImageUrl}
                  onChange={(e) => setDraftImageUrl(e.target.value)}
                  placeholder="Paste image URL or upload →"
                  className="flex-1 rounded-lg bg-[#0A0A0C] border border-white/15 px-3 py-2 text-sm text-white"
                />
                <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#19191F] border border-white/15 text-xs font-medium text-white hover:border-[#FF6B00] cursor-pointer whitespace-nowrap shrink-0">
                  <Upload className="w-3.5 h-3.5 text-[#FF6B00]" />
                  Upload
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e)}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
            <div className="md:col-span-10">
              <label className="block font-mono-tech text-xs text-[#A1A1AA] mb-1">
                Details / Story
              </label>
              <input
                type="text"
                value={draftCaption}
                onChange={(e) => setDraftCaption(e.target.value)}
                placeholder="Share what happened in this moment..."
                className="w-full rounded-lg bg-[#0A0A0C] border border-white/15 px-3 py-2 text-sm text-white"
              />
            </div>
            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#FF6B00] text-[#0A0A0C] text-sm font-semibold hover:bg-[#FF852E]"
              >
                <Plus className="w-4 h-4" />
                Add Photo
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Animated Fullscreen Lightbox */}
      <AnimatePresence>
        {activeLightboxEntry && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 bg-[#0A0A0C]/92 flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full rounded-2xl border border-white/15 bg-[#131317] overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close photo viewer"
                className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#0A0A0C]/85 border border-white/20 text-white hover:border-[#FF6B00] hover:text-[#FF6B00] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {entries.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((prev) =>
                        prev === null
                          ? 0
                          : (prev - 1 + entries.length) % entries.length
                      )
                    }
                    aria-label="Previous photo"
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#0A0A0C]/85 border border-white/20 text-white hover:border-[#FF6B00]"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((prev) =>
                        prev === null ? 0 : (prev + 1) % entries.length
                      )
                    }
                    aria-label="Next photo"
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#0A0A0C]/85 border border-white/20 text-white hover:border-[#FF6B00]"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              <div className="max-h-[72vh] overflow-hidden bg-[#0A0A0C]">
                <img
                  src={activeLightboxEntry.imageUrl}
                  alt={activeLightboxEntry.title}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[72vh] object-contain mx-auto scale-[1.03]"
                />
              </div>

              <div className="p-5 sm:p-6 border-t border-white/10">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#FF7A00]">
                  <span>{activeLightboxEntry.location}</span>
                  <span aria-hidden="true" className="text-white/35">
                    ·
                  </span>
                  <span className="text-[#A1A1AA]">
                    {activeLightboxEntry.category}
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
                  {activeLightboxEntry.title}
                </h3>
                <p className="text-sm text-[#D4D4D8] mt-1">
                  {activeLightboxEntry.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
