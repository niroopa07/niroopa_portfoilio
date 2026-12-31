export default function ProjectVisual({ slug, compact = false }) {
  const heightClass = compact ? 'h-52' : 'h-64 sm:h-72';

  switch (slug) {
    case 'habitbuddy':
      return (
        <div className={`${heightClass} w-full bg-gradient-to-br from-[#E8F1FC] via-[#F8FAFC] to-[#FFFFFF] dark:from-[#142B49] dark:to-[#0D1E35] p-5 flex items-center justify-center relative overflow-hidden`}>
          <div className="w-52 bg-white dark:bg-slate-900 rounded-2xl border border-line dark:border-slate-700 shadow-card p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-navy dark:text-white">Buddy Companion</span>
              <span className="px-2 py-0.5 rounded-full bg-accent-light text-accent text-[10px] font-semibold">
                Day 07
              </span>
            </div>
            <div className="flex items-center gap-3 p-2.5 rounded-xl bg-accent-light/60 dark:bg-navy-light/50">
              <div className="w-9 h-9 rounded-full bg-accent text-white flex items-center justify-center text-xs font-bold">
                B
              </div>
              <div>
                <p className="text-[11px] font-semibold text-navy dark:text-white">Keep growing!</p>
                <p className="text-[10px] text-ink-secondary dark:text-slate-300">No guilt, small steps</p>
              </div>
            </div>
            <div className="space-y-1.5">
              {['Morning Hydration', 'Read 15 mins', 'UI Practice'].map((habit, i) => (
                <div key={habit} className="flex items-center justify-between text-[11px] px-2 py-1 rounded-lg bg-bg-secondary dark:bg-slate-800">
                  <span className="text-ink-primary dark:text-slate-200">{habit}</span>
                  <span className={`w-3.5 h-3.5 rounded-full border ${i < 2 ? 'bg-accent border-accent' : 'border-slate-300'}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'nest-website-design':
      return (
        <div className={`${heightClass} w-full bg-gradient-to-br from-[#F8FAFC] to-[#E8F1FC] dark:from-[#142B49] dark:to-[#0B1422] p-5 flex items-center justify-center`}>
          <div className="w-full max-w-xs bg-white dark:bg-slate-900 rounded-xl border border-line dark:border-slate-700 shadow-card p-4 space-y-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-slate-300" />
              <span className="w-2 h-2 rounded-full bg-slate-300" />
              <span className="w-2 h-2 rounded-full bg-slate-300" />
              <span className="ml-2 text-[10px] font-mono text-ink-secondary">nest.platform</span>
            </div>
            <p className="text-xs font-bold text-navy dark:text-white">Learning &amp; Placement Journey</p>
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

    case 'bit-campus-navigation':
      return (
        <div className={`${heightClass} w-full bg-gradient-to-br from-[#E8F1FC] to-[#FFFFFF] dark:from-[#142B49] dark:to-[#0D1E35] p-5 flex items-center justify-center`}>
          <div className="w-full max-w-xs bg-white dark:bg-slate-900 rounded-2xl border border-line dark:border-slate-700 shadow-card p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-navy dark:text-white">BIT Campus Directory</span>
              <span className="text-[10px] font-mono text-accent">6 Zones</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {['Academic Blocks', 'Hostels', 'Food Court', 'Library', 'Sports', 'Admin Block'].map((zone) => (
                <div
                  key={zone}
                  className="px-2.5 py-2 rounded-lg bg-bg-secondary dark:bg-slate-800 border border-line dark:border-slate-700 text-[10px] font-medium text-ink-primary dark:text-slate-200 flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span className="truncate">{zone}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'refill-kiosk-interface':
      return (
        <div className={`${heightClass} w-full bg-gradient-to-br from-[#F8FAFC] via-[#E8F1FC]/70 to-[#FFFFFF] dark:from-[#142B49] dark:to-[#0B1422] p-5 flex items-center justify-center`}>
          <div className="w-full max-w-xs bg-white dark:bg-slate-900 rounded-2xl border-2 border-navy/15 dark:border-slate-700 shadow-card p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-navy dark:text-white">Smart Refill Kiosk</span>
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

    case 'music-event-booking':
    default:
      return (
        <div className={`${heightClass} w-full bg-gradient-to-br from-[#E8F1FC] to-[#F8FAFC] dark:from-[#142B49] dark:to-[#0D1E35] p-5 flex items-center justify-center`}>
          <div className="w-56 bg-white dark:bg-slate-900 rounded-2xl border border-line dark:border-slate-700 shadow-card p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-navy dark:text-white">Live Events</span>
              <span className="text-[10px] text-accent font-semibold">Discover</span>
            </div>
            <div className="p-3 rounded-xl bg-navy text-white space-y-1">
              <p className="text-[10px] uppercase tracking-wider text-blue-300">Featured Concert</p>
              <p className="text-xs font-bold">Acoustic Night Live</p>
              <p className="text-[10px] text-slate-300">Artists · Passes · Venue</p>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-ink-secondary dark:text-slate-300">Quick Pass</span>
              <span className="px-3 py-1 rounded-lg bg-accent text-white text-[10px] font-semibold">
                Book Ticket
              </span>
            </div>
          </div>
        </div>
      );
  }
}
