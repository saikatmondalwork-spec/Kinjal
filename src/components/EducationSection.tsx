import { useState } from 'react';
import { ExternalLink, Plus, Trash2 } from 'lucide-react';
import { EducationEntry } from '../types/portfolio';

interface EducationSectionProps {
  education: EducationEntry[];
  isEditMode: boolean;
  onUpdateEducation: (id: string, patch: Partial<EducationEntry>) => void;
  onAddEducation: (entry: EducationEntry) => void;
  onRemoveEducation: (id: string) => void;
}

export function EducationSection({
  education,
  isEditMode,
  onUpdateEducation,
  onAddEducation,
  onRemoveEducation,
}: EducationSectionProps) {
  const [newCourseText, setNewCourseText] = useState<Record<string, string>>({});

  const handleAddEntry = () => {
    onAddEducation({
      id: `edu-${Date.now()}`,
      institution: '[Institution Name — Editable]',
      degree: '[Degree / Program — Editable]',
      department: 'Department of Plastic Engineering',
      duration: '[Year – Year]',
      location: '[Location]',
      coursework: ['Polymer Science Fundamentals'],
      academicInterests: '[Add academic focus or coursework notes]',
      isPlaceholder: true,
    });
  };

  return (
    <section
      id="education"
      className="relative flex flex-col justify-between rounded-xl border border-white/10 bg-[#121216]/95 p-6 sm:p-8 overflow-hidden"
    >
      {/* CIPET Campus Background Image & Dark Contrast Scrim */}
      <img
        src="/assets/aistudio/image_37017ed4.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0A0C]/80 via-[#101015]/75 to-[#0A0A0C]/92"
      />

      {/* Subtle halftone corner texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-44 h-44 bg-halftone-dots opacity-15 [mask-image:radial-gradient(circle_at_top_left,black_10%,transparent_75%)]"
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Education
          </h2>

          {isEditMode && (
            <button
              type="button"
              onClick={handleAddEntry}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FF6B00] text-[#0A0A0C] text-xs font-semibold hover:bg-[#FF852E] whitespace-nowrap shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Entry
            </button>
          )}
        </div>

        {/* Diamond-node Education Timeline */}
        <div className="space-y-6">
          {education.map((entry) => (
            <div key={entry.id} className="relative">
              {isEditMode ? (
                <div className="space-y-2.5 rounded-lg border border-white/10 bg-[#0A0A0C]/70 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={entry.duration}
                      onChange={(e) =>
                        onUpdateEducation(entry.id, { duration: e.target.value })
                      }
                      placeholder="Duration (e.g. 2023 – Present)"
                      className="w-full rounded bg-[#131317] border border-white/15 px-2.5 py-1 font-mono-tech text-xs text-white"
                    />
                    <button
                      type="button"
                      onClick={() => onRemoveEducation(entry.id)}
                      className="inline-flex items-center gap-1 text-xs text-[#A1A1AA] hover:text-[#FF6B00] shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={entry.institution}
                    onChange={(e) =>
                      onUpdateEducation(entry.id, {
                        institution: e.target.value,
                        isPlaceholder: false,
                      })
                    }
                    placeholder="Institution Name"
                    className="w-full rounded bg-[#131317] border border-white/15 px-2.5 py-1 text-sm font-semibold text-white"
                  />
                  <input
                    type="text"
                    value={entry.degree}
                    onChange={(e) =>
                      onUpdateEducation(entry.id, {
                        degree: e.target.value,
                        isPlaceholder: false,
                      })
                    }
                    placeholder="Degree / Program"
                    className="w-full rounded bg-[#131317] border border-white/15 px-2.5 py-1 text-xs text-[#A1A1AA]"
                  />
                  <div className="pt-1">
                    <p className="font-mono-tech text-[11px] text-[#A1A1AA] mb-1.5">
                      Coursework
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {entry.coursework.map((course, cIdx) => (
                        <span
                          key={`${course}-${cIdx}`}
                          className="inline-flex items-center gap-1 text-xs text-[#E4E4E7] bg-white/5 px-2 py-0.5 rounded"
                        >
                          {course}
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateEducation(entry.id, {
                                coursework: entry.coursework.filter(
                                  (_, i) => i !== cIdx
                                ),
                              })
                            }
                            className="text-[#A1A1AA] hover:text-[#FF6B00]"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <input
                        type="text"
                        value={newCourseText[entry.id] || ''}
                        onChange={(e) =>
                          setNewCourseText((prev) => ({
                            ...prev,
                            [entry.id]: e.target.value,
                          }))
                        }
                        placeholder="Add subject..."
                        className="flex-1 rounded bg-[#131317] border border-white/15 px-2.5 py-1 text-xs text-white"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const val = (newCourseText[entry.id] || '').trim();
                          if (!val) return;
                          onUpdateEducation(entry.id, {
                            coursework: [...entry.coursework, val],
                          });
                          setNewCourseText((prev) => ({
                            ...prev,
                            [entry.id]: '',
                          }));
                        }}
                        className="px-2.5 py-1 rounded bg-[#FF6B00] text-[#0A0A0C] text-xs font-semibold"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-[96px_20px_1fr] sm:grid-cols-[112px_24px_1fr] items-start gap-2">
                  <span className="font-mono-tech text-xs text-white/90 leading-snug tabular-nums pt-0.5">
                    {entry.duration}
                  </span>

                  <div className="flex flex-col items-center pt-1.5">
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rotate-45 border border-white bg-[#121216]"
                    />
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-sm sm:text-base font-bold uppercase tracking-wide text-white leading-snug">
                        {entry.institution}
                      </h3>
                      {entry.institution.toLowerCase().includes('cipet') && (
                        <a
                          href="https://www.cipet.gov.in/centres/cipet-bhubaneswar/introduction.php"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Visit official CIPET Bhubaneswar website"
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-[#FF7A00] hover:text-[#FF9436] transition-colors"
                        >
                          <span>cipet.gov.in</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-[#E4E4E7] mt-0.5">
                      {entry.degree}
                    </p>
                    <p className="text-xs text-[#D4D4D8] mt-0.5">
                      {entry.department} · {entry.location}
                    </p>
                    <p className="text-xs text-[#D4D4D8]/90 mt-1.5 leading-relaxed">
                      {entry.coursework.slice(0, 5).join(' · ')}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
