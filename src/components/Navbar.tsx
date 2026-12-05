import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Github,
  Linkedin,
  Mail,
  FileText,
  SlidersHorizontal,
  ArrowUpRight,
  Sparkles
} from 'lucide-react';
import { ProfileData } from '../types';

interface NavbarProps {
  profile: ProfileData;
  onOpenResume: () => void;
  onOpenEditor: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ profile, onOpenResume, onOpenEditor }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['biography', 'projects', 'skills', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const githubLink = profile.socialLinks.find(s => s.platform === 'github')?.url || 'https://github.com';
  const linkedinLink = profile.socialLinks.find(s => s.platform === 'linkedin')?.url || 'https://linkedin.com';

  const navLinks = [
    { name: 'Biography', href: '#biography', id: 'biography' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Contact', href: '#contact', id: 'contact' }
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-stone-900/90 backdrop-blur-md text-stone-100 border-b border-stone-800 shadow-md py-3'
          : 'bg-stone-950/80 backdrop-blur-sm text-stone-100 border-b border-stone-800/60 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand / Name */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group flex items-center space-x-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-lg p-1"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-amber-500 to-amber-300 text-stone-950 font-bold text-base flex items-center justify-center shadow-inner tracking-tight font-mono">
              {profile.name
                .split(' ')
                .map((n) => n[0])
                .join('')
                .slice(0, 2)}
            </div>
            <div>
              <span className="font-semibold text-stone-100 tracking-tight group-hover:text-amber-400 transition-colors block text-sm sm:text-base">
                {profile.name}
              </span>
              <span className="text-xs text-stone-400 font-mono hidden sm:block">
                {profile.title.split('&')[0].trim()}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2 bg-stone-900/80 p-1.5 rounded-full border border-stone-800">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => handleNavClick(link.href)}
                  className={`px-3.5 py-1.5 text-xs lg:text-sm font-medium rounded-full transition-all duration-200 ${
                    isActive
                      ? 'bg-amber-400 text-stone-950 shadow-sm font-semibold'
                      : 'text-stone-300 hover:text-stone-100 hover:bg-stone-800/70'
                  }`}
                >
                  {link.name}
                </button>
              );
            })}
          </nav>

          {/* Action CTAs & Social Links */}
          <div className="hidden sm:flex items-center space-x-2">
            {/* Social Icons */}
            <a
              id="navbar-github-link"
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2 text-stone-300 hover:text-white hover:bg-stone-800/70 rounded-lg transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              id="navbar-linkedin-link"
              href={linkedinLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2 text-stone-300 hover:text-white hover:bg-stone-800/70 rounded-lg transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            {/* Resume Button */}
            <button
              id="navbar-resume-btn"
              onClick={onOpenResume}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs font-medium text-stone-200 bg-stone-800/90 hover:bg-stone-700/80 hover:text-white border border-stone-700/80 rounded-lg transition-all"
            >
              <FileText className="w-3.5 h-3.5 text-amber-400" />
              <span>Resume</span>
            </button>

            {/* Customize / Edit Data Button */}
            <button
              id="navbar-customize-btn"
              onClick={onOpenEditor}
              title="Customize profile data & links"
              className="inline-flex items-center space-x-1.5 px-2.5 py-1.5 text-xs font-medium text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-lg transition-all"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Edit Profile</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center space-x-2 md:hidden">
            <button
              id="navbar-resume-mobile-btn"
              onClick={onOpenResume}
              className="px-2.5 py-1.5 text-xs font-medium text-stone-200 bg-stone-800 border border-stone-700 rounded-lg"
            >
              CV
            </button>
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-stone-300 hover:text-white bg-stone-900 border border-stone-800 rounded-lg"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-dropdown"
            className="md:hidden mt-3 pt-3 pb-4 border-t border-stone-800 space-y-2 animate-in fade-in slide-in-from-top-2 duration-200"
          >
            <div className="grid grid-cols-2 gap-2 mb-3">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.href)}
                  className={`px-3 py-2 text-sm text-left rounded-lg transition-colors ${
                    activeSection === link.id
                      ? 'bg-amber-400 text-stone-950 font-semibold'
                      : 'text-stone-300 hover:bg-stone-800'
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </div>

            <div className="pt-2 border-t border-stone-800 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <a
                  href={githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1.5 text-xs text-stone-300 hover:text-white px-2.5 py-1.5 bg-stone-800 rounded-md"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={linkedinLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1.5 text-xs text-stone-300 hover:text-white px-2.5 py-1.5 bg-stone-800 rounded-md"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEditor();
                }}
                className="flex items-center space-x-1 text-xs text-amber-300 bg-amber-500/10 px-2.5 py-1.5 rounded-md border border-amber-500/30"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Edit Profile</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
