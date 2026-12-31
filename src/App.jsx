import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import NiroopaChatbot from './components/NiroopaChatbot';
import HomePage from './pages/HomePage';
import CaseStudyPage from './pages/CaseStudyPage';

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <div className="min-h-screen flex flex-col bg-bg-main dark:bg-[#0B1422] text-ink-primary dark:text-slate-100 transition-colors duration-200">
          <Navbar
            onOpenChat={() => setChatOpen(true)}
            isDark={isDark}
            onToggleTheme={() => setIsDark((d) => !d)}
          />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects/:slug" element={<CaseStudyPage />} />
            </Routes>
          </div>
          <Footer />
          <NiroopaChatbot isOpen={chatOpen} setIsOpen={setChatOpen} />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
