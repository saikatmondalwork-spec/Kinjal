import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Instagram, Linkedin, Mail, MapPin } from 'lucide-react';
import { ContactData, ProfileData } from '../types/portfolio';

const INTRO_LETTERS = 'INTRODUCTION'.split('');

interface ShardSpec {
  clipPath: string;
  baseX: number;
  baseY: number;
  baseRotate: number;
  scale: number;
}

const LETTER_SHARDS: ShardSpec[] = [
  {
    clipPath: 'polygon(0% 0%, 36% 0%, 28% 34%, 0% 30%)',
    baseX: -20,
    baseY: -24,
    baseRotate: -26,
    scale: 0.94,
  },
  {
    clipPath: 'polygon(36% 0%, 68% 0%, 58% 32%, 28% 34%)',
    baseX: -2,
    baseY: -30,
    baseRotate: 14,
    scale: 0.92,
  },
  {
    clipPath: 'polygon(68% 0%, 100% 0%, 100% 35%, 58% 32%)',
    baseX: 22,
    baseY: -22,
    baseRotate: 28,
    scale: 0.95,
  },
  {
    clipPath: 'polygon(0% 30%, 28% 34%, 44% 64%, 0% 68%)',
    baseX: -26,
    baseY: 2,
    baseRotate: -18,
    scale: 0.9,
  },
  {
    clipPath: 'polygon(28% 34%, 58% 32%, 68% 66%, 44% 64%)',
    baseX: 4,
    baseY: -8,
    baseRotate: -12,
    scale: 0.88,
  },
  {
    clipPath: 'polygon(58% 32%, 100% 35%, 100% 64%, 68% 66%)',
    baseX: 26,
    baseY: 6,
    baseRotate: 20,
    scale: 0.92,
  },
  {
    clipPath: 'polygon(0% 68%, 44% 64%, 52% 100%, 0% 100%)',
    baseX: -18,
    baseY: 25,
    baseRotate: 24,
    scale: 0.94,
  },
  {
    clipPath: 'polygon(44% 64%, 68% 66%, 100% 64%, 100% 100%, 52% 100%)',
    baseX: 20,
    baseY: 26,
    baseRotate: -24,
    scale: 0.95,
  },
];

const MICRO_SPARKS = [
  { x: -24, y: -28 },
  { x: 26, y: -24 },
  { x: -22, y: 24 },
  { x: 24, y: 28 },
];

interface HeroSectionProps {
  profile: ProfileData;
  contact: ContactData;
  isEditMode: boolean;
  onUpdateProfile: (patch: Partial<ProfileData>) => void;
  onUpdateContact: (patch: Partial<ContactData>) => void;
  onToggleEditMode: () => void;
}

export function HeroSection({
  profile,
  contact,
  isEditMode,
  onUpdateProfile,
  onUpdateContact,
  onToggleEditMode,
}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);
  const [hoveredLetterIdx, setHoveredLetterIdx] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const portraitSrc =
    profile.portraitUrl?.trim() ||
    '/assets/aistudio/Stylish_Portrait_on_an_Ornate_Sofa__1__a63c6907.png';

  return (
    <section
      id="introduction"
      className="relative overflow-hidden bg-[#0A0A0C] pt-8 sm:pt-12 pb-16 lg:pb-24"
    >
      {/* Subtle halftone corner accents matching reference design */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-72 h-72 bg-halftone-dots opacity-25 [mask-image:radial-gradient(circle_at_top_left,black_10%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-96 h-80 bg-halftone-dots opacity-20 [mask-image:radial-gradient(circle_at_top_right,black_12%,transparent_72%)]"
      />

      {/* Warm burnt-orange atmospheric backlight behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 w-[540px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(255,107,0,0.52)_0%,rgba(220,70,0,0.28)_42%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-32 w-[480px] h-[340px] rounded-full bg-[radial-gradient(circle,rgba(255,120,20,0.18)_0%,transparent_70%)] blur-2xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Portrait Frame with Atmospheric Rim Glow */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] rounded-2xl overflow-hidden border border-white/10 bg-[#141214] shadow-2xl">
              {/* Warm orange backlight rim inside portrait card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#FF6B00]/35 via-transparent to-[#FF9436]/20 z-10 mix-blend-screen"
              />
              {!imgError ? (
                <img
                  src={portraitSrc}
                  alt={`${profile.name} portrait`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-[center_18%] lg:h-full"
                />
              ) : (
                <div className="w-full h-full min-h-[340px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#1B1512] to-[#0A0A0C]">
                  <span className="font-display text-4xl font-bold text-[#FF6B00]">
                    KC
                  </span>
                  <p className="mt-2 text-sm text-[#A1A1AA]">{profile.name}</p>
                </div>
              )}

              {/* Bottom contrast scrim blending seamlessly toward overlapping Education panel */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/65 to-transparent z-10"
              />
            </div>

            {isEditMode && (
              <div className="mt-3">
                <label className="block font-mono-tech text-[11px] text-[#A1A1AA] mb-1">
                  Portrait Image Path or URL
                </label>
                <input
                  type="text"
                  value={profile.portraitUrl}
                  onChange={(e) => {
                    setImgError(false);
                    onUpdateProfile({ portraitUrl: e.target.value });
                  }}
                  className="w-full rounded-lg bg-[#131317] border border-white/15 px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#FF6B00]"
                />
              </div>
            )}
          </div>

          {/* Right Column: INTRODUCTION Header, Editorial Bio & Inline Contact */}
          <div className="lg:col-span-7 flex flex-col justify-center py-2 lg:py-4">
            {/* Quiet Identity & Discipline Line */}
            {isEditMode ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => onUpdateProfile({ name: e.target.value })}
                  placeholder="Full Name"
                  className="rounded-lg bg-[#131317] border border-white/15 px-3 py-1.5 font-display text-base font-bold text-white"
                />
                <input
                  type="text"
                  value={profile.subtitle}
                  onChange={(e) => onUpdateProfile({ subtitle: e.target.value })}
                  placeholder="Discipline Subtitle"
                  className="rounded-lg bg-[#131317] border border-white/15 px-3 py-1.5 text-sm text-[#FF6B00]"
                />
              </div>
            ) : (
              <div className="mb-3">
                <p className="text-xs sm:text-sm font-medium text-[#A1A1AA]">
                  <span className="text-white font-semibold">{profile.name}</span>
                  <span aria-hidden="true" className="mx-2 text-[#FF6B00]">
                    ·
                  </span>
                  <span>{profile.subtitle}</span>
                </p>
              </div>
            )}

            {/* Signature Metallic Chrome-Outlined INTRODUCTION Headline with Multi-Piece Per-Letter Shatter */}
            <h1
              aria-label="INTRODUCTION"
              onMouseLeave={() => setHoveredLetterIdx(null)}
              className="relative inline-flex flex-wrap items-center select-none cursor-default text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold uppercase tracking-[0.06em] leading-[1.02]"
            >
              <span className="sr-only">INTRODUCTION</span>
              {INTRO_LETTERS.map((char, idx) => {
                const isBroken = !prefersReducedMotion && hoveredLetterIdx === idx;
                const dirFlip = idx % 2 === 0 ? 1 : -1;
                return (
                  <span
                    key={`${char}-${idx}`}
                    aria-hidden="true"
                    onMouseEnter={() => {
                      if (!prefersReducedMotion) setHoveredLetterIdx(idx);
                    }}
                    onMouseLeave={() => {
                      setHoveredLetterIdx((prev) => (prev === idx ? null : prev));
                    }}
                    className="inline-block py-2 px-[0.02em]"
                  >
                    <span className="relative inline-block">
                      {/* Original intact letter at rest */}
                      <motion.span
                        animate={{ opacity: isBroken ? 0 : 1 }}
                        transition={
                          isBroken
                            ? { duration: 0.04 }
                            : { duration: 0.14, delay: 0.16 }
                        }
                        className="inline-block text-metallic-outline"
                      >
                        {char}
                      </motion.span>

                      {/* 8 Voronoi polygon shards shattering outward */}
                      {LETTER_SHARDS.map((shard, sIdx) => {
                        const xOffset =
                          shard.baseX + ((idx * 3 + sIdx) % 5 - 2) * 2.5 * dirFlip;
                        const yOffset =
                          shard.baseY + ((idx + sIdx * 2) % 5 - 2) * 2.5;
                        const rot =
                          shard.baseRotate + ((idx + sIdx) % 3 - 1) * 7 * dirFlip;

                        return (
                          <motion.span
                            key={sIdx}
                            initial={false}
                            animate={
                              isBroken
                                ? {
                                    x: xOffset,
                                    y: yOffset,
                                    rotate: rot,
                                    scale: shard.scale,
                                    opacity: 1,
                                  }
                                : {
                                    x: 0,
                                    y: 0,
                                    rotate: 0,
                                    scale: 1,
                                    opacity: 0,
                                  }
                            }
                            transition={
                              isBroken
                                ? {
                                    x: {
                                      type: 'spring',
                                      stiffness: 340,
                                      damping: 19,
                                      delay: sIdx * 0.012,
                                    },
                                    y: {
                                      type: 'spring',
                                      stiffness: 340,
                                      damping: 19,
                                      delay: sIdx * 0.012,
                                    },
                                    rotate: {
                                      type: 'spring',
                                      stiffness: 300,
                                      damping: 18,
                                      delay: sIdx * 0.012,
                                    },
                                    scale: { duration: 0.18 },
                                    opacity: { duration: 0.04 },
                                  }
                                : {
                                    x: {
                                      type: 'spring',
                                      stiffness: 260,
                                      damping: 23,
                                      delay: (LETTER_SHARDS.length - sIdx) * 0.008,
                                    },
                                    y: {
                                      type: 'spring',
                                      stiffness: 260,
                                      damping: 23,
                                      delay: (LETTER_SHARDS.length - sIdx) * 0.008,
                                    },
                                    rotate: {
                                      type: 'spring',
                                      stiffness: 260,
                                      damping: 23,
                                    },
                                    scale: { duration: 0.18 },
                                    opacity: { duration: 0.14, delay: 0.17 },
                                  }
                            }
                            style={{ clipPath: shard.clipPath }}
                            className="pointer-events-none absolute inset-0 inline-block text-metallic-outline drop-shadow-[0_0_10px_rgba(255,107,0,0.42)]"
                          >
                            {char}
                          </motion.span>
                        );
                      })}

                      {/* Tiny burnt-orange fracture flecks on shatter */}
                      {MICRO_SPARKS.map((spark, spIdx) => (
                        <motion.span
                          key={`spark-${spIdx}`}
                          initial={false}
                          animate={
                            isBroken
                              ? {
                                  x: spark.x * (spIdx % 2 === 0 ? 1 : 0.9),
                                  y: spark.y,
                                  scale: [0.4, 1.1, 0],
                                  opacity: [0, 0.95, 0],
                                }
                              : { x: 0, y: 0, scale: 0, opacity: 0 }
                          }
                          transition={
                            isBroken
                              ? {
                                  duration: 0.42,
                                  delay: spIdx * 0.025,
                                  ease: [0.16, 1, 0.3, 1],
                                }
                              : { duration: 0.1 }
                          }
                          className="pointer-events-none absolute left-1/2 top-1/2 w-1 h-1 rounded-full bg-[#FF7A00]"
                        />
                      ))}
                    </span>
                  </span>
                );
              })}
            </h1>

            {/* Editable Bio & Engineering Narrative */}
            {isEditMode ? (
              <div className="mt-4 space-y-3">
                <textarea
                  rows={3}
                  value={profile.bio}
                  onChange={(e) => onUpdateProfile({ bio: e.target.value })}
                  placeholder="Introduction bio"
                  className="w-full rounded-lg bg-[#131317] border border-white/15 px-3.5 py-2.5 text-sm text-[#F8F8FA] leading-relaxed focus:outline-none focus:border-[#FF6B00]"
                />
                <textarea
                  rows={2}
                  value={profile.interestsSummary}
                  onChange={(e) =>
                    onUpdateProfile({ interestsSummary: e.target.value })
                  }
                  placeholder="Technical interests summary"
                  className="w-full rounded-lg bg-[#131317] border border-white/15 px-3.5 py-2 text-sm text-[#A1A1AA] leading-relaxed focus:outline-none focus:border-[#FF6B00]"
                />
              </div>
            ) : (
              <div className="mt-4 space-y-3 max-w-2xl">
                <p className="text-[15px] sm:text-base leading-[1.7] text-[#E4E4E7]">
                  {profile.bio}
                </p>
                <p className="text-sm sm:text-[15px] leading-[1.65] text-[#A1A1AA]">
                  {profile.interestsSummary}
                </p>
              </div>
            )}

            {/* Inline Unboxed Contact Strip matching the Reference Layout */}
            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-x-7 gap-y-3 text-xs sm:text-sm text-[#E4E4E7]">
              {isEditMode ? (
                <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <input
                    type="email"
                    value={contact.email}
                    onChange={(e) => onUpdateContact({ email: e.target.value })}
                    placeholder="Email address"
                    className="rounded-lg bg-[#131317] border border-white/15 px-3 py-1.5 text-xs text-white"
                  />
                  <input
                    type="url"
                    value={contact.linkedinUrl}
                    onChange={(e) =>
                      onUpdateContact({ linkedinUrl: e.target.value })
                    }
                    placeholder="LinkedIn URL"
                    className="rounded-lg bg-[#131317] border border-white/15 px-3 py-1.5 text-xs text-white"
                  />
                  <input
                    type="url"
                    value={contact.githubUrl}
                    onChange={(e) =>
                      onUpdateContact({ githubUrl: e.target.value })
                    }
                    placeholder="GitHub / Portfolio URL"
                    className="rounded-lg bg-[#131317] border border-white/15 px-3 py-1.5 text-xs text-white"
                  />
                </div>
              ) : (
                <>
                  <div className="inline-flex items-center gap-2 min-w-0">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded bg-white text-[#0A0A0C] shrink-0">
                      <Linkedin className="w-3.5 h-3.5" />
                    </span>
                    {contact.linkedinUrl.trim() ? (
                      <a
                        href={contact.linkedinUrl.trim()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#FF6B00] transition-colors truncate max-w-[230px]"
                      >
                        LinkedIn · kinjal-charit
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={onToggleEditMode}
                        className="text-[#A1A1AA] hover:text-white transition-colors"
                      >
                        Add LinkedIn URL
                      </button>
                    )}
                  </div>

                  <div className="inline-flex items-center gap-2 min-w-0">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded bg-white text-[#0A0A0C] shrink-0">
                      <Instagram className="w-3.5 h-3.5" />
                    </span>
                    {contact.instagramUrl.trim() ? (
                      <a
                        href={contact.instagramUrl.trim()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#FF6B00] transition-colors truncate max-w-[210px]"
                      >
                        @kinjal_charit
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={onToggleEditMode}
                        className="text-[#A1A1AA] hover:text-white transition-colors"
                      >
                        Add Instagram URL
                      </button>
                    )}
                  </div>

                  {contact.email.trim() ? (
                    <div className="inline-flex items-center gap-2 min-w-0">
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded bg-white text-[#0A0A0C] shrink-0">
                        <Mail className="w-3.5 h-3.5" />
                      </span>
                      <a
                        href={`mailto:${contact.email.trim()}`}
                        className="hover:text-[#FF6B00] transition-colors truncate"
                      >
                        {contact.email.trim()}
                      </a>
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-2 min-w-0">
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded bg-white text-[#0A0A0C] shrink-0">
                        <MapPin className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-[#E4E4E7]">{profile.locationLabel}</span>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
