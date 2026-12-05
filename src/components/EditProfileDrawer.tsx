import React, { useState, useEffect } from 'react';
import {
  X,
  Save,
  RotateCcw,
  User,
  Github,
  Linkedin,
  Mail,
  MapPin,
  FileText,
  SlidersHorizontal,
  Sparkles,
  Check
} from 'lucide-react';
import { ProfileData } from '../types';
import { initialProfileData } from '../data/portfolioData';

interface EditProfileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  profile: ProfileData;
  onSave: (updated: ProfileData) => void;
  onReset: () => void;
}

export const EditProfileDrawer: React.FC<EditProfileDrawerProps> = ({
  isOpen,
  onClose,
  profile,
  onSave,
  onReset
}) => {
  const [formData, setFormData] = useState({
    name: profile.name,
    title: profile.title,
    tagline: profile.tagline,
    location: profile.location,
    statusText: profile.statusText,
    email: profile.email,
    bioSummary: profile.bio.summary,
    githubUrl: profile.socialLinks.find((s) => s.platform === 'github')?.url || '',
    githubUser: profile.socialLinks.find((s) => s.platform === 'github')?.username || '',
    linkedinUrl: profile.socialLinks.find((s) => s.platform === 'linkedin')?.url || '',
    linkedinUser: profile.socialLinks.find((s) => s.platform === 'linkedin')?.username || ''
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    setFormData({
      name: profile.name,
      title: profile.title,
      tagline: profile.tagline,
      location: profile.location,
      statusText: profile.statusText,
      email: profile.email,
      bioSummary: profile.bio.summary,
      githubUrl: profile.socialLinks.find((s) => s.platform === 'github')?.url || '',
      githubUser: profile.socialLinks.find((s) => s.platform === 'github')?.username || '',
      linkedinUrl: profile.socialLinks.find((s) => s.platform === 'linkedin')?.url || '',
      linkedinUser: profile.socialLinks.find((s) => s.platform === 'linkedin')?.username || ''
    });
  }, [profile]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const updated: ProfileData = {
      ...profile,
      name: formData.name,
      title: formData.title,
      tagline: formData.tagline,
      location: formData.location,
      statusText: formData.statusText,
      email: formData.email,
      bio: {
        ...profile.bio,
        summary: formData.bioSummary
      },
      socialLinks: profile.socialLinks.map((link) => {
        if (link.platform === 'github') {
          return {
            ...link,
            url: formData.githubUrl,
            username: formData.githubUser
          };
        }
        if (link.platform === 'linkedin') {
          return {
            ...link,
            url: formData.linkedinUrl,
            username: formData.linkedinUser
          };
        }
        if (link.platform === 'email') {
          return {
            ...link,
            url: `mailto:${formData.email}`,
            username: formData.email
          };
        }
        return link;
      })
    };

    onSave(updated);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <div
      id="edit-profile-drawer"
      className="fixed inset-0 z-50 flex justify-end bg-stone-950/70 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-lg bg-stone-900 border-l border-stone-800 text-stone-100 h-full flex flex-col z-10 shadow-2xl overflow-hidden">
        {/* Drawer Header */}
        <div className="p-5 border-b border-stone-800 bg-stone-950 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <SlidersHorizontal className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-bold text-white tracking-tight">
              Personalize Portfolio Details
            </h3>
          </div>

          <button
            id="close-editor-drawer-btn"
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-white rounded-lg bg-stone-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto flex-1">
          <p className="text-xs text-stone-400 leading-relaxed">
            Customize this portfolio with your actual credentials. Changes are stored locally in your browser.
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase text-stone-400 mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full px-3 py-2 text-sm rounded-lg bg-stone-950 border border-stone-700 text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-stone-400 mb-1">
                Professional Title
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                className="w-full px-3 py-2 text-sm rounded-lg bg-stone-950 border border-stone-700 text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-stone-400 mb-1">
                Location
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg bg-stone-950 border border-stone-700 text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-stone-400 mb-1">
                Status / Availability Badge
              </label>
              <input
                type="text"
                value={formData.statusText}
                onChange={(e) => setFormData({ ...formData, statusText: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg bg-stone-950 border border-stone-700 text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-stone-400 mb-1">
                Tagline / Elevator Pitch
              </label>
              <textarea
                rows={2}
                value={formData.tagline}
                onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg bg-stone-950 border border-stone-700 text-white focus:outline-none focus:border-amber-400 resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-stone-400 mb-1">
                Biography Summary
              </label>
              <textarea
                rows={3}
                value={formData.bioSummary}
                onChange={(e) => setFormData({ ...formData, bioSummary: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg bg-stone-950 border border-stone-700 text-white focus:outline-none focus:border-amber-400 resize-none"
              />
            </div>

            <div className="pt-2 border-t border-stone-800 space-y-3">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
                Professional Profile Links
              </h4>

              <div>
                <label className="block text-xs font-mono uppercase text-stone-400 mb-1">
                  GitHub Profile URL
                </label>
                <input
                  type="url"
                  value={formData.githubUrl}
                  onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                  placeholder="https://github.com/yourhandle"
                  className="w-full px-3 py-2 text-sm rounded-lg bg-stone-950 border border-stone-700 text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-stone-400 mb-1">
                  LinkedIn Profile URL
                </label>
                <input
                  type="url"
                  value={formData.linkedinUrl}
                  onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                  placeholder="https://linkedin.com/in/yourhandle"
                  className="w-full px-3 py-2 text-sm rounded-lg bg-stone-950 border border-stone-700 text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-stone-400 mb-1">
                  Contact Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-stone-950 border border-stone-700 text-white focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>
          </div>

          {/* Drawer Actions */}
          <div className="pt-4 border-t border-stone-800 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center space-x-1.5 px-3 py-2 text-xs font-medium text-stone-400 hover:text-white bg-stone-800 rounded-lg transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </button>

            <button
              type="submit"
              className="inline-flex items-center space-x-2 px-5 py-2 text-xs sm:text-sm font-semibold text-stone-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors shadow-sm"
            >
              {savedSuccess ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Saved!</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Apply Changes</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
