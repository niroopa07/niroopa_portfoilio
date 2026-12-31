import { PERSONAL_INFO } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="bg-navy text-white py-10 border-t border-navy-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <div>
          <p className="font-heading font-bold tracking-wider">{PERSONAL_INFO.logoText}</p>
          <p className="text-xs text-slate-300 mt-1">
            {PERSONAL_INFO.roleLine}
          </p>
        </div>
        <div className="flex items-center gap-6 text-xs text-slate-300">
          <a
            href={PERSONAL_INFO.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={PERSONAL_INFO.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <span>© {new Date().getFullYear()} {PERSONAL_INFO.name}</span>
        </div>
      </div>
    </footer>
  );
}
