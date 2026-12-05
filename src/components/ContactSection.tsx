import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  Sparkles,
  Twitter
} from 'lucide-react';
import { ProfileData } from '../types';

interface ContactSectionProps {
  profile: ProfileData;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ profile }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const github = profile.socialLinks.find((s) => s.platform === 'github');
  const linkedin = profile.socialLinks.find((s) => s.platform === 'linkedin');
  const twitter = profile.socialLinks.find((s) => s.platform === 'twitter');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleQuickPrompt = (promptText: string, defaultSubject: string) => {
    setFormData((prev) => ({
      ...prev,
      subject: defaultSubject,
      message: promptText
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 bg-stone-900 text-stone-100 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center space-x-2 text-xs font-mono font-semibold tracking-wider text-amber-400 uppercase mb-2">
            <MessageSquare className="w-4 h-4 text-amber-400" />
            <span>Connect & Collaborate</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Professional Profiles & Get In Touch
          </h2>
          <p className="mt-2 text-base text-stone-400">
            Whether you want to discuss a senior engineering role, distributed systems architecture, or open-source collaboration, I’d love to connect.
          </p>
        </div>

        {/* Two Columns: Professional Profiles & Interactive Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Professional Profiles Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-stone-400">
              Verified Professional Channels
            </h3>

            {/* GitHub Card */}
            {github && (
              <a
                id="contact-profile-github"
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block p-5 rounded-2xl bg-stone-950/70 border border-stone-800 hover:border-amber-400/80 transition-all shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3.5">
                    <div className="p-2.5 rounded-xl bg-stone-800 text-white group-hover:bg-stone-700 transition-colors">
                      <Github className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <h4 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">
                          GitHub
                        </h4>
                        <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                          Active
                        </span>
                      </div>
                      <p className="text-xs font-mono text-stone-400 mt-0.5">
                        {github.username}
                      </p>
                    </div>
                  </div>
                  <div className="p-2 rounded-lg bg-stone-900 text-stone-400 group-hover:text-amber-400 transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-xs text-stone-400 mt-3 pt-3 border-t border-stone-800/80">
                  Browse code repositories, architectural benchmarks, and open-source contributions.
                </p>
              </a>
            )}

            {/* LinkedIn Card */}
            {linkedin && (
              <a
                id="contact-profile-linkedin"
                href={linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block p-5 rounded-2xl bg-stone-950/70 border border-stone-800 hover:border-amber-400/80 transition-all shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3.5">
                    <div className="p-2.5 rounded-xl bg-stone-800 text-amber-400 group-hover:bg-stone-700 transition-colors">
                      <Linkedin className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <h4 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">
                          LinkedIn
                        </h4>
                        <span className="text-[11px] font-mono text-stone-400 bg-stone-800 px-1.5 py-0.5 rounded border border-stone-700">
                          Network
                        </span>
                      </div>
                      <p className="text-xs font-mono text-stone-400 mt-0.5">
                        {linkedin.username}
                      </p>
                    </div>
                  </div>
                  <div className="p-2 rounded-lg bg-stone-900 text-stone-400 group-hover:text-amber-400 transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-xs text-stone-400 mt-3 pt-3 border-t border-stone-800/80">
                  Connect professionally, review endorsements, and view complete employment recommendations.
                </p>
              </a>
            )}

            {/* Email & Direct Copy Card */}
            <div className="p-5 rounded-2xl bg-stone-950/70 border border-stone-800 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3.5">
                  <div className="p-2.5 rounded-xl bg-stone-800 text-amber-400">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white">Direct Email</h4>
                    <p className="text-xs font-mono text-stone-400 mt-0.5">
                      {profile.email}
                    </p>
                  </div>
                </div>

                <button
                  id="contact-copy-email-btn"
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 text-xs font-mono rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 flex items-center space-x-1.5 transition-colors"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-stone-400" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="pt-3 border-t border-stone-800/80 flex items-center justify-between text-xs font-mono text-stone-400">
                <span className="flex items-center space-x-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>Response time: &lt; 24 hours</span>
                </span>
                <span className="flex items-center space-x-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  <span>SF / Pacific Time</span>
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Contact Form (7 cols) */}
          <div className="lg:col-span-7 bg-stone-950/90 rounded-2xl p-6 sm:p-8 border border-stone-800 shadow-xl">
            {submitted ? (
              <div className="py-12 text-center space-y-4 animate-in fade-in duration-300">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white">Message Dispatched</h3>
                <p className="text-stone-300 text-sm max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="font-semibold text-white">{formData.name}</span>. Your message regarding "{formData.subject || 'Portfolio Inquiry'}" has been formatted and logged. I will review it and reply back to <span className="font-mono text-amber-400">{formData.email}</span> shortly.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="px-5 py-2 text-xs font-mono font-semibold bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-lg border border-stone-700 transition-colors"
                  >
                    Send Another Note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    Send a Direct Message
                  </h3>
                  <p className="text-xs text-stone-400 mt-1">
                    Or select a template starter to expedite your note:
                  </p>
                </div>

                {/* Quick Prompts Pills */}
                <div className="flex flex-wrap gap-2 pt-1 pb-2">
                  <button
                    type="button"
                    onClick={() =>
                      handleQuickPrompt(
                        "Hi Alex, I came across your portfolio and would like to discuss an engineering opportunity with our team...",
                        'Engineering Role Inquiry'
                      )
                    }
                    className="px-2.5 py-1 text-xs font-mono bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-md border border-stone-700 transition-colors"
                  >
                    💼 Job Opportunity
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleQuickPrompt(
                        "Hello, we are evaluating a distributed architecture challenge and would love your advisory input...",
                        'System Architecture Consultation'
                      )
                    }
                    className="px-2.5 py-1 text-xs font-mono bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-md border border-stone-700 transition-colors"
                  >
                    ⚡ Architecture Consultation
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleQuickPrompt(
                        "Hey Alex, loved your HyperStream and Prism UI projects. Would love to collaborate on open source...",
                        'Open Source Collaboration'
                      )
                    }
                    className="px-2.5 py-1 text-xs font-mono bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-md border border-stone-700 transition-colors"
                  >
                    🤝 Open Source
                  </button>
                </div>

                {/* Form Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono uppercase tracking-wider text-stone-400 mb-1"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g., Sarah Chen"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-stone-900 border border-stone-700 text-white placeholder:text-stone-500 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/20 focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-wider text-stone-400 mb-1"
                    >
                      Your Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="sarah@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-stone-900 border border-stone-700 text-white placeholder:text-stone-500 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/20 focus:border-amber-400"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-mono uppercase tracking-wider text-stone-400 mb-1"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="Project Inquiry / Opportunity"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-stone-900 border border-stone-700 text-white placeholder:text-stone-500 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/20 focus:border-amber-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-wider text-stone-400 mb-1"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Tell me about your project, timeline, or team..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-stone-900 border border-stone-700 text-white placeholder:text-stone-500 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/20 focus:border-amber-400 resize-none"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <span className="text-xs text-stone-500 font-mono">
                    All communications kept strictly confidential.
                  </span>

                  <button
                    id="contact-submit-btn"
                    type="submit"
                    className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-lg text-sm font-semibold bg-amber-400 hover:bg-amber-300 text-stone-950 transition-all shadow-md active:scale-[0.98]"
                  >
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
