import React, { useState, useEffect } from 'react';
import { initialProfileData } from './data/portfolioData';
import { ProfileData } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Biography } from './components/Biography';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { EditProfileDrawer } from './components/EditProfileDrawer';

const LOCAL_STORAGE_KEY = 'alex_portfolio_profile_data_v1';

export default function App() {
  const [profile, setProfile] = useState<ProfileData>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // ignore storage error
    }
    return initialProfileData;
  });

  const [resumeOpen, setResumeOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);

  const handleSaveProfile = (updated: ProfileData) => {
    setProfile(updated);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage error
    }
  };

  const handleResetProfile = () => {
    setProfile(initialProfileData);
    try {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    } catch {
      // ignore storage error
    }
    setEditorOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 font-sans text-stone-900 selection:bg-amber-400/20 selection:text-amber-900">
      {/* Sticky Navigation Bar */}
      <Navbar
        profile={profile}
        onOpenResume={() => setResumeOpen(true)}
        onOpenEditor={() => setEditorOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero profile={profile} onOpenResume={() => setResumeOpen(true)} />

        {/* Biography, Values, & Career Timeline */}
        <Biography profile={profile} />

        {/* Projects Showcase & Deep Case Studies */}
        <ProjectsShowcase projects={profile.projects} />

        {/* Categorized Skills & Domain Expertise */}
        <SkillsSection skills={profile.skills} />

        {/* Professional Profiles (GitHub, LinkedIn) & Contact */}
        <ContactSection profile={profile} />
      </main>

      {/* Footer */}
      <Footer profile={profile} />

      {/* Interactive Resume View / Print Modal */}
      <ResumeModal
        profile={profile}
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />

      {/* Customizer / Personalization Slide-over Drawer */}
      <EditProfileDrawer
        isOpen={editorOpen}
        onClose={() => setEditorOpen(false)}
        profile={profile}
        onSave={handleSaveProfile}
        onReset={handleResetProfile}
      />
    </div>
  );
}
