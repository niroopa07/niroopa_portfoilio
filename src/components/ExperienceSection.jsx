import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award, Trophy, CheckCircle2, Calendar } from 'lucide-react';
import { EXPERIENCE_ITEMS, PERSONAL_INFO, CERTIFICATIONS, ACHIEVEMENTS } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 sm:py-28 bg-bg-secondary dark:bg-[#0D1829]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Experience Timeline */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mb-12"
          >
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-2">
              Experience
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy dark:text-white">
              My Professional Journey
            </h2>
          </motion.div>

          <div className="relative pl-6 sm:pl-10 border-l-2 border-accent/30 space-y-8">
            {EXPERIENCE_ITEMS.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="relative rounded-2xl bg-white dark:bg-slate-900 border border-line dark:border-slate-700 p-6 sm:p-8 shadow-soft"
              >
                {/* Timeline Dot */}
                <span className="absolute -left-[33px] sm:-left-[49px] top-8 w-4 h-4 rounded-full bg-accent ring-4 ring-accent-light dark:ring-navy" />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-accent-light dark:bg-navy flex items-center justify-center text-accent">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-xl font-bold text-navy dark:text-white">
                        {item.role} — {item.organization}
                      </h3>
                      <p className="text-xs sm:text-sm text-accent font-medium">{item.type}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg-secondary dark:bg-slate-800 border border-line dark:border-slate-700 text-xs font-mono text-ink-secondary dark:text-slate-300 self-start sm:self-auto">
                    <Calendar className="w-3.5 h-3.5 text-accent" />
                    {item.period}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-ink-secondary dark:text-slate-300 leading-relaxed mb-5">
                  {item.summary}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {item.highlights.map((point) => (
                    <div key={point} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-primary dark:text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div>
          <div className="mb-8">
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-2">
              Academic Background
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy dark:text-white">
              Education
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl bg-white dark:bg-slate-900 border border-line dark:border-slate-700 p-6 sm:p-8 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-navy text-white flex items-center justify-center shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-navy dark:text-white">
                  {PERSONAL_INFO.education.institution}
                </h3>
                <p className="text-sm sm:text-base text-accent font-medium mt-1">
                  Department of {PERSONAL_INFO.education.department}
                </p>
              </div>
            </div>
            <div className="px-4 py-2.5 rounded-xl bg-accent-light dark:bg-navy border border-accent/20 text-navy dark:text-blue-200 text-sm font-semibold self-start md:self-auto">
              Expected Graduation: {PERSONAL_INFO.education.graduationYear}
            </div>
          </motion.div>
        </div>

        {/* Certifications & Achievements (Editable Placeholders) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Certifications Gallery */}
          <div>
            <div className="flex items-center gap-2.5 mb-6">
              <Award className="w-5 h-5 text-accent" />
              <h3 className="font-heading text-2xl font-bold text-navy dark:text-white">
                Certifications
              </h3>
            </div>
            <div className="space-y-4">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="rounded-2xl bg-white dark:bg-slate-900 border border-dashed border-line dark:border-slate-700 p-5 flex items-start gap-4"
                >
                  <div className="w-14 h-14 rounded-xl bg-bg-secondary dark:bg-slate-800 border border-line dark:border-slate-700 flex items-center justify-center text-[10px] font-mono text-ink-secondary text-center shrink-0">
                    Image
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-heading font-semibold text-sm sm:text-base text-navy dark:text-white">
                      {cert.title}
                    </h4>
                    <p className="text-xs font-mono text-accent">
                      {cert.issuer} · {cert.date}
                    </p>
                    <p className="text-xs sm:text-sm text-ink-secondary dark:text-slate-400">
                      {cert.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <div className="flex items-center gap-2.5 mb-6">
              <Trophy className="w-5 h-5 text-accent" />
              <h3 className="font-heading text-2xl font-bold text-navy dark:text-white">
                Achievements &amp; Events
              </h3>
            </div>
            <div className="space-y-4">
              {ACHIEVEMENTS.map((ach) => (
                <div
                  key={ach.id}
                  className="rounded-2xl bg-white dark:bg-slate-900 border border-dashed border-line dark:border-slate-700 p-5 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-heading font-semibold text-sm sm:text-base text-navy dark:text-white">
                      {ach.title}
                    </h4>
                    <span className="text-[11px] font-mono text-ink-secondary dark:text-slate-400">
                      {ach.date}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-accent">{ach.context}</p>
                  <p className="text-xs sm:text-sm text-ink-secondary dark:text-slate-400">
                    {ach.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
