import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'journey', label: 'Journey', href: '#journey' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const sectionIds = ['top', 'projects', 'skills', 'journey', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveSection(id === 'top' ? '' : id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-4 z-40 mx-auto max-w-6xl px-4 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className="relative flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-nav)] px-4 py-2.5 shadow-[0_14px_40px_-14px_rgba(0,0,0,0.45),0_0_24px_-12px_rgba(244,63,101,0.35),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl sm:px-5"
      >
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-[var(--text-main)] focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#F43F65] to-[#FF8290] font-display text-sm font-bold text-white shadow-[0_6px_18px_-4px_rgba(244,63,101,0.6)] transition-transform duration-300 group-hover:-rotate-6">
            {PROFILE.initials}
          </span>
          <div className="leading-tight">
            <span className="block font-display text-sm font-bold tracking-tight sm:text-base">
              {PROFILE.name}
            </span>
            <span className="block text-[11px] font-medium text-[var(--text-secondary)]">
              CSE · MIT Bengaluru
            </span>
          </div>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[var(--text-main)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-xl border border-[#F43F65]/30 bg-[#F43F65]/12"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] text-[var(--text-main)] transition-all hover:-translate-y-0.5 hover:border-[#F43F65]/40"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-[#FFAA75]" />
            ) : (
              <Moon className="h-4 w-4 text-[#D92D53]" />
            )}
          </button>

          <a
            href="#contact"
            className="hidden rounded-xl bg-gradient-to-r from-[#F43F65] to-[#FF8290] px-4 py-2 text-sm font-semibold text-white shadow-[0_8px_22px_-6px_rgba(244,63,101,0.55)] transition-all hover:-translate-y-0.5 hover:brightness-110 md:inline-flex"
          >
            Let&apos;s Connect
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] text-[var(--text-main)] md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="glass-surface mt-2 flex flex-col gap-1 rounded-2xl p-3 md:hidden"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-[#F43F65]/15 text-[#F43F65]'
                    : 'text-[var(--text-main)] hover:bg-[var(--bg-chip)]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
