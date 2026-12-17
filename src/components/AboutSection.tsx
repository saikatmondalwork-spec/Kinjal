import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ImagePlus, RotateCcw } from 'lucide-react';
import { ProfileData } from '../types/portfolio';
import { DEFAULT_PORTFOLIO } from '../data/defaultPortfolio';

interface AboutSectionProps {
  profile: ProfileData;
  isEditMode: boolean;
  onUpdateProfile: (patch: Partial<ProfileData>) => void;
}

export function AboutSection({
  profile,
  isEditMode,
  onUpdateProfile,
}: AboutSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImgError(false);
        onUpdateProfile({ portraitUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section
      id="about"
      className="py-20 lg:py-28 border-b border-white/10 bg-[#101418]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-12">
          <div>
            <p className="font-mono-tech text-xs text-[#25D9D0] tracking-wider uppercase">
              01 · Profile &amp; Perspective
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F2F4F5] mt-2 text-balance">
              {profile.aboutHeading}
            </h2>
          </div>
          <p className="font-mono-tech text-xs text-[#A1ABB4]">
            Specimen Reference · Kinjal Charit
          </p>
        </div>

        {/* Asymmetrical Split Layout */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-stretch"
        >
          {/* Left Portrait Frame */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[380px] rounded-xl border border-white/10 bg-[#1A2026] overflow-hidden group">
              {!imgError && profile.portraitUrl ? (
                <img
                  src={profile.portraitUrl}
                  alt="Kinjal Charit portrait placeholder in polymer laboratory"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              ) : (
                <div className="w-full h-full min-h-[380px] flex flex-col items-center justify-center p-8 text-center bg-[#161C22]">
                  <div className="w-16 h-16 rounded-full border border-[#25D9D0]/40 flex items-center justify-center font-display text-xl font-semibold text-[#25D9D0]">
                    KC
                  </div>
                  <p className="mt-4 text-sm font-medium text-[#F2F4F5]">
                    Portrait Placeholder
                  </p>
                  <p className="mt-1 text-xs text-[#A1ABB4]">
                    Upload your photo in Portfolio Editor mode
                  </p>
                </div>
              )}

              {/* Subtle bottom gradient scrim for legible caption */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101418]/90 via-[#101418]/50 to-transparent p-5">
                <p className="font-mono-tech text-xs text-[#A1ABB4]">
                  Portrait Placeholder · Editable in Studio
                </p>
                <p className="text-sm font-medium text-[#F2F4F5] mt-0.5">
                  Kinjal Charit — Plastic Engineering Student
                </p>
              </div>
            </div>

            {isEditMode && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1A2026] border border-white/15 text-xs font-medium text-[#F2F4F5] hover:border-[#25D9D0]/50"
                >
                  <ImagePlus className="w-3.5 h-3.5 text-[#25D9D0]" />
                  Upload Portrait Photo
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setImgError(false);
                    onUpdateProfile({
                      portraitUrl: DEFAULT_PORTFOLIO.profile.portraitUrl,
                    });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1A2026] border border-white/10 text-xs text-[#A1ABB4] hover:text-[#F2F4F5]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Restore Placeholder
                </button>
              </div>
            )}
          </div>

          {/* Right Structured Narrative Columns */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            {/* Biography */}
            <div className="pb-6 border-b border-white/10">
              <p className="font-mono-tech text-xs text-[#A1ABB4] mb-2">
                Professional Biography
              </p>
              {isEditMode ? (
                <textarea
                  rows={3}
                  value={profile.bio}
                  onChange={(e) => onUpdateProfile({ bio: e.target.value })}
                  className="w-full rounded-lg bg-[#1A2026] border border-white/15 px-3.5 py-2.5 text-sm text-[#F2F4F5] focus:outline-none focus:border-[#25D9D0]"
                />
              ) : (
                <p className="text-base sm:text-lg leading-relaxed text-[#F2F4F5]">
                  {profile.bio}
                </p>
              )}
            </div>

            {/* Academic Background & Engineering Interests */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-6 border-b border-white/10">
              <div>
                <p className="font-mono-tech text-xs text-[#25D9D0] mb-2">
                  Academic Background
                </p>
                {isEditMode ? (
                  <textarea
                    rows={4}
                    value={profile.academicBackground}
                    onChange={(e) =>
                      onUpdateProfile({ academicBackground: e.target.value })
                    }
                    className="w-full rounded-lg bg-[#1A2026] border border-white/15 px-3 py-2 text-sm text-[#F2F4F5] focus:outline-none focus:border-[#25D9D0]"
                  />
                ) : (
                  <p className="text-sm leading-relaxed text-[#A1ABB4]">
                    {profile.academicBackground}
                  </p>
                )}
              </div>

              <div>
                <p className="font-mono-tech text-xs text-[#FF8C42] mb-2">
                  Engineering Focus
                </p>
                {isEditMode ? (
                  <textarea
                    rows={4}
                    value={profile.interestsSummary}
                    onChange={(e) =>
                      onUpdateProfile({ interestsSummary: e.target.value })
                    }
                    className="w-full rounded-lg bg-[#1A2026] border border-white/15 px-3 py-2 text-sm text-[#F2F4F5] focus:outline-none focus:border-[#25D9D0]"
                  />
                ) : (
                  <p className="text-sm leading-relaxed text-[#A1ABB4]">
                    {profile.interestsSummary}
                  </p>
                )}
              </div>
            </div>

            {/* Personal Approach to Learning and Innovation */}
            <div className="rounded-xl border border-white/10 bg-[#1A2026] p-6">
              <p className="font-mono-tech text-xs text-[#A1ABB4] mb-2">
                Approach to Learning &amp; Innovation
              </p>
              {isEditMode ? (
                <textarea
                  rows={3}
                  value={profile.learningPhilosophy}
                  onChange={(e) =>
                    onUpdateProfile({ learningPhilosophy: e.target.value })
                  }
                  className="w-full rounded-lg bg-[#101418] border border-white/15 px-3 py-2 text-sm text-[#F2F4F5] focus:outline-none focus:border-[#25D9D0]"
                />
              ) : (
                <p className="text-sm sm:text-base leading-relaxed text-[#F2F4F5]/90">
                  {profile.learningPhilosophy}
                </p>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
