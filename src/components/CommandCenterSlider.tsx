import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Cpu,
  Lock,
  MailCheck,
  Radio,
  ShieldCheck,
  X,
} from 'lucide-react';
import { COMMAND_PROJECTS, CommandProject } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

type FilterCategory = 'all' | 'audits' | 'engineering';

function ProjectVisualHeader({ project }: { project: CommandProject }) {
  if (project.iconType === 'iso') {
    return (
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#00F0FF]/30 bg-[#00F0FF]/10 text-[#00F0FF]">
        <Award className="h-6 w-6" aria-hidden="true" />
      </div>
    );
  }
  if (project.iconType === 'ctdisr') {
    return (
      <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-[#00F0FF]/30 bg-[#00F0FF]/10 text-[#00F0FF]">
        <Radio className="h-5 w-5 -translate-x-1" aria-hidden="true" />
        <ShieldCheck className="absolute right-1.5 bottom-1.5 h-4 w-4 text-sky-300" aria-hidden="true" />
      </div>
    );
  }
  if (project.iconType === 'phishing') {
    return (
      <div className="flex h-12 w-24 items-center justify-center rounded-xl border border-[#00F0FF]/30 bg-[#061126] px-2">
        <svg viewBox="0 0 88 32" className="h-8 w-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="riskDropGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#00F0FF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 4 6 L 26 9 L 48 16 L 68 23 L 84 27 L 84 31 L 4 31 Z"
            fill="url(#riskDropGrad)"
          />
          <path
            d="M 4 6 L 26 9 L 48 16 L 68 23 L 84 27"
            fill="none"
            stroke="#00F0FF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="84" cy="27" r="3" fill="#00F0FF" />
        </svg>
      </div>
    );
  }
  if (project.iconType === 'dlp') {
    return (
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 text-sky-300">
        <Lock className="h-6 w-6" aria-hidden="true" />
      </div>
    );
  }
  if (project.iconType === 'barracuda') {
    return (
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 text-sky-300">
        <MailCheck className="h-6 w-6" aria-hidden="true" />
      </div>
    );
  }
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 text-sky-300">
      <Cpu className="h-6 w-6" aria-hidden="true" />
    </div>
  );
}

interface TiltCardProps {
  project: CommandProject;
  index: number;
  onSelect: (project: CommandProject) => void;
}

function TiltProjectCard({ project, index, onSelect }: TiltCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -py * 10,
      ry: px * 10,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 56 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        type: 'spring',
        stiffness: 220,
        damping: 26,
        delay: Math.min(index * 0.07, 0.28),
      }}
      style={{ perspective: 1000 }}
      className="w-[330px] shrink-0 snap-start sm:w-[390px]"
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: 'preserve-3d',
        }}
        className="hud-glass-interactive group flex h-full w-full flex-col justify-between rounded-2xl p-7 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
      >
        <div>
          {/* Top icon + highlight metric */}
          <div className="flex items-start justify-between gap-4">
            <ProjectVisualHeader project={project} />
            <div className="text-right">
              <div className="font-mono text-sm font-semibold text-[#00F0FF] tabular-nums">
                {project.highlightMetric}
              </div>
              <div className="text-xs text-slate-400">{project.highlightLabel}</div>
            </div>
          </div>

          {/* Unboxed metadata line */}
          <div className="mt-6 flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
            <span className="text-slate-300">{project.index}.</span>
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.timeframe}</span>
          </div>

          <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-white group-hover:text-[#00F0FF] transition-colors">
            {project.title}
          </h3>
          <p className="mt-1 text-sm font-medium text-slate-300">{project.subtitle}</p>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-400">
            {project.summary}
          </p>
        </div>

        {/* Clean footer action */}
        <div className="mt-6 flex items-center justify-between border-t border-white/8 pt-4 text-xs">
          <span className="text-slate-400 truncate max-w-[200px]">{project.organization}</span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#00F0FF] whitespace-nowrap shrink-0">
            <span>Inspect Scope</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </button>
    </motion.div>
  );
}

export default function CommandCenterSlider() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [filter, setFilter] = useState<FilterCategory>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<CommandProject | null>(null);

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return COMMAND_PROJECTS;
    return COMMAND_PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  // GSAP ScrollTrigger text reveal
  useEffect(() => {
    if (!headingRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.cc-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // ESC closes inspection modal
  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const scrollByCard = (direction: -1 | 1) => {
    if (!trackRef.current) return;
    const cardWidth = window.innerWidth < 640 ? 346 : 410;
    const nextIdx = Math.max(0, Math.min(filteredProjects.length - 1, activeIndex + direction));
    setActiveIndex(nextIdx);
    trackRef.current.scrollTo({
      left: nextIdx * cardWidth,
      behavior: 'smooth',
    });
  };

  const handleTrackScroll = () => {
    if (!trackRef.current) return;
    const cardWidth = window.innerWidth < 640 ? 346 : 410;
    const idx = Math.round(trackRef.current.scrollLeft / cardWidth);
    setActiveIndex(Math.max(0, Math.min(filteredProjects.length - 1, idx)));
  };

  return (
    <section
      id="command-center"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-white/8 py-20 lg:py-24"
    >
      {/* Slowly animated architectural grid backdrop */}
      <div aria-hidden="true" className="fortress-grid-bg pointer-events-none absolute inset-0 opacity-75" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050511] via-transparent to-[#050511]"
      />

      <div className="relative mx-auto max-w-[1280px] px-6">
        {/* Header + Controls */}
        <div
          ref={headingRef}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="cc-reveal text-sm font-medium text-[#00F0FF]">
              01. Audits, Governance & Security Projects
            </p>
            <h2 className="cc-reveal mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              The Command Center
            </h2>
            <p className="cc-reveal mt-3 text-base leading-relaxed text-slate-300">
              Interactive dossier of regulatory audits, phishing defense programs, and full-cycle
              enterprise security implementations delivered from initial budgeting through sign-off.
            </p>
          </div>

          {/* Interactive Filter & Slider Controls */}
          <div className="cc-reveal flex flex-wrap items-center gap-4">
            <div
              role="tablist"
              aria-label="Filter Command Center projects"
              className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#0A1026] p-1"
            >
              {(
                [
                  { id: 'all', label: 'All Initiatives' },
                  { id: 'audits', label: 'Audits & GRC' },
                  { id: 'engineering', label: 'Deployments' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.id}
                  onClick={() => {
                    setFilter(tab.id);
                    setActiveIndex(0);
                    trackRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
                  }}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    filter === tab.id
                      ? 'bg-[#00F0FF]/15 text-[#00F0FF] border border-[#00F0FF]/30'
                      : 'text-slate-400 hover:text-white border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                disabled={activeIndex === 0}
                aria-label="Previous project card"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 bg-[#0A1026] text-white transition-colors hover:border-[#00F0FF]/50 hover:text-[#00F0FF] disabled:opacity-35 disabled:pointer-events-none"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={activeIndex >= filteredProjects.length - 1}
                aria-label="Next project card"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 bg-[#0A1026] text-white transition-colors hover:border-[#00F0FF]/50 hover:text-[#00F0FF] disabled:opacity-35 disabled:pointer-events-none"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Snap Slider */}
        <motion.div
          layout
          ref={trackRef}
          onScroll={handleTrackScroll}
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-6 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {filteredProjects.map((project, idx) => (
            <TiltProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={setSelectedProject}
            />
          ))}
        </motion.div>

        {/* Clean Progress Bar & Index */}
        <div className="mt-2 flex items-center justify-between text-xs font-mono text-slate-400">
          <span>Click any initiative card to inspect full lifecycle & audit evidence</span>
          <span className="tabular-nums text-[#00F0FF]">
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(filteredProjects.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Inspection Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="hud-glass relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
                    <span className="text-[#00F0FF]">{selectedProject.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedProject.organization}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{selectedProject.timeframe}</span>
                  </div>
                  <h3
                    id="project-modal-title"
                    className="mt-2 font-display text-2xl font-bold text-white"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">{selectedProject.subtitle}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/12 text-slate-300 hover:border-[#00F0FF]/50 hover:text-white"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-300">
                {selectedProject.summary}
              </p>

              {/* Lifecycle Breakdown */}
              <div className="mt-6">
                <h4 className="text-xs font-semibold tracking-wide text-[#00F0FF]">
                  Execution Lifecycle
                </h4>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {selectedProject.lifecycleStages.map((item, idx) => (
                    <div
                      key={item.stage}
                      className="rounded-xl border border-white/8 bg-white/[0.03] p-4"
                    >
                      <div className="font-mono text-xs text-[#00F0FF] tabular-nums">
                        0{idx + 1}. {item.stage}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deliverables */}
              <div className="mt-6">
                <h4 className="text-xs font-semibold tracking-wide text-[#00F0FF]">
                  Key Deliverables & Evidence
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.deliverables.map((del) => (
                    <li key={del} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#00F0FF]"
                        aria-hidden="true"
                      />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Unboxed Frameworks metadata */}
              <div className="mt-6 border-t border-white/10 pt-4 text-xs font-mono text-slate-400">
                Standards & Tooling:{' '}
                <span className="text-slate-200">{selectedProject.frameworks.join(' · ')}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
