import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import {
  ProficiencyLevel,
  SkillCategoryKey,
  SkillItem,
} from '../types/portfolio';

interface SkillsAndToolsSectionProps {
  skills: SkillItem[];
  isEditMode: boolean;
  onAddSkill: (skill: SkillItem) => void;
  onRemoveSkill: (id: string) => void;
}

const SKILL_CATEGORIES: ('All' | SkillCategoryKey)[] = [
  'All',
  'Materials',
  'Processing',
  'Testing',
  'Tools',
  'Sustainability',
];

const ENGINEERING_TOOLS = [
  {
    code: 'CAD',
    name: '3D CAD & Mold Geometry',
    detail:
      'Parametric part design with draft angles, rib-to-wall thickness ratios, and gate placement concepts.',
  },
  {
    code: 'UTM',
    name: 'Universal Testing Machine',
    detail:
      'Tensile, flexural, and stress-strain curve evaluation for thermoplastics and reinforced composites.',
  },
  {
    code: 'MFI',
    name: 'Melt Flow Indexer',
    detail:
      'Assessing polymer melt viscosity and processability across injection and extrusion resin grades.',
  },
  {
    code: 'DSC',
    name: 'Thermal Analysis (DSC / TGA)',
    detail:
      'Studying glass transition (Tg), melting enthalpy (Tm), crystallinity, and thermal degradation windows.',
  },
  {
    code: 'DFM',
    name: 'Design for Manufacturability',
    detail:
      'Preventing sink marks, warpage, weld lines, and short shots through mold-conscious geometry.',
  },
  {
    code: 'ASTM',
    name: 'ASTM / ISO Standards',
    detail:
      'Conditioning and testing polymeric specimens according to D638, D256, D790, and Shore hardness norms.',
  },
];

export function SkillsAndToolsSection({
  skills,
  isEditMode,
  onAddSkill,
  onRemoveSkill,
}: SkillsAndToolsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | SkillCategoryKey>('All');
  const [selectedToolCode, setSelectedToolCode] = useState<string>(
    ENGINEERING_TOOLS[0].code
  );
  const [showAllSkills, setShowAllSkills] = useState(false);

  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<SkillCategoryKey>('Materials');
  const [newLevel, setNewLevel] = useState<ProficiencyLevel>('Coursework');

  const filteredSkills =
    activeCategory === 'All'
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  const visibleSkills =
    showAllSkills || activeCategory !== 'All' || isEditMode
      ? filteredSkills
      : filteredSkills.slice(0, 8);

  const selectedTool =
    ENGINEERING_TOOLS.find((t) => t.code === selectedToolCode) ||
    ENGINEERING_TOOLS[0];

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    onAddSkill({
      id: `sk-${Date.now()}`,
      name: newName.trim(),
      category: newCategory,
      level: newLevel,
      note: '',
      confirmed: true,
    });
    setNewName('');
  };

  return (
    <section
      id="skills"
      className="py-12 lg:py-16 bg-[#0E0E11] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Skills (2-column clean unboxed list matching reference) */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Skills
              </h2>

              <div className="flex items-center gap-1 p-1 bg-[#16161B] rounded-lg overflow-x-auto max-w-full">
                {SKILL_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      activeCategory === cat
                        ? 'bg-[#FF6B00] text-[#0A0A0C] font-semibold'
                        : 'text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#131317] p-6 sm:p-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {visibleSkills.map((skill) => (
                  <div
                    key={skill.id}
                    className="flex items-start justify-between gap-3 group"
                  >
                    <div className="min-w-0">
                      <p className="text-sm sm:text-[15px] font-medium text-[#F8F8FA] leading-snug">
                        {skill.name}
                      </p>
                      <p className="text-xs text-[#71717A] mt-0.5">
                        {skill.category}
                        <span aria-hidden="true" className="mx-1.5">
                          ·
                        </span>
                        {skill.level}
                      </p>
                    </div>

                    {isEditMode && (
                      <button
                        type="button"
                        onClick={() => onRemoveSkill(skill.id)}
                        aria-label={`Remove ${skill.name}`}
                        className="text-[#71717A] hover:text-[#FF6B00] transition-colors shrink-0 pt-0.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {activeCategory === 'All' &&
                !isEditMode &&
                filteredSkills.length > 8 && (
                  <div className="mt-6 pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setShowAllSkills((v) => !v)}
                      className="text-xs font-semibold text-[#FF7A00] hover:text-[#FF9436] transition-colors"
                    >
                      {showAllSkills
                        ? 'Show Fewer Skills'
                        : `View All ${filteredSkills.length} Engineering Skills`}
                    </button>
                  </div>
                )}

              {isEditMode && (
                <form
                  onSubmit={handleAddSkill}
                  className="mt-6 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end"
                >
                  <div className="sm:col-span-5">
                    <input
                      type="text"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="Add skill topic..."
                      className="w-full rounded-lg bg-[#0A0A0C] border border-white/15 px-3 py-1.5 text-xs text-white"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <select
                      value={newCategory}
                      onChange={(e) =>
                        setNewCategory(e.target.value as SkillCategoryKey)
                      }
                      className="w-full rounded-lg bg-[#0A0A0C] border border-white/15 px-2 py-1.5 text-xs text-white"
                    >
                      {SKILL_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <select
                      value={newLevel}
                      onChange={(e) =>
                        setNewLevel(e.target.value as ProficiencyLevel)
                      }
                      className="w-full rounded-lg bg-[#0A0A0C] border border-white/15 px-2 py-1.5 text-xs text-white"
                    >
                      <option value="Exploring">Exploring</option>
                      <option value="Coursework">Coursework</option>
                      <option value="Lab Practice">Lab Practice</option>
                      <option value="Focused Study">Focused Study</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg bg-[#FF6B00] text-[#0A0A0C] text-xs font-semibold hover:bg-[#FF852E]"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Tools & Methods (3x2 Metallic-Stone Tile Grid matching Reference) */}
          <div className="lg:col-span-6">
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Tools &amp; Methods
              </h2>
              <span className="font-mono-tech text-xs text-[#A1A1AA]">
                Select a tile
              </span>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#131317] p-6 sm:p-7">
              <div className="grid grid-cols-3 gap-4 sm:gap-5 max-w-md mx-auto sm:mx-0">
                {ENGINEERING_TOOLS.map((tool) => {
                  const active = tool.code === selectedToolCode;
                  return (
                    <button
                      key={tool.code}
                      type="button"
                      onClick={() => setSelectedToolCode(tool.code)}
                      aria-pressed={active}
                      className={`tool-tile-surface group relative aspect-square rounded-xl flex flex-col items-center justify-center p-3 transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] ${
                        active
                          ? 'ring-2 ring-[#FF6B00] -translate-y-0.5'
                          : 'hover:-translate-y-0.5 opacity-90 hover:opacity-100'
                      }`}
                    >
                      <span className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#141214]">
                        {tool.code}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Selected Tool Engineering Detail */}
              <div className="mt-6 pt-5 border-t border-white/10">
                <p className="font-display text-base font-semibold text-white">
                  {selectedTool.name}
                </p>
                <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1 leading-relaxed">
                  {selectedTool.detail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
