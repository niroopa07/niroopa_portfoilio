export default function ProjectVisual({ slug, compact = false }) {
  const heightClass = compact ? 'h-56' : 'h-72 sm:h-80';

  switch (slug) {
    case 'habify':
      return (
        <div
          className={`${heightClass} w-full bg-gradient-to-br from-[#E8F1FC] via-[#F8FAFC] to-[#FFFFFF] dark:from-[#142B49] dark:via-[#0F2038] dark:to-[#0B1422] p-4 sm:p-6 flex items-center justify-center gap-4 relative overflow-hidden`}
        >
          {/* Decorative subtle rings */}
          <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full border border-accent/15 pointer-events-none" />
          <div className="absolute -left-10 -bottom-10 w-40 h-40 rounded-full bg-accent-light/60 dark:bg-accent/10 blur-xl pointer-events-none" />

          {/* Primary Mobile Mockup: Home & Virtual Companion */}
          <div className="relative z-10 w-44 sm:w-48 bg-white dark:bg-slate-900 rounded-[24px] border-2 border-navy/15 dark:border-slate-700 shadow-elevated p-3 space-y-2.5">
            <div className="w-12 h-1 rounded-full bg-slate-200 dark:bg-slate-700 mx-auto" />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-mono text-accent font-semibold">HABIFY</p>
                <p className="text-xs font-bold text-navy dark:text-white">Daily Focus</p>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-accent-light dark:bg-navy text-accent dark:text-blue-300 text-[10px] font-semibold">
                7d Streak
              </span>
            </div>

            {/* Virtual Companion Card */}
            <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-gradient-to-r from-[#E8F1FC] to-[#F8FAFC] dark:from-navy-light/70 dark:to-slate-800 border border-accent/15">
              <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center text-xs font-bold shrink-0 shadow-sm">
                H
              </div>
              <div>
                <p className="text-[10px] font-semibold text-navy dark:text-white">
                  Companion Mood
                </p>
                <p className="text-[9px] text-ink-secondary dark:text-slate-300">
                  “Small steps still count!”
                </p>
              </div>
            </div>

            {/* Habit Checklist */}
            <div className="space-y-1.5">
              {[
                { name: 'Morning Hydration', done: true },
                { name: 'Read 15 Minutes', done: true },
                { name: 'Evening Reflection', done: false },
              ].map((habit) => (
                <div
                  key={habit.name}
                  className="flex items-center justify-between text-[10px] px-2.5 py-1.5 rounded-lg bg-bg-secondary dark:bg-slate-800"
                >
                  <span className="text-ink-primary dark:text-slate-200 font-medium">
                    {habit.name}
                  </span>
                  <span
                    className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                      habit.done
                        ? 'bg-accent border-accent text-white'
                        : 'border-slate-300 dark:border-slate-600'
                    }`}
                  >
                    {habit.done && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Secondary Mobile Mockup: Rewards & Guilt-Free Encouragement (hidden on very small screens) */}
          <div className="hidden sm:flex relative z-10 w-44 bg-white/95 dark:bg-slate-900/95 rounded-[22px] border border-line dark:border-slate-700 shadow-card p-3 flex-col space-y-2.5 translate-y-3">
            <div className="w-10 h-1 rounded-full bg-slate-200 dark:bg-slate-700 mx-auto" />
            <p className="text-[10px] font-mono uppercase tracking-wider text-ink-secondary">
              Progress &amp; Rewards
            </p>
            <div className="p-2.5 rounded-xl bg-navy text-white space-y-1">
              <p className="text-[10px] text-blue-200">Guilt-Free Recovery</p>
              <p className="text-[11px] font-semibold leading-snug">
                Missed a day? Pick up right where you left off.
              </p>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-ink-secondary dark:text-slate-300">
                <span>Weekly Consistency</span>
                <span className="font-semibold text-accent">Active</span>
              </div>
              <div className="h-1.5 rounded-full bg-bg-secondary dark:bg-slate-800 overflow-hidden">
                <div className="h-full w-4/5 rounded-full bg-accent" />
              </div>
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="text-[10px] font-medium text-navy dark:text-slate-200">
                Milestone Badge
              </span>
              <span className="px-2 py-0.5 rounded bg-accent-light dark:bg-navy text-accent text-[9px] font-semibold">
                Unlocked
              </span>
            </div>
          </div>
        </div>
      );

    case 'nest-website-design':
      return (
        <div
          className={`${heightClass} w-full bg-gradient-to-br from-[#F8FAFC] to-[#E8F1FC] dark:from-[#142B49] dark:to-[#0B1422] p-5 flex items-center justify-center`}
        >
          <div className="w-full max-w-xs bg-white dark:bg-slate-900 rounded-xl border border-line dark:border-slate-700 shadow-card p-4 space-y-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-slate-300" />
              <span className="w-2 h-2 rounded-full bg-slate-300" />
              <span className="w-2 h-2 rounded-full bg-slate-300" />
              <span className="ml-2 text-[10px] font-mono text-ink-secondary">nest.platform</span>
            </div>
            <p className="text-xs font-bold text-navy dark:text-white">
              Learning &amp; Placement Journey
            </p>
            <div className="grid grid-cols-4 gap-1.5 text-center">
              {['Apply', 'Learn', 'Practice', 'Placed'].map((step, idx) => (
                <div
                  key={step}
                  className={`p-2 rounded-lg border text-[10px] font-semibold ${
                    idx === 3
                      ? 'bg-navy text-white border-navy'
                      : 'bg-accent-light/70 dark:bg-slate-800 text-navy dark:text-blue-300 border-line dark:border-slate-700'
                  }`}
                >
                  {step}
                </div>
              ))}
            </div>
            <div className="h-2 rounded-full bg-bg-secondary dark:bg-slate-800 overflow-hidden">
              <div className="h-full w-3/4 bg-accent rounded-full" />
            </div>
          </div>
        </div>
      );

    case 'refill-kiosk-interface':
      return (
        <div
          className={`${heightClass} w-full bg-gradient-to-br from-[#F8FAFC] via-[#E8F1FC]/70 to-[#FFFFFF] dark:from-[#142B49] dark:to-[#0B1422] p-5 flex items-center justify-center`}
        >
          <div className="w-full max-w-xs bg-white dark:bg-slate-900 rounded-2xl border-2 border-navy/15 dark:border-slate-700 shadow-card p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-navy dark:text-white">
                Smart Refill Kiosk
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-accent-light text-accent font-medium">
                Touch · Voice · UPI
              </span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {['Shampoo', 'Soap', 'Body Wash', 'Oil'].map((item) => (
                <div
                  key={item}
                  className="p-2 rounded-lg bg-bg-secondary dark:bg-slate-800 border border-line dark:border-slate-700 text-center text-[9px] font-semibold text-navy dark:text-slate-200"
                >
                  {item}
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-navy text-white text-[11px]">
              <span>Scan QR / Pay via UPI</span>
              <span className="font-mono text-blue-300">READY</span>
            </div>
          </div>
        </div>
      );

    case 'capcut-video-editing':
    default:
      return (
        <div
          className={`${heightClass} w-full bg-gradient-to-br from-[#142B49] via-[#1B385E] to-[#0D1E35] p-5 flex items-center justify-center relative overflow-hidden`}
        >
          <div className="w-full max-w-xs rounded-xl bg-slate-950/75 border border-white/15 p-4 space-y-3 text-white shadow-elevated">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-wider text-blue-300">
                CapCut Timeline
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/30 text-blue-200">
                Coffee Edit
              </span>
            </div>
            <div className="h-16 rounded-lg bg-gradient-to-r from-amber-900/50 via-amber-800/40 to-slate-900 border border-white/10 flex items-center justify-center">
              <div className="w-9 h-9 rounded-full bg-white/15 border border-white/30 flex items-center justify-center">
                <div className="w-0 h-0 border-t-[5px] border-t-transparent border-l-[9px] border-l-white border-b-[5px] border-b-transparent ml-0.5" />
              </div>
            </div>
            {/* Timeline Tracks */}
            <div className="space-y-1.5">
              <div className="flex gap-1">
                <div className="h-2.5 flex-1 rounded bg-accent/80" />
                <div className="h-2.5 w-12 rounded bg-blue-400/70" />
                <div className="h-2.5 flex-1 rounded bg-accent/60" />
              </div>
              <div className="h-2 w-full rounded bg-emerald-400/40" />
            </div>
          </div>
        </div>
      );
  }
}
