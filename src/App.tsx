/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { BeyondStudySection } from './components/BeyondStudySection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OwnerAuthModal } from './components/OwnerAuthModal';
import { Preloader } from './components/Preloader';
import { SkillsAndToolsSection } from './components/SkillsAndToolsSection';
import { SmoothCursor } from './components/SmoothCursor';
import { StudioBar } from './components/StudioBar';
import { usePortfolioStore } from './hooks/usePortfolioStore';

export default function App() {
  const {
    data,
    isEditMode,
    setIsEditMode,
    updateProfile,
    updateContact,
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
  } = usePortfolioStore();

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const requestEnableEditMode = () => {
    if (!isEditMode) {
      setIsAuthModalOpen(true);
    }
  };

  const toggleEditMode = () => {
    if (isEditMode) {
      setIsEditMode(false);
    } else {
      setIsAuthModalOpen(true);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0A0A0C] text-[#F8F8FA] flex flex-col">
        <SmoothCursor />
        <Preloader />
        <Navbar />

        <main className="relative z-10 flex-1">
          {/* Top Split: Portrait with Burnt-Orange Rim Light + Metallic INTRODUCTION */}
          <HeroSection
            profile={data.profile}
            contact={data.contact}
            isEditMode={isEditMode}
            onUpdateProfile={updateProfile}
            onUpdateContact={updateContact}
            onToggleEditMode={toggleEditMode}
          />

          {/* Middle Asymmetric 2-Column Split: Education (Dark Panel) + Experience (Chamfered Orange Panel) */}
          <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-8 -mt-6 lg:-mt-10 pb-12 lg:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              <div className="lg:col-span-5 flex">
                <div className="w-full flex [&>section]:w-full">
                  <EducationSection
                    education={data.education}
                    isEditMode={isEditMode}
                    onUpdateEducation={updateEducation}
                    onAddEducation={addEducation}
                    onRemoveEducation={removeEducation}
                  />
                </div>
              </div>

              <div className="lg:col-span-7 flex">
                <div className="w-full flex [&>section]:w-full">
                  <ExperienceSection
                    experiences={data.experiences}
                    isEditMode={isEditMode}
                    onUpdateExperience={updateExperience}
                    onAddExperience={addExperience}
                    onRemoveExperience={removeExperience}
                    onEnableEditMode={requestEnableEditMode}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom 2-Column Band: Skills + Tools & Methods Tiles */}
          <SkillsAndToolsSection
            skills={data.skills}
            isEditMode={isEditMode}
            onAddSkill={addSkill}
            onRemoveSkill={removeSkill}
          />

          {/* Beyond Study: Animated Travel & Personal Moments */}
          <BeyondStudySection
            entries={data.beyondStudy}
            isEditMode={isEditMode}
            onUpdateEntry={updateBeyondStudy}
            onAddEntry={addBeyondStudy}
            onRemoveEntry={removeBeyondStudy}
            onEnableEditMode={requestEnableEditMode}
          />

          {/* Correspondence & Validated Contact Form */}
          <ContactSection
            portfolio={data}
            isEditMode={isEditMode}
            onUpdateContact={updateContact}
          />
        </main>

        <StudioBar
          data={data}
          isEditMode={isEditMode}
          onToggleEditMode={toggleEditMode}
          onReset={resetToDefaults}
          onImport={importData}
        />

        <OwnerAuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          onSuccess={() => {
            setIsAuthModalOpen(false);
            setIsEditMode(true);
          }}
        />
      </div>
    </MotionConfig>
  );
}
