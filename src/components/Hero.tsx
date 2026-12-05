import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Terminal
} from 'lucide-react';
import { ProfileData } from '../types';

interface HeroProps {
  profile: ProfileData;
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ profile, onOpenResume }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const github = profile.socialLinks.find((s) => s.platform === 'github');
  const linkedin = profile.socialLinks.find((s) => s.platform === 'linkedin');

  return (
    <section
      id="hero"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-b from-stone-950 via-stone-900 to-stone-900 text-stone-100 border-b border-stone-800"
    >
      {/* Subtle geometric grid background */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#f59e0b 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Main Hero Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Status pill */}
            <div className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full bg-stone-800/80 border border-stone-700/70 text-xs text-stone-300 backdrop-blur-sm shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="font-medium">{profile.statusText}</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Hi, I'm{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500">
                  {profile.name}
                </span>
                .
              </h1>
              <p className="text-xl sm:text-2xl font-medium text-stone-300 tracking-tight">
                {profile.title}
              </p>
            </div>

            {/* Tagline / elevator pitch */}
            <p className="text-base sm:text-lg text-stone-400 max-w-2xl leading-relaxed">
              {profile.tagline}
            </p>

            {/* Meta badges: Location & Role */}
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-stone-400 pt-1 font-mono">
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-md bg-stone-800/60 border border-stone-700/50">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>{profile.location}</span>
              </span>
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-md bg-stone-800/60 border border-stone-700/50">
                <Briefcase className="w-3.5 h-3.5 text-amber-400" />
                <span>8+ Years Experience</span>
              </span>
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-md bg-stone-800/60 border border-stone-700/50">
                <Terminal className="w-3.5 h-3.5 text-amber-400" />
                <span>TypeScript • Go • Cloud</span>
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <a
                id="hero-explore-projects-btn"
                href="#projects"
                className="inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-lg text-sm font-semibold bg-amber-400 text-stone-950 hover:bg-amber-300 transition-all shadow-md hover:shadow-amber-400/20 active:scale-[0.98]"
              >
                <span>Explore Projects</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                id="hero-contact-btn"
                href="#contact"
                className="inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-lg text-sm font-semibold bg-stone-800 hover:bg-stone-700 text-white border border-stone-700 transition-all active:scale-[0.98]"
              >
                <span>Get in Touch</span>
                <Mail className="w-4 h-4 text-amber-400" />
              </a>

              <button
                id="hero-resume-btn"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-lg text-sm font-semibold bg-stone-900/90 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-800 transition-all active:scale-[0.98]"
              >
                <FileText className="w-4 h-4 text-stone-400" />
                <span>View Resume</span>
              </button>
            </div>

            {/* Social Profile Links */}
            <div className="pt-4 border-t border-stone-800/80 flex flex-wrap items-center gap-4 text-xs text-stone-400">
              <span className="font-mono text-stone-500 uppercase tracking-wider text-[11px]">
                Connect:
              </span>

              {github && (
                <a
                  id="hero-github-link"
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 text-stone-300 hover:text-amber-400 transition-colors py-1 px-2 rounded-md hover:bg-stone-800/60"
                >
                  <Github className="w-4 h-4" />
                  <span className="font-mono">{github.username}</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              )}

              {linkedin && (
                <a
                  id="hero-linkedin-link"
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 text-stone-300 hover:text-amber-400 transition-colors py-1 px-2 rounded-md hover:bg-stone-800/60"
                >
                  <Linkedin className="w-4 h-4" />
                  <span className="font-mono">{linkedin.username}</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              )}

              <button
                id="hero-copy-email-btn"
                onClick={handleCopyEmail}
                className="inline-flex items-center space-x-1.5 text-stone-300 hover:text-amber-400 transition-colors py-1 px-2 rounded-md hover:bg-stone-800/60"
                title="Click to copy email address"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400 font-mono">Copied email!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-stone-400" />
                    <span className="font-mono">{profile.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Side Highlights Card / Profile Architecture Overview */}
          <div className="lg:col-span-4">
            <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
              {/* Subtle top amber highlight */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-amber-300 to-amber-600" />

              <div className="flex items-center justify-between pb-4 border-b border-stone-800">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-xl bg-stone-800 border border-stone-700 flex items-center justify-center font-mono font-bold text-amber-400 text-lg">
                    AV
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">{profile.name}</h3>
                    <p className="text-xs text-stone-400 font-mono">System Architect</p>
                  </div>
                </div>
                <span className="text-[11px] font-mono uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded">
                  Active
                </span>
              </div>

              {/* Engineering Stats */}
              <div className="grid grid-cols-2 gap-3 py-4 border-b border-stone-800">
                <div className="p-3 rounded-lg bg-stone-950/60 border border-stone-800/80">
                  <span className="block text-2xl font-bold text-amber-400 font-mono">8+</span>
                  <span className="text-xs text-stone-400">Years in Software</span>
                </div>
                <div className="p-3 rounded-lg bg-stone-950/60 border border-stone-800/80">
                  <span className="block text-2xl font-bold text-amber-400 font-mono">1.2M+</span>
                  <span className="text-xs text-stone-400">Req/sec Scaled</span>
                </div>
                <div className="p-3 rounded-lg bg-stone-950/60 border border-stone-800/80">
                  <span className="block text-2xl font-bold text-amber-400 font-mono">45+</span>
                  <span className="text-xs text-stone-400">Design Primitives</span>
                </div>
                <div className="p-3 rounded-lg bg-stone-950/60 border border-stone-800/80">
                  <span className="block text-2xl font-bold text-amber-400 font-mono">100%</span>
                  <span className="text-xs text-stone-400">A11y & Web Vitals</span>
                </div>
              </div>

              {/* Core Philosophy Snapshot */}
              <div className="pt-4 space-y-2 text-xs text-stone-300">
                <div className="flex items-start space-x-2">
                  <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>Full-lifecycle ownership: system design, implementation, CI/CD, and metrics.</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>Focusing on sub-second client performance and resilient distributed architectures.</span>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-stone-800 flex items-center justify-between">
                <span className="text-xs font-mono text-stone-400">View detailed case studies</span>
                <a
                  href="#projects"
                  className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center space-x-1"
                >
                  <span>See 6 Projects</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
