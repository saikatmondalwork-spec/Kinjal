import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Plus, Trash2, X } from 'lucide-react';
import { ProjectCategory, ProjectItem } from '../types/portfolio';
import { AcademicBlueprintGraphic } from './svg/TechnicalDiagrams';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  isEditMode: boolean;
  onUpdateProject: (id: string, patch: Partial<ProjectItem>) => void;
  onAddProject: (project: ProjectItem) => void;
  onRemoveProject: (id: string) => void;
}

const CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Polymer Material Research',
  'Plastic Product Design',
  'Injection Molding Study',
  'Recycling and Sustainability',
  'Material Testing and Characterization',
  'Academic Engineering Projects',
];

export function ProjectsSection({
  projects,
  isEditMode,
  onUpdateProject,
  onAddProject,
  onRemoveProject,
}: ProjectsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filtered =
    filter === 'All'
      ? projects
      : projects.filter((p) => p.category === filter);

  const selectedModalProject = activeProject
    ? projects.find((p) => p.id === activeProject.id) ?? null
    : null;

  const handleAddBlankProject = () => {
    const nextCode = String.fromCharCode(65 + (projects.length % 26));
    const created: ProjectItem = {
      id: `proj-${Date.now()}`,
      code: nextCode,
      title: 'New Engineering Project',
      category: 'Academic Engineering Projects',
      statusLabel: 'Editable Template · Pending Entry',
      isPlaceholder: true,
      coverImage: '',
      useSchematicVisual: true,
      objective: '[Placeholder] Define engineering objective and scope.',
      materialsUsed: '[Placeholder] Specify polymers, additives, or tools.',
      processMethod: '[Placeholder] Describe processing or testing procedure.',
      technicalChallenges: '[Placeholder] Note technical constraints.',
      resultsAndLearnings: '[Placeholder] Summarize verified observations.',
    };
    onAddProject(created);
    setActiveProject(created);
  };

  return (
    <section
      id="projects"
      className="py-20 lg:py-28 border-b border-white/10 bg-[#101418]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono-tech text-xs text-[#25D9D0] tracking-wider uppercase">
              03 · Case Studies &amp; Templates
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F2F4F5] mt-2 text-balance">
              Selected Works &amp; Experiments
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm text-[#A1ABB4] max-w-md">
              Structured engineering project slots. Unverified projects remain clearly labelled as editable templates until populated with authentic work.
            </p>
            {isEditMode && (
              <button
                type="button"
                onClick={handleAddBlankProject}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#25D9D0] text-[#101418] text-xs font-semibold hover:bg-[#3CE5DC] whitespace-nowrap shrink-0"
              >
                <Plus className="w-4 h-4" />
                Add Project Slot
              </button>
            )}
          </div>
        </div>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by engineering category"
          className="flex items-center gap-1.5 p-1.5 bg-[#1A2026] border border-white/10 rounded-xl overflow-x-auto mb-10"
        >
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D9D0] ${
                  active
                    ? 'bg-[#25D9D0] text-[#101418] font-semibold'
                    : 'text-[#A1ABB4] hover:text-[#F2F4F5] hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Large Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((project, idx) => {
            const showFallback =
              project.useSchematicVisual ||
              !project.coverImage ||
              failedImages[project.id];

            return (
              <motion.article
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.06, 0.24),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group rounded-xl border border-white/10 bg-[#1A2026] overflow-hidden flex flex-col transition-colors hover:border-[#25D9D0]/45"
              >
                {/* Cover Media Container */}
                <div
                  onClick={() => setActiveProject(project)}
                  className="relative aspect-[4/3] w-full bg-[#12171D] overflow-hidden cursor-pointer border-b border-white/10"
                >
                  {showFallback ? (
                    <AcademicBlueprintGraphic />
                  ) : (
                    <img
                      src={project.coverImage}
                      alt={`${project.title} engineering visual`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101418]/75 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Card Body (Zero-Pill Metadata) */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-center justify-between gap-4 text-xs font-mono-tech text-[#A1ABB4]">
                      <span>
                        Project {project.code} · {project.category}
                      </span>
                      <span
                        className={
                          project.isPlaceholder ? 'text-[#FF8C42]' : 'text-[#25D9D0]'
                        }
                      >
                        {project.statusLabel}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-semibold text-[#F2F4F5] mt-2">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#A1ABB4]">
                      {project.objective}
                    </p>

                    <div className="mt-5 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <p className="font-mono-tech text-[#A1ABB4]">Materials</p>
                        <p className="text-[#F2F4F5]/90 mt-1 line-clamp-2">
                          {project.materialsUsed}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono-tech text-[#A1ABB4]">Process / Method</p>
                        <p className="text-[#F2F4F5]/90 mt-1 line-clamp-2">
                          {project.processMethod}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#25D9D0] hover:text-[#57EBE3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D9D0] rounded"
                    >
                      {isEditMode ? 'Edit Case Study' : 'Inspect Project Details'}
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    {isEditMode && (
                      <button
                        type="button"
                        onClick={() => onRemoveProject(project.id)}
                        aria-label={`Remove ${project.title}`}
                        className="inline-flex items-center gap-1 text-xs text-[#A1ABB4] hover:text-[#FF8C42]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Detailed Project Case Study / Editor Modal */}
      {selectedModalProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 bg-[#0A0D10]/85 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => setActiveProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#161B22] p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <p className="font-mono-tech text-xs text-[#25D9D0]">
                  Project {selectedModalProject.code} · {selectedModalProject.category} ·{' '}
                  {selectedModalProject.statusLabel}
                </p>
                {isEditMode ? (
                  <input
                    type="text"
                    value={selectedModalProject.title}
                    onChange={(e) =>
                      onUpdateProject(selectedModalProject.id, {
                        title: e.target.value,
                      })
                    }
                    className="mt-2 w-full rounded-lg bg-[#101418] border border-white/15 px-3 py-2 font-display text-2xl font-semibold text-[#F2F4F5] focus:outline-none focus:border-[#25D9D0]"
                  />
                ) : (
                  <h3
                    id="project-modal-title"
                    className="font-display text-2xl sm:text-3xl font-semibold text-[#F2F4F5] mt-1"
                  >
                    {selectedModalProject.title}
                  </h3>
                )}
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center text-[#A1ABB4] hover:text-[#F2F4F5] hover:bg-white/5 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isEditMode && (
              <div className="mt-4 flex flex-wrap items-center gap-3 pb-4 border-b border-white/10">
                <label className="inline-flex items-center gap-2 text-xs text-[#F2F4F5]">
                  <input
                    type="checkbox"
                    checked={!selectedModalProject.isPlaceholder}
                    onChange={(e) =>
                      onUpdateProject(selectedModalProject.id, {
                        isPlaceholder: !e.target.checked,
                        statusLabel: e.target.checked
                          ? 'Completed / Verified Entry'
                          : 'Editable Template · Pending Entry',
                      })
                    }
                    className="accent-[#25D9D0]"
                  />
                  Mark as Completed Engineering Work
                </label>
                <input
                  type="text"
                  value={selectedModalProject.statusLabel}
                  onChange={(e) =>
                    onUpdateProject(selectedModalProject.id, {
                      statusLabel: e.target.value,
                    })
                  }
                  placeholder="Status label"
                  className="rounded bg-[#101418] border border-white/15 px-2.5 py-1 text-xs text-[#F2F4F5]"
                />
              </div>
            )}

            <div className="mt-6 space-y-6">
              {(
                [
                  { key: 'objective', label: '01. Objective' },
                  { key: 'materialsUsed', label: '02. Materials Used' },
                  {
                    key: 'processMethod',
                    label: '03. Manufacturing or Experimental Process',
                  },
                  { key: 'technicalChallenges', label: '04. Technical Challenges' },
                  { key: 'resultsAndLearnings', label: '05. Results & Learnings' },
                ] as const
              ).map((field) => (
                <div key={field.key} className="pb-5 border-b border-white/10 last:border-b-0">
                  <p className="font-mono-tech text-xs text-[#25D9D0] mb-2">
                    {field.label}
                  </p>
                  {isEditMode ? (
                    <textarea
                      rows={3}
                      value={selectedModalProject[field.key]}
                      onChange={(e) =>
                        onUpdateProject(selectedModalProject.id, {
                          [field.key]: e.target.value,
                        })
                      }
                      className="w-full rounded-lg bg-[#101418] border border-white/15 px-3 py-2 text-sm text-[#F2F4F5] focus:outline-none focus:border-[#25D9D0]"
                    />
                  ) : (
                    <p className="text-sm sm:text-base leading-relaxed text-[#F2F4F5]/90">
                      {selectedModalProject[field.key]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
