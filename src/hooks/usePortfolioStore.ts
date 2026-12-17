import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_PORTFOLIO } from '../data/defaultPortfolio';
import {
  BeyondStudyEntry,
  ContactData,
  EducationEntry,
  EngineeringInterest,
  ExperienceEntry,
  PortfolioData,
  ProfileData,
  ProjectItem,
  SkillItem,
} from '../types/portfolio';

const STORAGE_KEY = 'kinjal_charit_portfolio_v2';

function loadPortfolio(): PortfolioData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO;
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    const mergedProfile = { ...DEFAULT_PORTFOLIO.profile, ...(parsed.profile || {}) };
    if (
      !mergedProfile.portraitUrl ||
      mergedProfile.portraitUrl === '/src/assets/images/kinjal_portrait_placeholder_1797536098196.jpg'
    ) {
      mergedProfile.portraitUrl = DEFAULT_PORTFOLIO.profile.portraitUrl;
    }
    return {
      profile: mergedProfile,
      interests: Array.isArray(parsed.interests) ? parsed.interests : DEFAULT_PORTFOLIO.interests,
      projects: Array.isArray(parsed.projects) ? parsed.projects : DEFAULT_PORTFOLIO.projects,
      skills: Array.isArray(parsed.skills) ? parsed.skills : DEFAULT_PORTFOLIO.skills,
      education: Array.isArray(parsed.education) ? parsed.education : DEFAULT_PORTFOLIO.education,
      experiences:
        Array.isArray(parsed.experiences) && parsed.experiences.length > 0
          ? parsed.experiences
          : DEFAULT_PORTFOLIO.experiences,
      beyondStudy: (() => {
        if (!Array.isArray(parsed.beyondStudy) || parsed.beyondStudy.length === 0) {
          return DEFAULT_PORTFOLIO.beyondStudy;
        }
        const migrated = parsed.beyondStudy.map((entry) => {
          if (entry.imageUrl === '/assets/aistudio/Screenshot_2026-12-18_020654_e7bd266b.png') {
            return {
              ...entry,
              imageUrl: '/assets/aistudio/Gemini_Generated_Image_a8b76ef0db51ed52_13914642.png',
            };
          }
          if (entry.imageUrl === '/assets/aistudio/image_f0cca7b9.png') {
            return {
              ...entry,
              imageUrl: '/assets/aistudio/Gemini_Generated_Image_b2487502150cd08f_ef82c631.png',
            };
          }
          return entry;
        });
        const existingIds = new Set(migrated.map((e) => e.id));
        const onlyInitialDefaults = migrated.every((e) =>
          [
            'bs-sikkim-1',
            'bs-uluberia-1',
            'bs-puri-1',
            'bs-family-1',
            'bs-gng-1',
          ].includes(e.id)
        );
        if (onlyInitialDefaults) {
          const extras = DEFAULT_PORTFOLIO.beyondStudy.filter(
            (d) => !existingIds.has(d.id)
          );
          return [...migrated, ...extras];
        }
        return migrated;
      })(),
      contact: { ...DEFAULT_PORTFOLIO.contact, ...(parsed.contact || {}) },
    };
  } catch {
    return DEFAULT_PORTFOLIO;
  }
}

export function usePortfolioStore() {
  const [data, setData] = useState<PortfolioData>(() => loadPortfolio());
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [data]);

  const updateProfile = useCallback((patch: Partial<ProfileData>) => {
    setData((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
  }, []);

  const updateContact = useCallback((patch: Partial<ContactData>) => {
    setData((prev) => ({
      ...prev,
      contact: { ...prev.contact, ...patch },
    }));
  }, []);

  const toggleInterestSelected = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      interests: prev.interests.map((item) =>
        item.id === id ? { ...item, selected: !item.selected } : item
      ),
    }));
  }, []);

  const updateInterest = useCallback((id: string, patch: Partial<EngineeringInterest>) => {
    setData((prev) => ({
      ...prev,
      interests: prev.interests.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    }));
  }, []);

  const addInterest = useCallback((item: EngineeringInterest) => {
    setData((prev) => ({
      ...prev,
      interests: [...prev.interests, item],
    }));
  }, []);

  const removeInterest = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      interests: prev.interests.filter((item) => item.id !== id),
    }));
  }, []);

  const updateProject = useCallback((id: string, patch: Partial<ProjectItem>) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  }, []);

  const addProject = useCallback((project: ProjectItem) => {
    setData((prev) => ({
      ...prev,
      projects: [...prev.projects, project],
    }));
  }, []);

  const removeProject = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  }, []);

  const updateSkill = useCallback((id: string, patch: Partial<SkillItem>) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  }, []);

  const addSkill = useCallback((skill: SkillItem) => {
    setData((prev) => ({
      ...prev,
      skills: [...prev.skills, skill],
    }));
  }, []);

  const removeSkill = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s.id !== id),
    }));
  }, []);

  const updateEducation = useCallback((id: string, patch: Partial<EducationEntry>) => {
    setData((prev) => ({
      ...prev,
      education: prev.education.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    }));
  }, []);

  const addEducation = useCallback((entry: EducationEntry) => {
    setData((prev) => ({
      ...prev,
      education: [...prev.education, entry],
    }));
  }, []);

  const removeEducation = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      education: prev.education.filter((e) => e.id !== id),
    }));
  }, []);

  const updateExperience = useCallback((id: string, patch: Partial<ExperienceEntry>) => {
    setData((prev) => ({
      ...prev,
      experiences: prev.experiences.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    }));
  }, []);

  const addExperience = useCallback((entry: ExperienceEntry) => {
    setData((prev) => ({
      ...prev,
      experiences: [...prev.experiences, entry],
    }));
  }, []);

  const removeExperience = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((e) => e.id !== id),
    }));
  }, []);

  const updateBeyondStudy = useCallback((id: string, patch: Partial<BeyondStudyEntry>) => {
    setData((prev) => ({
      ...prev,
      beyondStudy: prev.beyondStudy.map((b) => (b.id === id ? { ...b, ...patch } : b)),
    }));
  }, []);

  const addBeyondStudy = useCallback((entry: BeyondStudyEntry) => {
    setData((prev) => ({
      ...prev,
      beyondStudy: [...prev.beyondStudy, entry],
    }));
  }, []);

  const removeBeyondStudy = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      beyondStudy: prev.beyondStudy.filter((b) => b.id !== id),
    }));
  }, []);

  const resetToDefaults = useCallback(() => {
    setData(DEFAULT_PORTFOLIO);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const importData = useCallback((nextData: PortfolioData) => {
    setData(nextData);
  }, []);

  return {
    data,
    isEditMode,
    setIsEditMode,
    updateProfile,
    updateContact,
    toggleInterestSelected,
    updateInterest,
    addInterest,
    removeInterest,
    updateProject,
    addProject,
    removeProject,
    updateSkill,
    addSkill,
    removeSkill,
    updateEducation,
    addEducation,
    removeEducation,
    updateExperience,
    addExperience,
    removeExperience,
    updateBeyondStudy,
    addBeyondStudy,
    removeBeyondStudy,
    resetToDefaults,
    importData,
  };
}
