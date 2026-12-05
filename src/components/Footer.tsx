import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Heart } from 'lucide-react';
import { ProfileData } from '../types';

interface FooterProps {
  profile: ProfileData;
}

export const Footer: React.FC<FooterProps> = ({ profile }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const github = profile.socialLinks.find((s) => s.platform === 'github');
  const linkedin = profile.socialLinks.find((s) => s.platform === 'linkedin');

  return (
    <footer id="site-footer" className="bg-stone-950 text-stone-400 py-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-stone-800/80">
          {/* Brand Info */}
          <div className="text-center md:text-left space-y-1">
            <h3 className="text-lg font-bold text-white tracking-tight">
              {profile.name}
            </h3>
            <p className="text-xs text-stone-500 font-mono">
              {profile.title}
            </p>
          </div>

          {/* Quick Anchor Links */}
          <div className="flex flex-wrap justify-center items-center gap-6 text-xs font-mono">
            <a href="#biography" className="hover:text-amber-400 transition-colors">
              Biography
            </a>
            <a href="#projects" className="hover:text-amber-400 transition-colors">
              Projects Showcase
            </a>
            <a href="#skills" className="hover:text-amber-400 transition-colors">
              Skills
            </a>
            <a href="#experience" className="hover:text-amber-400 transition-colors">
              Experience
            </a>
            <a href="#contact" className="hover:text-amber-400 transition-colors">
              Contact
            </a>
          </div>

          {/* Social Profiles & Back to Top */}
          <div className="flex items-center space-x-3">
            {github && (
              <a
                id="footer-github-link"
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2 rounded-lg bg-stone-900 text-stone-300 hover:text-white hover:bg-stone-800 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
            )}

            {linkedin && (
              <a
                id="footer-linkedin-link"
                href={linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2 rounded-lg bg-stone-900 text-stone-300 hover:text-white hover:bg-stone-800 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            )}

            <button
              id="footer-back-to-top-btn"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="p-2 rounded-lg bg-stone-900 text-stone-300 hover:text-amber-400 hover:bg-stone-800 transition-colors ml-2"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-600 gap-3 font-mono">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p className="flex items-center space-x-1">
            <span>Built with React, TypeScript & Tailwind CSS</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
