import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, Layers, Users, X } from 'lucide-react';
import { useEffect } from 'react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="glass-panel-deep relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 text-[var(--text-main)] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] text-[var(--text-secondary)] transition hover:border-[#F43F65]/40 hover:text-[var(--text-main)]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-3 flex flex-wrap items-center gap-2 pr-10">
              <span className="rounded-full border border-[#F43F65]/35 bg-[#F43F65]/12 px-3 py-1 text-xs font-medium text-[#FF8290]">
                {project.category}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]">
                <Users className="h-3.5 w-3.5 text-[#FF8290]" />
                {project.roleNote}
              </span>
            </div>

            <h3
              id="project-modal-title"
              className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
            >
              {project.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {project.summary}
            </p>

            <div className="mt-6">
              <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                <Layers className="h-3.5 w-3.5 text-[#F43F65]" />
                Tech Stack
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-2.5 py-1 font-mono text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                My Contributions &amp; Engineering Work
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.contributions.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F43F65]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.highlights?.length > 0 && (
              <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] p-4">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  Key Highlights
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm text-[var(--text-secondary)]">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FF8290]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-[var(--border-subtle)] pt-5">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-[var(--border-subtle)] px-4 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-[var(--bg-chip)] hover:text-[var(--text-main)]"
              >
                Close
              </button>
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-4 py-2 text-sm font-semibold transition hover:border-[#F43F65]/40"
                >
                  Live Demo
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#F43F65] to-[#FF8290] px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
              >
                <Github className="h-4 w-4" />
                View Repository
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
