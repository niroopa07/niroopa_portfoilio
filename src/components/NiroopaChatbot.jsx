import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Sparkles, ArrowRight, Download } from 'lucide-react';
import { retrieveContext, buildGroundedFallbackReply } from '../../server/rag';
import { downloadVerifiedResume } from '../utils/resumeGenerator';

const INITIAL_GREETING = `Hello! Welcome to Niroopa's portfolio.

I'm Niroopa AI, your personal portfolio assistant. I can help you explore her background, projects, design skills, technical interests and professional journey.

What would you like to discover?`;

const SUGGESTED_QUESTIONS = [
  'Tell me about Niroopa.',
  'Explore her UI/UX projects.',
  'What are her technical skills?',
  'Tell me about HabitBuddy.',
  'What is her educational background?',
  'Show me her professional experience.',
  'How can I contact her?',
  'Where can I download her resume?',
];

export default function NiroopaChatbot({ isOpen, setIsOpen }) {
  const [messages, setMessages] = useState([
    { id: 'greeting', role: 'assistant', content: INITIAL_GREETING, actions: [] },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isOpen]);

  const handleActionClick = (action) => {
    if (action.type === 'resume') {
      downloadVerifiedResume();
      return;
    }
    if (action.type === 'route') {
      navigate(action.target);
      if (window.innerWidth < 640) setIsOpen(false);
      return;
    }
    if (action.type === 'section') {
      if (location.pathname !== '/') {
        navigate(`/#${action.target}`);
      } else {
        document.getElementById(action.target)?.scrollIntoView({ behavior: 'smooth' });
      }
      if (window.innerWidth < 640) setIsOpen(false);
    }
  };

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg = { id: `u-${Date.now()}`, role: 'user', content: trimmed };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: updatedMessages.slice(-6).map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!response.ok) throw new Error('API unavailable');
      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: data.reply,
          actions: data.actions || [],
        },
      ]);
    } catch {
      // Graceful client-side grounded RAG fallback when running static preview without backend
      const chunks = retrieveContext(trimmed, 3);
      const fallback = buildGroundedFallbackReply(trimmed, chunks);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: fallback.reply,
          actions: fallback.actions || [],
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[400px] h-[540px] max-h-[78vh] rounded-2xl bg-white dark:bg-slate-900 border border-line dark:border-slate-700 shadow-elevated flex flex-col overflow-hidden"
            role="dialog"
            aria-label="Niroopa AI Personal Portfolio Assistant"
          >
            {/* Header */}
            <div className="bg-navy text-white px-4 py-3.5 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-sm leading-tight">
                    NIROOPA AI
                  </h3>
                  <p className="text-[11px] text-blue-200">Personal Portfolio Assistant</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close Niroopa AI"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-bg-secondary/60 dark:bg-[#0B1422]">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'bg-accent text-white rounded-br-sm'
                        : 'bg-white dark:bg-slate-800 text-ink-primary dark:text-slate-100 border border-line dark:border-slate-700 rounded-bl-sm shadow-sm'
                    }`}
                  >
                    {msg.content}
                  </div>

                  {/* Action Buttons */}
                  {msg.actions && msg.actions.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {msg.actions.map((act) => (
                        <button
                          key={act.label}
                          type="button"
                          onClick={() => handleActionClick(act)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-accent-light dark:bg-navy text-accent dark:text-blue-300 text-[11px] font-semibold hover:bg-accent hover:text-white transition-colors"
                        >
                          {act.type === 'resume' ? (
                            <Download className="w-3 h-3" />
                          ) : (
                            <ArrowRight className="w-3 h-3" />
                          )}
                          <span>{act.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex items-start">
                  <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-white dark:bg-slate-800 border border-line dark:border-slate-700 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}

              {/* Suggested Questions (shown cleanly at start or when few messages) */}
              {messages.length <= 2 && !isTyping && (
                <div className="pt-1 space-y-2">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-ink-secondary dark:text-slate-400">
                    Suggested Questions
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {SUGGESTED_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => sendMessage(q)}
                        className="text-left px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-line dark:border-slate-700 text-[11px] font-medium text-navy dark:text-slate-200 hover:border-accent hover:text-accent transition-colors"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="p-3 bg-white dark:bg-slate-900 border-t border-line dark:border-slate-800 flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Niroopa's projects, skills..."
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-bg-secondary dark:bg-slate-800 border border-line dark:border-slate-700 text-xs sm:text-sm text-ink-primary dark:text-white focus:outline-none focus:border-accent"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="p-2.5 rounded-xl bg-accent text-white hover:bg-accent-hover disabled:opacity-50 transition-colors"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        type="button"
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.35 }}
        onClick={() => setIsOpen((v) => !v)}
        className="group flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-navy hover:bg-accent text-white shadow-elevated transition-all duration-300"
        aria-label={isOpen ? 'Close Niroopa AI Assistant' : 'Open Niroopa AI Assistant'}
      >
        {isOpen ? (
          <X className="w-5 h-5" />
        ) : (
          <>
            <MessageSquare className="w-5 h-5 text-blue-300 group-hover:text-white transition-colors" />
            <span className="font-heading font-semibold text-xs sm:text-sm pr-1">
              Ask Niroopa AI
            </span>
          </>
        )}
      </motion.button>
    </div>
  );
}
