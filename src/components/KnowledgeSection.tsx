import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import {
  ProficiencyLevel,
  SkillCategoryKey,
  SkillItem,
} from '../types/portfolio';

interface KnowledgeSectionProps {
  skills: SkillItem[];
  isEditMode: boolean;
  onUpdateSkill: (id: string, patch: Partial<SkillItem>) => void;
  onAddSkill: (skill: SkillItem) => void;
  onRemoveSkill: (id: string) => void;
}

const CATEGORIES: SkillCategoryKey[] = [
  'Materials',
  'Processing',
  'Testing',
  'Tools',
  'Sustainability',
];

const LEVELS: ProficiencyLevel[] = [
  'Exploring',
  'Coursework',
  'Lab Practice',
  'Focused Study',
];

const LEVEL_SEGMENTS: Record<ProficiencyLevel, number> = {
  Exploring: 1,
  Coursework: 2,
  'Lab Practice': 3,
  'Focused Study': 4,
};

export function KnowledgeSection({
  skills,
  isEditMode,
  onUpdateSkill,
  onAddSkill,
  onRemoveSkill,
}: KnowledgeSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | SkillCategoryKey>('All');
  const [newName, setNewName] = useState('');
  const [newCat, setNewCat] = useState<SkillCategoryKey>('Materials');
  const [newLevel, setNewLevel] = useState<ProficiencyLevel>('Exploring');
  const [newNote, setNewNote] = useState('');

  const visibleCategories =
    activeCategory === 'All' ? CATEGORIES : [activeCategory];

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    onAddSkill({
      id: `sk-${Date.now()}`,
      name: newName.trim(),
      category: newCat,
      level: newLevel,
      note: newNote.trim() || 'Added in Portfolio Editor',
      confirmed: true,
    });
    setNewName('');
    setNewNote('');
  };

  return (
    <section
      id="knowledge"
      className="py-20 lg:py-28 border-b border-white/10 bg-[#13181E]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono-tech text-xs text-[#25D9D0] tracking-wider uppercase">
              04 · Structured Capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F2F4F5] mt-2 text-balance">
              Technical Knowledge
            </h2>
          </div>

          <p className="text-sm text-[#A1ABB4] max-w-md">
            Organized across polymeric materials, processing methods, testing protocols, tools, and sustainability. Proficiency is indicated qualitatively rather than through invented percentages.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-1.5 p-1.5 bg-[#1A2026] border border-white/10 rounded-xl overflow-x-auto mb-10">
          {(['All', ...CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                activeCategory === cat
                  ? 'bg-[#25D9D0] text-[#101418] font-semibold'
                  : 'text-[#A1ABB4] hover:text-[#F2F4F5] hover:bg-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Structured Skill Categories */}
        <div className="space-y-8">
          {visibleCategories.map((category) => {
            const items = skills.filter(
              (s) => s.category === category && (isEditMode || s.confirmed)
            );
            if (items.length === 0 && !isEditMode) return null;

            return (
              <div
                key={category}
                className="rounded-xl border border-white/10 bg-[#1A2026] p-6"
              >
                <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-white/10">
                  <h3 className="font-display text-lg font-semibold text-[#F2F4F5]">
                    {category}
                  </h3>
                  <span className="font-mono-tech text-xs text-[#A1ABB4] tabular-nums">
                    {items.length} {items.length === 1 ? 'topic' : 'topics'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {items.map((skill) => {
                    const segs = LEVEL_SEGMENTS[skill.level];
                    return (
                      <div
                        key={skill.id}
                        className={`rounded-lg border border-white/10 bg-[#13181E] p-4 flex flex-col justify-between gap-3 ${
                          !skill.confirmed && isEditMode ? 'opacity-50' : ''
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            {isEditMode ? (
                              <input
                                type="text"
                                value={skill.name}
                                onChange={(e) =>
                                  onUpdateSkill(skill.id, { name: e.target.value })
                                }
                                className="rounded bg-[#101418] border border-white/15 px-2 py-1 text-sm font-semibold text-[#F2F4F5]"
                              />
                            ) : (
                              <h4 className="text-sm font-semibold text-[#F2F4F5]">
                                {skill.name}
                              </h4>
                            )}
                            {isEditMode ? (
                              <input
                                type="text"
                                value={skill.note}
                                onChange={(e) =>
                                  onUpdateSkill(skill.id, { note: e.target.value })
                                }
                                className="mt-1.5 w-full rounded bg-[#101418] border border-white/15 px-2 py-1 text-xs text-[#A1ABB4]"
                              />
                            ) : (
                              <p className="text-xs text-[#A1ABB4] mt-1 leading-relaxed">
                                {skill.note}
                              </p>
                            )}
                          </div>

                          {/* Qualitative Segmented Calibration Indicator */}
                          <div className="shrink-0 text-right">
                            {isEditMode ? (
                              <select
                                value={skill.level}
                                onChange={(e) =>
                                  onUpdateSkill(skill.id, {
                                    level: e.target.value as ProficiencyLevel,
                                  })
                                }
                                className="rounded bg-[#101418] border border-white/15 px-2 py-1 font-mono-tech text-[11px] text-[#25D9D0]"
                              >
                                {LEVELS.map((lv) => (
                                  <option key={lv} value={lv}>
                                    {lv}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              <span className="font-mono-tech text-[11px] text-[#25D9D0]">
                                {skill.level}
                              </span>
                            )}
                            <div
                              aria-hidden="true"
                              className="mt-1.5 flex items-center justify-end gap-1"
                            >
                              {[1, 2, 3, 4].map((step) => (
                                <span
                                  key={step}
                                  className={`h-1.5 w-4 rounded-sm ${
                                    step <= segs
                                      ? 'bg-[#25D9D0]'
                                      : 'bg-white/10'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                        </div>

                        {isEditMode && (
                          <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
                            <label className="inline-flex items-center gap-1.5 text-[#A1ABB4]">
                              <input
                                type="checkbox"
                                checked={skill.confirmed}
                                onChange={(e) =>
                                  onUpdateSkill(skill.id, {
                                    confirmed: e.target.checked,
                                  })
                                }
                                className="accent-[#25D9D0]"
                              />
                              Display in portfolio
                            </label>
                            <button
                              type="button"
                              onClick={() => onRemoveSkill(skill.id)}
                              className="inline-flex items-center gap-1 text-[#A1ABB4] hover:text-[#FF8C42]"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Remove
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Add Skill Form in Edit Mode */}
        {isEditMode && (
          <form
            onSubmit={handleAdd}
            className="mt-8 rounded-xl border border-dashed border-[#25D9D0]/40 bg-[#1A2026] p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
          >
            <div className="md:col-span-3">
              <label className="block font-mono-tech text-xs text-[#A1ABB4] mb-1">
                Skill / Topic Name
              </label>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Melt Flow Index"
                className="w-full rounded-lg bg-[#101418] border border-white/15 px-3 py-2 text-sm text-[#F2F4F5]"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block font-mono-tech text-xs text-[#A1ABB4] mb-1">
                Category
              </label>
              <select
                value={newCat}
                onChange={(e) => setNewCat(e.target.value as SkillCategoryKey)}
                className="w-full rounded-lg bg-[#101418] border border-white/15 px-3 py-2 text-sm text-[#F2F4F5]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block font-mono-tech text-xs text-[#A1ABB4] mb-1">
                Stage
              </label>
              <select
                value={newLevel}
                onChange={(e) => setNewLevel(e.target.value as ProficiencyLevel)}
                className="w-full rounded-lg bg-[#101418] border border-white/15 px-3 py-2 text-sm text-[#F2F4F5]"
              >
                {LEVELS.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-3">
              <label className="block font-mono-tech text-xs text-[#A1ABB4] mb-1">
                Context Note
              </label>
              <input
                type="text"
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Brief technical context"
                className="w-full rounded-lg bg-[#101418] border border-white/15 px-3 py-2 text-sm text-[#F2F4F5]"
              />
            </div>
            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#25D9D0] text-[#101418] text-sm font-semibold hover:bg-[#3CE5DC]"
              >
                <Plus className="w-4 h-4" />
                Add Topic
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
