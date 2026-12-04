import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ExternalLink } from 'lucide-react';
import { HARD_METRICS, PROFILE } from '../data/portfolioData';
import Hero3D from './Hero3D';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const total = Math.max(rect.height * 0.75, 1);
      const passed = Math.max(0, -rect.top);
      const next = Math.min(1, Math.max(0, passed / total));
      setScrollProgress(next);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-white/8 pt-10 pb-16 lg:pt-14 lg:pb-20"
    >
      <div className="mx-auto max-w-[1280px] px-6">
        {/* 2-Column Balanced Split (items-stretch) */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Executive Typographic Hierarchy */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium tracking-wide text-[#00F0FF]">
              {PROFILE.subHeadline}
            </p>

            <h1
              className="mt-4 font-display font-bold tracking-tight text-white text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)', lineHeight: 1.08 }}
            >
              {PROFILE.heroHeadline}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300">
              {PROFILE.heroSummary}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-slate-400">
              <span>Senior GRC Associate · Transworld Associates</span>
              <span aria-hidden="true">/</span>
              <span>Islamabad, Pakistan</span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#command-center"
                className="btn-cyber-glow inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
              >
                <span>Explore My Impact</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-[#00F0FF]/50 hover:text-[#00F0FF] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
              >
                <span>LinkedIn Profile</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive 3D Fortress Viewport */}
          <div className="min-h-[400px] lg:col-span-6 lg:min-h-[480px]">
            <Hero3D scrollProgress={scrollProgress} />
          </div>
        </div>

        {/* Full-Width 4-Column Hard Metrics Strip below Hero Split */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {HARD_METRICS.map((metric) => (
            <div key={metric.id} className="hud-glass rounded-xl p-6">
              <div className="font-mono text-2xl font-semibold tracking-tight text-[#00F0FF] tabular-nums">
                {metric.value}
              </div>
              <div className="mt-2 font-display text-base font-semibold text-white">
                {metric.label}
              </div>
              <p className="mt-1.5 text-sm leading-snug text-slate-400">{metric.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
