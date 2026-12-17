import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Award,
  Expand,
  ExternalLink,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { ExperienceCategory, ExperienceEntry } from '../types/portfolio';

interface ExperienceSectionProps {
  experiences: ExperienceEntry[];
  isEditMode: boolean;
  onUpdateExperience: (id: string, patch: Partial<ExperienceEntry>) => void;
  onAddExperience: (entry: ExperienceEntry) => void;
  onRemoveExperience: (id: string) => void;
  onEnableEditMode: () => void;
}

const CERT_CATEGORIES: ExperienceCategory[] = [
  'Certifications',
  'Workshops & Training',
  'Research & Achievements',
  'Internships',
  'Industrial Visits',
];

export function ExperienceSection({
  experiences,
  isEditMode,
  onUpdateExperience,
  onAddExperience,
  onRemoveExperience,
  onEnableEditMode,
}: ExperienceSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeCat, setActiveCat] = useState<'All' | ExperienceCategory>('All');
  const [previewEntry, setPreviewEntry] = useState<ExperienceEntry | null>(null);

  const [draftTitle, setDraftTitle] = useState('');
  const [draftOrg, setDraftOrg] = useState('');
  const [draftPeriod, setDraftPeriod] = useState('');
  const [draftCategory, setDraftCategory] =
    useState<ExperienceCategory>('Certifications');
  const [draftSummary, setDraftSummary] = useState('');
  const [draftCredentialUrl, setDraftCredentialUrl] = useState('');
  const [draftImageUrl, setDraftImageUrl] = useState('');

  useEffect(() => {
    if (!previewEntry) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewEntry(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [previewEntry]);

  const filtered =
    activeCat === 'All'
      ? experiences
      : experiences.filter((e) => e.category === activeCat);

  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    targetId?: string
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        if (targetId) {
          onUpdateExperience(targetId, { imageUrl: reader.result });
        } else {
          setDraftImageUrl(reader.result);
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftTitle.trim()) return;
    onAddExperience({
      id: `cert-${Date.now()}`,
      category: draftCategory,
      title: draftTitle.trim(),
      organization: draftOrg.trim() || '[Issuing Organization]',
      period: draftPeriod.trim() || '[Issue Date]',
      summary:
        draftSummary.trim() ||
        'Verified certificate or technical workshop credential.',
      credentialUrl: draftCredentialUrl.trim() || undefined,
      imageUrl: draftImageUrl.trim() || undefined,
      isPlaceholder: false,
    });
    setDraftTitle('');
    setDraftOrg('');
    setDraftPeriod('');
    setDraftSummary('');
    setDraftCredentialUrl('');
    setDraftImageUrl('');
  };

  return (
    <section
      id="certificates"
      className="chamfer-card relative flex flex-col justify-between bg-gradient-to-br from-[#FF7A00] via-[#E55300] to-[#9E2100] p-6 sm:p-8 lg:p-10 text-white shadow-2xl overflow-hidden"
    >
      {/* Subtle halftone overlay on lower-right matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-72 h-72 bg-halftone-dots opacity-15 [mask-image:radial-gradient(circle_at_bottom_right,black_10%,transparent_75%)]"
      />

      <div className="relative z-10">
        {/* Header & Interactive Filter Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Certificates
          </h2>

          {(experiences.length > 1 || isEditMode) && (
            <div className="flex items-center gap-1 p-1 rounded-lg bg-black/20 overflow-x-auto max-w-full">
              {(['All', ...CERT_CATEGORIES] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                    activeCat === cat
                      ? 'bg-white text-[#9E2100] font-semibold'
                      : 'text-white/85 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Vertical Timeline / Certificates List */}
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-white/35 bg-black/15 p-7 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                <Award className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-white">
                  {activeCat === 'All'
                    ? 'No Certificates Added Yet'
                    : `No ${activeCat} Recorded Yet`}
                </h3>
                <p className="text-sm text-white/85 mt-1.5 leading-relaxed max-w-xl">
                  Add verified certificates, badges, workshops, or technical credentials whenever ready.
                </p>
                {!isEditMode && (
                  <button
                    type="button"
                    onClick={onEnableEditMode}
                    className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white text-[#9E2100] text-xs font-semibold hover:bg-white/90 transition-colors whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Certificate
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="relative space-y-6">
            {filtered.map((item, idx) => (
              <div
                key={item.id}
                className="relative grid grid-cols-[88px_22px_1fr] sm:grid-cols-[100px_26px_1fr] items-start gap-2.5"
              >
                {/* Left: Period / Status */}
                <span className="font-mono-tech text-xs text-white/90 leading-snug tabular-nums pt-0.5">
                  {item.period}
                </span>

                {/* Center: Vertical white hairline + Diamond Marker */}
                <div className="relative flex flex-col items-center self-stretch">
                  <span
                    aria-hidden="true"
                    className="relative z-10 mt-1.5 w-2.5 h-2.5 rotate-45 border border-white bg-[#E55300]"
                  />
                  {idx < filtered.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="w-px flex-1 bg-white/45 mt-1 -mb-6"
                    />
                  )}
                </div>

                {/* Right: Certificate Title, Issuer, Summary & Badge Preview */}
                <div className="min-w-0 pb-1">
                  {isEditMode ? (
                    <div className="space-y-2 rounded-lg bg-black/20 p-3 border border-white/20">
                      <div className="flex items-center justify-between gap-2">
                        <input
                          type="text"
                          value={item.period}
                          onChange={(e) =>
                            onUpdateExperience(item.id, { period: e.target.value })
                          }
                          placeholder="Date / Badge Status"
                          className="w-36 rounded bg-black/35 border border-white/25 px-2 py-1 font-mono-tech text-xs text-white"
                        />
                        <button
                          type="button"
                          onClick={() => onRemoveExperience(item.id)}
                          className="inline-flex items-center gap-1 text-xs text-white/80 hover:text-white"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Remove
                        </button>
                      </div>
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) =>
                          onUpdateExperience(item.id, { title: e.target.value })
                        }
                        placeholder="Certificate Title"
                        className="w-full rounded bg-black/35 border border-white/25 px-2.5 py-1 text-sm font-semibold text-white"
                      />
                      <input
                        type="text"
                        value={item.organization}
                        onChange={(e) =>
                          onUpdateExperience(item.id, {
                            organization: e.target.value,
                          })
                        }
                        placeholder="Issuing Organization"
                        className="w-full rounded bg-black/35 border border-white/25 px-2.5 py-1 text-xs text-white/90"
                      />
                      <input
                        type="url"
                        value={item.credentialUrl || ''}
                        onChange={(e) =>
                          onUpdateExperience(item.id, {
                            credentialUrl: e.target.value,
                          })
                        }
                        placeholder="Credential or LinkedIn Post URL"
                        className="w-full rounded bg-black/35 border border-white/25 px-2.5 py-1 text-xs text-white/90"
                      />
                      <textarea
                        rows={2}
                        value={item.summary}
                        onChange={(e) =>
                          onUpdateExperience(item.id, { summary: e.target.value })
                        }
                        placeholder="Certificate description"
                        className="w-full rounded bg-black/35 border border-white/25 px-2.5 py-1 text-xs text-white/90"
                      />
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={item.imageUrl || ''}
                          onChange={(e) =>
                            onUpdateExperience(item.id, { imageUrl: e.target.value })
                          }
                          placeholder="Badge image path or URL"
                          className="flex-1 rounded bg-black/35 border border-white/25 px-2.5 py-1 text-xs text-white/90"
                        />
                        <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white text-[#9E2100] text-xs font-semibold cursor-pointer whitespace-nowrap">
                          <Upload className="w-3 h-3" />
                          Upload
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleImageUpload(e, item.id)}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-base sm:text-lg font-bold text-white leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-medium text-white/95 mt-0.5">
                          {item.organization}
                        </p>
                        <p className="text-xs sm:text-sm text-white/85 mt-1.5 leading-relaxed">
                          {item.summary}
                        </p>

                        <div className="mt-3 flex flex-wrap items-center gap-4">
                          {item.credentialUrl && (
                            <a
                              href={item.credentialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white text-[#9E2100] text-xs font-semibold hover:bg-white/90 transition-colors whitespace-nowrap"
                            >
                              <span>View Credential</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}

                          {item.imageUrl && (
                            <button
                              type="button"
                              onClick={() => setPreviewEntry(item)}
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-white/95 hover:text-white underline underline-offset-4 whitespace-nowrap"
                            >
                              <Expand className="w-3.5 h-3.5" />
                              Inspect Certificate
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Framed Certificate Badge Thumbnail */}
                      {item.imageUrl && (
                        <button
                          type="button"
                          onClick={() => setPreviewEntry(item)}
                          aria-label={`Inspect ${item.title} certificate badge`}
                          className="group relative w-28 sm:w-32 aspect-square rounded-xl bg-white p-1.5 shadow-xl overflow-hidden shrink-0 border border-white/40 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-105"
                          />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Certificate Form in Edit Mode */}
      {isEditMode && (
        <form
          onSubmit={handleAdd}
          className="relative z-10 mt-6 rounded-xl border border-white/25 bg-black/25 p-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
        >
          <div className="sm:col-span-4">
            <label className="block font-mono-tech text-[11px] text-white/85 mb-1">
              Category
            </label>
            <select
              value={draftCategory}
              onChange={(e) =>
                setDraftCategory(e.target.value as ExperienceCategory)
              }
              className="w-full rounded-lg bg-[#0A0A0C]/85 border border-white/25 px-2.5 py-1.5 text-xs text-white"
            >
              {CERT_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-5">
            <label className="block font-mono-tech text-[11px] text-white/85 mb-1">
              Certificate / Credential Title
            </label>
            <input
              type="text"
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              placeholder="e.g. Polymer Processing Workshop"
              className="w-full rounded-lg bg-[#0A0A0C]/85 border border-white/25 px-2.5 py-1.5 text-xs text-white"
            />
          </div>
          <div className="sm:col-span-3">
            <label className="block font-mono-tech text-[11px] text-white/85 mb-1">
              Date / Status
            </label>
            <input
              type="text"
              value={draftPeriod}
              onChange={(e) => setDraftPeriod(e.target.value)}
              placeholder="e.g. 2026"
              className="w-full rounded-lg bg-[#0A0A0C]/85 border border-white/25 px-2.5 py-1.5 text-xs text-white"
            />
          </div>
          <div className="sm:col-span-4">
            <label className="block font-mono-tech text-[11px] text-white/85 mb-1">
              Issuing Organization
            </label>
            <input
              type="text"
              value={draftOrg}
              onChange={(e) => setDraftOrg(e.target.value)}
              placeholder="Institute or Platform"
              className="w-full rounded-lg bg-[#0A0A0C]/85 border border-white/25 px-2.5 py-1.5 text-xs text-white"
            />
          </div>
          <div className="sm:col-span-4">
            <label className="block font-mono-tech text-[11px] text-white/85 mb-1">
              Credential URL
            </label>
            <input
              type="url"
              value={draftCredentialUrl}
              onChange={(e) => setDraftCredentialUrl(e.target.value)}
              placeholder="https://..."
              className="w-full rounded-lg bg-[#0A0A0C]/85 border border-white/25 px-2.5 py-1.5 text-xs text-white"
            />
          </div>
          <div className="sm:col-span-4">
            <label className="block font-mono-tech text-[11px] text-white/85 mb-1">
              Badge Image
            </label>
            <div className="flex items-center gap-1.5">
              <input
                type="text"
                value={draftImageUrl}
                onChange={(e) => setDraftImageUrl(e.target.value)}
                placeholder="Image URL or upload"
                className="flex-1 rounded-lg bg-[#0A0A0C]/85 border border-white/25 px-2.5 py-1.5 text-xs text-white"
              />
              <label className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white text-[#9E2100] text-xs font-semibold cursor-pointer whitespace-nowrap">
                <Upload className="w-3 h-3" />
                Upload
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e)}
                  className="hidden"
                />
              </label>
            </div>
          </div>
          <div className="sm:col-span-10">
            <label className="block font-mono-tech text-[11px] text-white/85 mb-1">
              Summary
            </label>
            <input
              type="text"
              value={draftSummary}
              onChange={(e) => setDraftSummary(e.target.value)}
              placeholder="Describe assessment, training focus, or key takeaway..."
              className="w-full rounded-lg bg-[#0A0A0C]/85 border border-white/25 px-2.5 py-1.5 text-xs text-white"
            />
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg bg-white text-[#9E2100] text-xs font-semibold hover:bg-white/90"
            >
              <Plus className="w-3.5 h-3.5" />
              Add
            </button>
          </div>
        </form>
      )}

      {/* Animated Certificate Lightbox Modal */}
      <AnimatePresence>
        {previewEntry && previewEntry.imageUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setPreviewEntry(null)}
            className="fixed inset-0 z-50 bg-[#0A0A0C]/92 flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-2xl border border-white/15 bg-[#131317] overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setPreviewEntry(null)}
                aria-label="Close certificate preview"
                className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#0A0A0C]/85 border border-white/20 text-white hover:border-[#FF6B00] hover:text-[#FF6B00] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="bg-white p-6 flex items-center justify-center max-h-[65vh]">
                <img
                  src={previewEntry.imageUrl}
                  alt={previewEntry.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[56vh] w-auto object-contain"
                />
              </div>

              <div className="p-5 sm:p-6 border-t border-white/10 text-left">
                <p className="font-mono-tech text-xs text-[#FF7A00]">
                  {previewEntry.organization}
                </p>
                <h3 className="font-display text-xl font-bold text-white mt-1">
                  {previewEntry.title}
                </h3>
                <p className="text-sm text-[#D4D4D8] mt-1">
                  {previewEntry.summary}
                </p>
                {previewEntry.credentialUrl && (
                  <a
                    href={previewEntry.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FF6B00] text-[#0A0A0C] text-xs font-semibold hover:bg-[#FF852E] transition-colors"
                  >
                    <span>Open LinkedIn Credential</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
