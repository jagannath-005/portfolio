import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Code2,
  Container,
  Copy,
  Cpu,
  Database,
  ExternalLink,
  Github,
  GraduationCap,
  Layers,
  Layout,
  Linkedin,
  Mail,
  MapPin,
  Server,
  Sparkles,
  Terminal,
  Trophy,
  Wrench,
} from 'lucide-react';
import Navbar from './components/Navbar';
import ProjectModal from './components/ProjectModal';
import ProjectPreview3D from './components/ProjectPreview3D';
import TiltCard3D from './components/TiltCard3D';
import {
  CERTIFICATIONS,
  EXPERIENCE,
  HIGHLIGHTS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from './data/portfolioData';

const HeroScene3D = lazy(() => import('./components/HeroScene3D'));
const DarkCoreScene3D = lazy(() => import('./components/DarkCoreScene3D'));

const FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'ml', label: 'AI / ML' },
  { id: 'frontend', label: 'Frontend / JS' },
];

const SKILL_ICONS = {
  code: Code2,
  layout: Layout,
  server: Server,
  cpu: Cpu,
  database: Database,
  container: Container,
  wrench: Wrench,
};

function matchesFilter(project, filterId) {
  if (filterId === 'all') return true;
  if (filterId === 'fullstack') return project.id === 'findit';
  if (filterId === 'ml') return project.id === 'attendance-ml';
  if (filterId === 'frontend') return project.id === 'simon-says' || project.id === 'cat-facts';
  return true;
}

const SECTION_REVEAL = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('crimson3d-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore storage access issues
    }
    return 'dark';
  });

  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const heroRef = useRef(null);
  const spotlightRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const heroAvatarY = useTransform(scrollYProgress, [0, 0.35], [0, 32]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('crimson3d-theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Mouse-reactive spotlight updated via DOM style (zero React re-renders)
  const handleHeroPointerMove = (e) => {
    const heroEl = heroRef.current;
    const spotEl = spotlightRef.current;
    if (!heroEl || !spotEl || window.innerWidth < 768) return;
    const rect = heroEl.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotEl.style.background = `radial-gradient(520px circle at ${x}px ${y}px, rgba(244, 63, 101, 0.12), rgba(139, 92, 246, 0.05) 45%, transparent 72%)`;
  };

  const visibleProjects = useMemo(
    () => PROJECTS.filter((p) => matchesFilter(p, activeFilter)),
    [activeFilter]
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="top"
        className="bg-crimson-canvas min-h-screen overflow-x-hidden text-[var(--text-main)]"
      >
        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        {/* HERO SECTION */}
        <section
          ref={heroRef}
          onPointerMove={handleHeroPointerMove}
          className="relative overflow-hidden pb-20 pt-10 sm:pb-28 sm:pt-16"
        >
          <div className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-75" />
          <div className="perspective-grid-plane" aria-hidden="true" />
          <div
            ref={spotlightRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          />

          <Suspense fallback={null}>
            <HeroScene3D theme={theme} />
          </Suspense>

          <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
            {/* Left Hero Copy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="neu-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#FF8290]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F43F65] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F43F65]" />
                </span>
                Open to SWE, Full-Stack &amp; AI/ML Internships
              </div>

              <h1 className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.6rem] lg:leading-[1.08]">
                Hi, I&apos;m {PROFILE.name}.
                <span className="text-crimson-gradient mt-1 block">
                  Full-Stack &amp; AI/ML Builder.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {PROFILE.tagline}
              </p>

              {/* Primary CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#F43F65] to-[#FF8290] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(244,63,101,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0"
                >
                  Explore Projects
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-surface inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F43F65]/40"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-surface inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F43F65]/40"
                >
                  <Linkedin className="h-4 w-4 text-[#F43F65]" />
                  LinkedIn
                </a>
              </div>

              {/* Achievement Cards (Education, Hackathon, Internship) */}
              <div className="mt-10 grid gap-3.5 sm:grid-cols-3">
                {HIGHLIGHTS.map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.14 + idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <TiltCard3D maxTilt={6} className="h-full rounded-2xl">
                      <div className="glass-surface gradient-border-card h-full rounded-2xl p-4 transition-transform duration-300 hover:-translate-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#F43F65]">
                            {item.label}
                          </span>
                          <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-1.5 py-0.5 font-mono text-[9px] text-[var(--text-secondary)]">
                            {item.category}
                          </span>
                        </div>
                        <p className="mt-2 font-display text-lg font-bold">{item.value}</p>
                        <p className="mt-0.5 text-xs leading-snug text-[var(--text-secondary)]">
                          {item.sub}
                        </p>
                      </div>
                    </TiltCard3D>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right 3D Avatar Showcase */}
            <motion.div
              style={{ y: heroAvatarY }}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex justify-center lg:col-span-5 lg:justify-end"
            >
              <TiltCard3D maxTilt={9} className="w-full max-w-[395px] rounded-[2rem]">
                <div className="glass-surface gradient-border-card relative rounded-[2rem] p-4 sm:p-5">
                  {/* Soft spotlight aura */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-3 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-[#F43F65]/25 via-purple-500/10 to-[#FFAA75]/20 blur-2xl"
                  />

                  {/* Floating badge 1 */}
                  <div
                    style={{ transform: 'translateZ(36px)' }}
                    className="animate-float-slow glass-panel-deep absolute -left-3 top-6 z-20 hidden items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-semibold sm:flex"
                  >
                    <Terminal className="h-3.5 w-3.5 text-[#F43F65]" />
                    <span>Node.js · Python · Docker</span>
                  </div>

                  {/* Floating badge 2 */}
                  <div
                    style={{ transform: 'translateZ(42px)' }}
                    className="animate-float-reverse glass-panel-deep absolute -right-3 bottom-24 z-20 hidden items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-semibold sm:flex"
                  >
                    <Cpu className="h-3.5 w-3.5 text-[#FF8290]" />
                    <span>Scikit-learn · SQL</span>
                  </div>

                  {/* Preserved Profile Image */}
                  <div className="relative overflow-hidden rounded-[1.5rem] border border-[var(--border-subtle)] bg-[#1B101D]">
                    <img
                      src={PROFILE.avatarPath}
                      alt="3D avatar portrait of Jagannath B"
                      className="aspect-square w-full object-cover object-top"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#100B18]/85 via-[#100B18]/30 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-white/15 bg-[#100B18]/80 px-3.5 py-2 text-xs text-white backdrop-blur-md">
                      <span className="flex items-center gap-1.5 font-medium">
                        <MapPin className="h-3.5 w-3.5 text-[#F43F65]" />
                        {PROFILE.location}
                      </span>
                      <span className="font-mono text-[11px] text-[#FF8290]">MIT BLR &apos;28</span>
                    </div>
                  </div>
                </div>
              </TiltCard3D>
            </motion.div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="relative py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div
              variants={SECTION_REVEAL}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
            >
              <div>
                <span className="neu-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-[#FF8290]">
                  <Layers className="h-3.5 w-3.5 text-[#F43F65]" />
                  Selected Work
                </span>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  Projects &amp; Engineering Builds
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
                  Interactive 3D previews of collaborative full-stack builds, machine learning
                  pipelines, and browser JavaScript applications.
                </p>
              </div>

              {/* Filter Pills */}
              <div className="glass-surface inline-flex flex-wrap gap-1 rounded-2xl p-1.5 md:shrink-0">
                {FILTERS.map((f) => {
                  const active = activeFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setActiveFilter(f.id)}
                      className={`whitespace-nowrap rounded-xl px-3 py-2 text-xs font-semibold transition-all sm:px-3.5 sm:text-sm ${
                        active
                          ? 'bg-gradient-to-r from-[#F43F65] to-[#FF8290] text-white shadow-md'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-chip)] hover:text-[var(--text-main)]'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </motion.div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {visibleProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.48, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="flex"
                >
                  <TiltCard3D maxTilt={5} className="flex w-full rounded-3xl">
                    <article className="glass-surface gradient-border-card flex w-full flex-col justify-between rounded-3xl p-6 sm:p-7">
                      <div>
                        <ProjectPreview3D type={project.previewType} />

                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-full border border-[#F43F65]/30 bg-[#F43F65]/10 px-3 py-1 text-xs font-semibold text-[#FF8290]">
                            {project.category}
                          </span>
                          <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)]">
                            {project.badge}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-xl font-bold tracking-tight sm:text-2xl">
                          {project.title}
                        </h3>

                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {project.summary}
                        </p>

                        <p className="mt-3 text-xs font-medium text-[#FF8290]">
                          {project.roleNote}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-2.5 py-1 font-mono text-[11px] font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#F43F65] to-[#FF8290] px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 sm:text-sm"
                        >
                          <Sparkles className="h-3.5 w-3.5" />
                          Details &amp; Contributions
                        </button>

                        <div className="flex items-center gap-2">
                          {project.demoUrl && (
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-3 py-2 text-xs font-semibold transition hover:border-[#F43F65]/40 sm:text-sm"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                              Demo
                            </a>
                          )}
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-3.5 py-2 text-xs font-semibold transition hover:border-[#F43F65]/40 sm:text-sm"
                          >
                            <Github className="h-4 w-4" />
                            Code
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    </article>
                  </TiltCard3D>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS SECTION (6 Structured Categories + 3D Sphere) */}
        <section id="skills" className="relative py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div
              variants={SECTION_REVEAL}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.12 }}
              className="glass-panel-deep relative overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:p-12"
            >
              <div className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-75" />
              <Suspense fallback={null}>
                <DarkCoreScene3D theme={theme} />
              </Suspense>

              <div className="relative z-10">
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                  <div>
                    <span className="neu-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-[#FF8290]">
                      <Code2 className="h-3.5 w-3.5 text-[#F43F65]" />
                      Technical Stack
                    </span>
                    <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                      Engineering &amp; AI/ML Capabilities
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
                      Organized across languages, full-stack web engineering, machine learning,
                      databases, containers, and core CS fundamentals.
                    </p>
                  </div>

                  <div className="neu-pill inline-flex items-center gap-2.5 self-start rounded-2xl px-4 py-2.5 font-mono text-xs text-[var(--text-secondary)]">
                    <span className="h-2 w-2 rounded-full bg-[#F43F65]" />
                    <span>DSA · OOP · REST · Docker · ML</span>
                  </div>
                </div>

                <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {SKILL_GROUPS.map((group, idx) => {
                    const Icon = SKILL_ICONS[group.iconKey] || Code2;
                    return (
                      <motion.div
                        key={group.title}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.45, delay: idx * 0.04 }}
                      >
                        <TiltCard3D maxTilt={5} className="h-full rounded-2xl">
                          <div className="glass-surface gradient-border-card h-full rounded-2xl p-5">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2.5">
                                <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#F43F65]/30 bg-[#F43F65]/12 text-[#F43F65]">
                                  <Icon className="h-4 w-4" />
                                </span>
                                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FF8290]">
                                  {group.tag}
                                </span>
                              </div>
                              <span className="h-1.5 w-1.5 rounded-full bg-[#FFAA75]" />
                            </div>
                            <h3 className="mt-3 font-display text-lg font-bold">
                              {group.title}
                            </h3>
                            <div className="mt-3.5 flex flex-wrap gap-2">
                              {group.items.map((skill) => (
                                <span
                                  key={skill}
                                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-2.5 py-1 text-xs font-medium transition-colors hover:border-[#F43F65]/40"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </TiltCard3D>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* JOURNEY SECTION (Animated Glowing Vertical Timeline) */}
        <section id="journey" className="relative py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-12">
              {/* Timeline Column */}
              <div className="lg:col-span-7">
                <motion.div
                  variants={SECTION_REVEAL}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                >
                  <span className="neu-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-[#FF8290]">
                    <Briefcase className="h-3.5 w-3.5 text-[#F43F65]" />
                    Experience &amp; Milestones
                  </span>
                  <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                    Academic &amp; Practical Journey
                  </h2>
                </motion.div>

                <div className="relative mt-8 pl-7 sm:pl-9">
                  {/* Glowing vertical timeline rail */}
                  <div
                    aria-hidden="true"
                    className="absolute bottom-4 left-2.5 top-2 w-0.5 rounded-full bg-gradient-to-b from-[#F43F65] via-[#FF8290]/60 to-transparent"
                  />

                  <div className="space-y-6">
                    {EXPERIENCE.map((item, idx) => (
                      <motion.div
                        key={item.title}
                        initial={{ opacity: 0, x: -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: 0.48,
                          delay: idx * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="relative"
                      >
                        {/* Glowing node dot */}
                        <span
                          aria-hidden="true"
                          className="absolute -left-[25px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#F43F65] bg-[var(--bg-main)] shadow-[0_0_12px_rgba(244,63,101,0.7)] sm:-left-[33px]"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#FFAA75]" />
                        </span>

                        <div className="glass-surface gradient-border-card rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-0.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="rounded-full border border-[#F43F65]/30 bg-[#F43F65]/12 px-3 py-1 font-mono text-xs font-semibold text-[#FF8290]">
                              {item.period}
                            </span>
                            <span className="text-xs font-medium text-[var(--text-secondary)]">
                              {item.meta}
                            </span>
                          </div>
                          <h3 className="mt-3 font-display text-xl font-bold">{item.title}</h3>
                          <p className="text-sm font-medium text-[var(--text-secondary)]">
                            {item.org}
                          </p>
                          <ul className="mt-3 space-y-1.5 text-sm text-[var(--text-secondary)]">
                            {item.points.map((pt) => (
                              <li key={pt} className="flex items-start gap-2">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F43F65]" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Hackathon + Certifications + Languages */}
              <motion.div
                variants={SECTION_REVEAL}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="flex flex-col gap-5 lg:col-span-5 lg:pt-16"
              >
                <TiltCard3D maxTilt={5} className="rounded-3xl">
                  <div className="glass-panel-deep gradient-border-card rounded-3xl p-6">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F43F65]/15 text-[#F43F65]">
                        <Trophy className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-mono text-xs uppercase tracking-wider text-[#FF8290]">
                          Hackathon Recognition
                        </p>
                        <h3 className="font-display text-lg font-bold">
                          2nd Place — NEXORA Hiring Hackathon
                        </h3>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      Recognized at Internloom (2026) for rapid team execution and engineering
                      delivery in a competitive hiring hackathon setting.
                    </p>
                  </div>
                </TiltCard3D>

                <div className="glass-surface rounded-3xl p-6">
                  <div className="flex items-center gap-2.5">
                    <Award className="h-5 w-5 text-[#F43F65]" />
                    <h3 className="font-display text-lg font-bold">Certifications</h3>
                  </div>
                  <div className="mt-4 space-y-3">
                    {CERTIFICATIONS.map((cert) => (
                      <div
                        key={cert.title}
                        className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-4 py-3"
                      >
                        <div>
                          <p className="text-sm font-semibold">{cert.title}</p>
                          <p className="text-xs text-[var(--text-secondary)]">{cert.issuer}</p>
                        </div>
                        <GraduationCap className="h-4 w-4 shrink-0 text-[#FF8290]" />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-surface rounded-3xl p-6">
                  <h3 className="font-display text-lg font-bold">Languages &amp; Campus</h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {PROFILE.college} · {PROFILE.location}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {PROFILE.languages.map((lang) => (
                      <span
                        key={lang}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-3 py-1.5 text-xs font-semibold"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="pb-20 pt-8 sm:pb-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div
              variants={SECTION_REVEAL}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="glass-surface relative overflow-hidden rounded-[2rem] p-5 sm:p-10"
            >
              <div className="contact-aurora pointer-events-none absolute inset-0" aria-hidden="true" />

              <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="min-w-0 lg:col-span-7">
                  <span className="neu-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-[#FF8290]">
                    <Mail className="h-3.5 w-3.5 text-[#F43F65]" />
                    Get in Touch
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-4xl">
                    Let&apos;s build something impactful together.
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    I&apos;m actively looking for Software Engineering, Full-Stack, and AI/ML
                    internships as well as campus placement opportunities. Reach out anytime via
                    email or connect on LinkedIn &amp; GitHub.
                  </p>
                </div>

                <div className="glass-panel-deep flex min-w-0 flex-col gap-3 rounded-3xl p-4 sm:p-6 lg:col-span-5">
                  <div className="flex min-w-0 items-center justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-3.5 py-3 sm:px-4">
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FF8290]">
                        Email
                      </p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="block truncate font-mono text-xs sm:text-sm hover:text-[#F43F65]"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#F43F65] to-[#FF8290] px-3 py-1.5 text-xs font-semibold text-white transition hover:brightness-110"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-3 py-3 text-xs font-semibold transition-all hover:-translate-y-0.5 hover:border-[#F43F65]/40 sm:px-4 sm:text-sm"
                    >
                      <Linkedin className="h-4 w-4 shrink-0 text-[#F43F65]" />
                      LinkedIn
                    </a>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-3 py-3 text-xs font-semibold transition-all hover:-translate-y-0.5 hover:border-[#F43F65]/40 sm:px-4 sm:text-sm"
                    >
                      <Github className="h-4 w-4 shrink-0" />
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            <footer className="mt-8 flex flex-col items-center justify-between gap-2 px-2 text-xs text-[var(--text-secondary)] sm:flex-row">
              <p>
                © {new Date().getFullYear()} {PROFILE.name}. Crimson 3D · Built with React, Tailwind
                CSS, Framer Motion &amp; Three.js.
              </p>
              <p>{PROFILE.college}</p>
            </footer>
          </div>
        </section>

        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      </div>
    </MotionConfig>
  );
}
