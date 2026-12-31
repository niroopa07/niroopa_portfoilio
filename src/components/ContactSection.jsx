import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Instagram, Download, Send, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { downloadVerifiedResume } from '../utils/resumeGenerator';

export default function ContactSection() {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return;
    setSubmitted(true);
    setFormState({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-bg-main dark:bg-[#0B1422]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Info */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <span className="inline-block text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-2">
                Get In Touch
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy dark:text-white leading-tight">
                Let&apos;s Build Something Meaningful Together.
              </h2>
              <p className="mt-4 text-ink-secondary dark:text-slate-300 leading-relaxed">
                I&apos;m always interested in connecting with creative minds, exploring new opportunities and learning through meaningful projects.
              </p>
            </div>

            {/* Direct Channels */}
            <div className="space-y-3 pt-2">
              <a
                href={PERSONAL_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-xl bg-bg-secondary dark:bg-slate-900 border border-line dark:border-slate-700 hover:border-accent transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-accent-light dark:bg-navy flex items-center justify-center text-accent">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-secondary dark:text-slate-400">LinkedIn</p>
                    <p className="text-sm font-semibold text-navy dark:text-white">
                      linkedin.com/in/niroopa-k-a2b8b9367
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-ink-secondary group-hover:text-accent transition-colors" />
              </a>

              <a
                href={PERSONAL_INFO.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-xl bg-bg-secondary dark:bg-slate-900 border border-line dark:border-slate-700 hover:border-accent transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-accent-light dark:bg-navy flex items-center justify-center text-accent">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-secondary dark:text-slate-400">GitHub</p>
                    <p className="text-sm font-semibold text-navy dark:text-white">
                      github.com/niroopa07
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-ink-secondary group-hover:text-accent transition-colors" />
              </a>

              <div className="flex items-center justify-between p-4 rounded-xl bg-bg-secondary dark:bg-slate-900 border border-dashed border-line dark:border-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white dark:bg-slate-800 flex items-center justify-center text-ink-secondary">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-secondary dark:text-slate-400">Email (Editable Placeholder)</p>
                    <p className="text-sm font-medium text-ink-primary dark:text-slate-200">
                      {PERSONAL_INFO.social.email}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-bg-secondary dark:bg-slate-900 border border-dashed border-line dark:border-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white dark:bg-slate-800 flex items-center justify-center text-ink-secondary">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-secondary dark:text-slate-400">Instagram (Editable Placeholder)</p>
                    <p className="text-sm font-medium text-ink-primary dark:text-slate-200">
                      @niroopa.design [Add Handle]
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={downloadVerifiedResume}
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-navy text-white text-sm font-medium hover:bg-accent transition-colors shadow-soft"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </button>
          </motion.div>

          {/* Right Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl bg-bg-secondary dark:bg-slate-900 border border-line dark:border-slate-700 p-6 sm:p-8 shadow-soft">
              {submitted ? (
                <div className="py-12 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-accent-light text-accent flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-navy dark:text-white">
                    Message Received
                  </h3>
                  <p className="text-sm text-ink-secondary dark:text-slate-300 max-w-md mx-auto">
                    Thank you for reaching out! Connect this form to your preferred email endpoint (e.g., Formspree or Resend) when deploying, or reach Niroopa directly via LinkedIn.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 px-4 py-2 rounded-lg bg-navy text-white text-xs font-medium hover:bg-accent transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-navy dark:text-slate-200 mb-1.5">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="Recruiter or Collaborator Name"
                        className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-line dark:border-slate-700 text-sm text-ink-primary dark:text-white focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-navy dark:text-slate-200 mb-1.5">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-line dark:border-slate-700 text-sm text-ink-primary dark:text-white focus:outline-none focus:border-accent"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-semibold text-navy dark:text-slate-200 mb-1.5">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      placeholder="Internship Opportunity / UI/UX Collaboration"
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-line dark:border-slate-700 text-sm text-ink-primary dark:text-white focus:outline-none focus:border-accent"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-navy dark:text-slate-200 mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Share details about the role, project, or collaboration..."
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-line dark:border-slate-700 text-sm text-ink-primary dark:text-white focus:outline-none focus:border-accent resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-accent text-white font-medium text-sm hover:bg-accent-hover transition-colors shadow-sm"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
