import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Plus, Trash2 } from 'lucide-react';
import { EngineeringInterest } from '../types/portfolio';
import { DisciplineDiagram } from './svg/TechnicalDiagrams';

interface InterestsSectionProps {
  interests: EngineeringInterest[];
  isEditMode: boolean;
  onToggleSelected: (id: string) => void;
  onUpdateInterest: (id: string, patch: Partial<EngineeringInterest>) => void;
  onAddInterest: (item: EngineeringInterest) => void;
  onRemoveInterest: (id: string) => void;
}

export function InterestsSection({
  interests,
  isEditMode,
  onToggleSelected,
  onUpdateInterest,
  onAddInterest,
  onRemoveInterest,
}: InterestsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(interests[0]?.id ?? '');
  const [newTitle, setNewTitle] = useState('');
  const [newSummary, setNewSummary] = useState('');

  const visibleInterests = isEditMode
    ? interests
    : interests.filter((item) => item.selected);

  const selectedItem =
    visibleInterests.find((i) => i.id === activeId) ?? visibleInterests[0];

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const nextNum = String(interests.length + 1).padStart(2, '0');
    const created: EngineeringInterest = {
      id: `int-${Date.now()}`,
      indexLabel: nextNum,
      title: newTitle.trim(),
      summary:
        newSummary.trim() ||
        'Custom plastic engineering discipline area added in Portfolio Editor.',
      focusTopics: ['Core Principles', 'Process Relationships'],
      diagram: 'polymer-chain',
      selected: true,
    };
    onAddInterest(created);
    setActiveId(created.id);
    setNewTitle('');
    setNewSummary('');
  };

  return (
    <section
      id="disciplines"
      className="py-20 lg:py-28 border-b border-white/10 bg-[#13181E]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono-tech text-xs text-[#25D9D0] tracking-wider uppercase">
              02 · Engineering Disciplines
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F2F4F5] mt-2 text-balance">
              Areas of Exploration &amp; Technical Interest
            </h2>
          </div>
          <p className="text-sm text-[#A1ABB4] max-w-md">
            Disciplines currently explored across academic coursework and laboratory reading. In Portfolio Editor mode, disciplines can be toggled, edited, or removed.
          </p>
        </div>

        {/* Interactive Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleInterests.map((item, idx) => {
            const isFocused = selectedItem?.id === item.id;
            return (
              <motion.div
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.05, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => setActiveId(item.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(item.id);
                  }
                }}
                className={`group text-left rounded-xl border p-6 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D9D0] ${
                  isFocused
                    ? 'bg-[#1A2026] border-[#25D9D0]/60'
                    : 'bg-[#161B22] border-white/10 hover:border-white/25 hover:-translate-y-0.5'
                } ${!item.selected && isEditMode ? 'opacity-55' : ''}`}
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono-tech text-xs text-[#25D9D0]">
                    {item.indexLabel}. Discipline
                  </span>
                  {isEditMode && (
                    <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => onToggleSelected(item.id)}
                        title={item.selected ? 'Included in portfolio' : 'Hidden from visitor view'}
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium border ${
                          item.selected
                            ? 'bg-[#25D9D0]/15 border-[#25D9D0]/40 text-[#25D9D0]'
                            : 'bg-[#101418] border-white/10 text-[#A1ABB4]'
                        }`}
                      >
                        <Check className="w-3 h-3" />
                        {item.selected ? 'Active' : 'Hidden'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveInterest(item.id)}
                        aria-label={`Remove ${item.title}`}
                        className="p-1.5 rounded border border-white/10 text-[#A1ABB4] hover:text-[#FF8C42] hover:border-[#FF8C42]/40"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Custom Technical SVG Diagram */}
                <div className="rounded-lg bg-[#101418] border border-white/5 p-3 mb-5 transition-colors group-hover:border-[#25D9D0]/25">
                  <DisciplineDiagram kind={item.diagram} />
                </div>

                {isEditMode ? (
                  <div className="space-y-2" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) =>
                        onUpdateInterest(item.id, { title: e.target.value })
                      }
                      className="w-full rounded bg-[#101418] border border-white/15 px-2.5 py-1.5 font-display text-base font-semibold text-[#F2F4F5] focus:outline-none focus:border-[#25D9D0]"
                    />
                    <textarea
                      rows={3}
                      value={item.summary}
                      onChange={(e) =>
                        onUpdateInterest(item.id, { summary: e.target.value })
                      }
                      className="w-full rounded bg-[#101418] border border-white/15 px-2.5 py-1.5 text-xs text-[#A1ABB4] focus:outline-none focus:border-[#25D9D0]"
                    />
                  </div>
                ) : (
                  <>
                    <h3 className="font-display text-xl font-semibold text-[#F2F4F5]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1ABB4]">
                      {item.summary}
                    </p>
                  </>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Selected Discipline Focus Detail Bar */}
        {selectedItem && (
          <div className="mt-8 rounded-xl border border-white/10 bg-[#1A2026] p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <p className="font-mono-tech text-xs text-[#FF8C42]">
                Selected Focus · {selectedItem.indexLabel}. {selectedItem.title}
              </p>
              <p className="text-sm text-[#A1ABB4] mt-1">
                Key study themes within this area of interest:
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#F2F4F5]">
              {selectedItem.focusTopics.map((topic, idx) => (
                <span key={topic} className="inline-flex items-center gap-2">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[#A1ABB4]">
                      /
                    </span>
                  )}
                  <span>{topic}</span>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Add Discipline Form in Edit Mode */}
        {isEditMode && (
          <form
            onSubmit={handleAdd}
            className="mt-6 rounded-xl border border-dashed border-[#25D9D0]/40 bg-[#161B22] p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
          >
            <div className="md:col-span-4">
              <label className="block font-mono-tech text-xs text-[#A1ABB4] mb-1">
                New Discipline Title
              </label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. Polymer Rheology"
                className="w-full rounded-lg bg-[#101418] border border-white/15 px-3 py-2 text-sm text-[#F2F4F5] focus:outline-none focus:border-[#25D9D0]"
              />
            </div>
            <div className="md:col-span-6">
              <label className="block font-mono-tech text-xs text-[#A1ABB4] mb-1">
                Focus Description
              </label>
              <input
                type="text"
                value={newSummary}
                onChange={(e) => setNewSummary(e.target.value)}
                placeholder="Short summary of what you are exploring..."
                className="w-full rounded-lg bg-[#101418] border border-white/15 px-3 py-2 text-sm text-[#F2F4F5] focus:outline-none focus:border-[#25D9D0]"
              />
            </div>
            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#25D9D0] text-[#101418] text-sm font-semibold hover:bg-[#3CE5DC] transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
