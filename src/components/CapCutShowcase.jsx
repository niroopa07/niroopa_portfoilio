import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Film, Sparkles, Music, Sliders, X, UploadCloud } from 'lucide-react';
import { CAPCUT_VIDEOS } from '../data/portfolioData';

export default function CapCutShowcase() {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <div className="mt-16 pt-14 border-t border-line dark:border-slate-800">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
      >
        <div className="max-w-2xl space-y-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-accent font-semibold">
            <Film className="w-3.5 h-3.5" />
            Creative Media · Video Editing
          </span>
          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-navy dark:text-white">
            CapCut Video Editing Showcase
          </h3>
          <p className="text-sm sm:text-base text-ink-secondary dark:text-slate-300 leading-relaxed">
            Exploring CapCut to build practical video editing skills—experimenting with creative transitions, visual effects, timing, music synchronization, and visual storytelling.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { icon: Sparkles, label: 'Creative Transitions' },
            { icon: Music, label: 'Music Sync' },
            { icon: Sliders, label: 'Timing & Pacing' },
          ].map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-bg-secondary dark:bg-slate-800 border border-line dark:border-slate-700 text-xs font-medium text-navy dark:text-slate-200"
            >
              <Icon className="w-3.5 h-3.5 text-accent" />
              <span>{label}</span>
            </span>
          ))}
        </div>
      </motion.div>

      {/* Video Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CAPCUT_VIDEOS.map((video, idx) => (
          <motion.div
            key={video.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            whileHover={{ y: -4 }}
            className={`group rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col ${
              video.isPlaceholder
                ? 'border-dashed border-line dark:border-slate-700 bg-bg-secondary/60 dark:bg-slate-900/50'
                : 'border-line dark:border-slate-700 bg-white dark:bg-slate-900 shadow-soft hover:shadow-elevated hover:border-accent/40'
            }`}
          >
            {/* Cinematic Thumbnail */}
            <button
              type="button"
              onClick={() => setActiveVideo(video)}
              className="relative h-48 w-full overflow-hidden text-left focus:outline-none"
              aria-label={`Preview ${video.title}`}
            >
              <div
                className={`absolute inset-0 transition-transform duration-500 group-hover:scale-105 ${
                  video.id === 'coffee-edit'
                    ? 'bg-gradient-to-br from-[#2B1B12] via-[#142B49] to-[#0B1422]'
                    : 'bg-gradient-to-br from-[#142B49] via-[#1E3C64] to-[#0D1E35]'
                }`}
              />
              {/* Subtle film grain/bars */}
              <div className="relative z-10 h-full p-5 flex flex-col justify-between text-white">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-md bg-white/10 backdrop-blur-sm border border-white/15 text-[10px] font-mono uppercase tracking-wider">
                    {video.duration}
                  </span>
                  {video.isFeatured && (
                    <span className="px-2.5 py-1 rounded-md bg-accent text-white text-[10px] font-semibold">
                      Featured Edit
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center group-hover:bg-accent group-hover:border-accent group-hover:scale-110 transition-all">
                    <Play className="w-5 h-5 text-white ml-0.5" />
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-300 font-mono">
                  <span>CapCut Studio</span>
                  <span>Click to Preview</span>
                </div>
              </div>
            </button>

            {/* Details */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <p className="text-[11px] font-medium text-accent">{video.category}</p>
                <h4 className="font-heading text-lg font-bold text-navy dark:text-white">
                  {video.title}
                </h4>
                <p className="text-xs sm:text-sm text-ink-secondary dark:text-slate-300 leading-relaxed">
                  {video.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {video.techniques.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-bg-secondary dark:bg-slate-800 border border-line dark:border-slate-700 text-[11px] font-medium text-ink-secondary dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Video Preview Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-navy/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl bg-white dark:bg-slate-900 border border-line dark:border-slate-700 shadow-elevated overflow-hidden"
            >
              <div className="px-5 py-4 border-b border-line dark:border-slate-800 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-mono text-accent uppercase">{activeVideo.category}</p>
                  <h4 className="font-heading font-bold text-navy dark:text-white">
                    {activeVideo.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  className="p-2 rounded-lg text-ink-secondary hover:bg-bg-secondary dark:hover:bg-slate-800"
                  aria-label="Close video preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 space-y-4">
                {activeVideo.videoSrc ? (
                  <video
                    src={activeVideo.videoSrc}
                    controls
                    autoPlay
                    className="w-full rounded-xl bg-black max-h-[380px]"
                  />
                ) : (
                  <div className="rounded-xl bg-gradient-to-br from-[#142B49] to-[#0B1422] text-white p-8 text-center space-y-3 border border-slate-700">
                    <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mx-auto">
                      <UploadCloud className="w-6 h-6 text-blue-300" />
                    </div>
                    <h5 className="font-heading font-bold text-base">
                      Video File Ready to Link
                    </h5>
                    <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                      No uploaded video file is attached in <code className="text-blue-300">public/videos/</code> yet. Drop your exported CapCut <code className="text-blue-300">.mp4</code> file there and set <code className="text-blue-300">videoSrc</code> in <code className="text-blue-300">src/data/portfolioData.js</code> to play it here.
                    </p>
                  </div>
                )}

                <p className="text-sm text-ink-secondary dark:text-slate-300 leading-relaxed">
                  {activeVideo.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
