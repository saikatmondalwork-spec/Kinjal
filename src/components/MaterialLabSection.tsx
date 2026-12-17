import { useState } from 'react';
import {
  LabExperimentMode,
  MaterialLabScene,
  MoldingStage,
} from './three/MaterialLabScene';

interface ProcessStageInfo {
  step: string;
  title: string;
  summary: string;
  detail: string;
  targetMode: LabExperimentMode;
  targetMoldingStage?: MoldingStage;
}

const PROCESS_STAGES: ProcessStageInfo[] = [
  {
    step: '01',
    title: 'Raw Polymer Granules',
    summary: 'Dried resin pellets metered into the feed hopper.',
    detail:
      'Hygroscopic engineering polymers (e.g., PA, PC, PET) require controlled pre-drying to prevent hydrolytic chain scission during melt processing.',
    targetMode: 'injection',
    targetMoldingStage: 0,
  },
  {
    step: '02',
    title: 'Thermal & Shear Plastication',
    summary: 'Heated barrel + rotating screw homogenize the polymer melt.',
    detail:
      'Frictional shear heat and conductive heater bands transition pellets above Tg/Tm into a uniform viscoelastic melt ahead of the non-return valve.',
    targetMode: 'injection',
    targetMoldingStage: 1,
  },
  {
    step: '03',
    title: 'Mold Filling & Packing',
    summary: 'High-pressure injection into precision steel cavity geometry.',
    detail:
      'Controlled ram velocity fills thin wall sections before gate freeze-off, followed by packing pressure to compensate for volumetric shrinkage.',
    targetMode: 'injection',
    targetMoldingStage: 2,
  },
  {
    step: '04',
    title: 'Cooling & Part Ejection',
    summary: 'Thermal solidification & semicrystalline structure lock-in.',
    detail:
      'Cooling channels extract heat evenly to minimize residual stress and warpage before moving platen opens and ejector pins release the part.',
    targetMode: 'injection',
    targetMoldingStage: 3,
  },
  {
    step: '05',
    title: 'Circular Recovery & Re-Extrusion',
    summary: 'Post-industrial sprues & sorted recyclate re-pelletized.',
    detail:
      'Clean mono-material thermoplastics can be granulated, filtered through melt-screen extruders, and compounded back into feedstock granules.',
    targetMode: 'extrusion',
  },
];

export function MaterialLabSection() {
  const [mode, setMode] = useState<LabExperimentMode>('injection');
  const [temperature, setTemperature] = useState(145);
  const [isCrosslinked, setIsCrosslinked] = useState(false);
  const [moldingStage, setMoldingStage] = useState<MoldingStage>(1);
  const [autoCycle, setAutoCycle] = useState(true);
  const [screwRpm, setScrewRpm] = useState(65);
  const [hoveredStageIdx, setHoveredStageIdx] = useState<number>(1);

  const activeStageInfo = PROCESS_STAGES[hoveredStageIdx] ?? PROCESS_STAGES[0];

  return (
    <section
      id="lab"
      className="py-20 lg:py-28 border-b border-white/10 bg-[#101418]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono-tech text-xs text-[#25D9D0] tracking-wider uppercase">
              07 · Interactive Material Simulation
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F2F4F5] mt-2 text-balance">
              Inside the Material World
            </h2>
          </div>
          <p className="text-sm text-[#A1ABB4] max-w-lg">
            Orbit and inspect three lightweight Three.js material systems: thermal polymer chain mobility, a reciprocating-screw injection molding cycle, and continuous extrusion recovery.
          </p>
        </div>

        {/* 3D Interactive Viewport */}
        <MaterialLabScene
          mode={mode}
          temperature={temperature}
          isCrosslinked={isCrosslinked}
          moldingStage={moldingStage}
          autoCycle={autoCycle}
          screwRpm={screwRpm}
          onModeChange={setMode}
          onTemperatureChange={setTemperature}
          onCrosslinkToggle={setIsCrosslinked}
          onMoldingStageChange={setMoldingStage}
          onAutoCycleToggle={setAutoCycle}
          onScrewRpmChange={setScrewRpm}
        />

        {/* Interactive Material Transformation Stage Strip */}
        <div className="mt-10 rounded-xl border border-white/10 bg-[#1A2026] p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-white/10">
            <div>
              <p className="font-mono-tech text-xs text-[#FF8C42]">
                Interactive Process Map · Hover or Click Stage to Inspect
              </p>
              <h3 className="font-display text-xl font-semibold text-[#F2F4F5] mt-1">
                From Polymer Granule to Manufactured Part &amp; Circular Recovery
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setMode('chain')}
              className="px-3.5 py-1.5 rounded-lg border border-white/15 bg-[#101418] text-xs font-medium text-[#25D9D0] hover:border-[#25D9D0]/50 transition-colors"
            >
              Inspect Molecular Mobility ({temperature}°C)
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {PROCESS_STAGES.map((stage, idx) => {
              const isSelected = hoveredStageIdx === idx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onMouseEnter={() => setHoveredStageIdx(idx)}
                  onFocus={() => setHoveredStageIdx(idx)}
                  onClick={() => {
                    setHoveredStageIdx(idx);
                    setMode(stage.targetMode);
                    if (stage.targetMoldingStage !== undefined) {
                      setAutoCycle(false);
                      setMoldingStage(stage.targetMoldingStage);
                    }
                  }}
                  className={`text-left rounded-lg border p-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D9D0] ${
                    isSelected
                      ? 'bg-[#101418] border-[#25D9D0]/60'
                      : 'bg-[#141920] border-white/10 hover:border-white/25'
                  }`}
                >
                  <p className="font-mono-tech text-xs text-[#25D9D0]">
                    Stage {stage.step}
                  </p>
                  <p className="font-display text-sm font-semibold text-[#F2F4F5] mt-1">
                    {stage.title}
                  </p>
                  <p className="text-xs text-[#A1ABB4] mt-1.5 leading-relaxed">
                    {stage.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Stage Explanation Readout */}
          <div className="mt-5 pt-5 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="font-mono-tech text-xs text-[#A1ABB4]">
                Stage {activeStageInfo.step} Engineering Principle
              </p>
              <p className="text-sm sm:text-base text-[#F2F4F5] mt-1 leading-relaxed max-w-4xl">
                {activeStageInfo.detail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
