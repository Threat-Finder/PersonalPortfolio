import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial } from '@react-three/drei';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import { CheckCircle2, ChevronDown, Users, Globe2 } from 'lucide-react';
import { AWARENESS_EVENTS, AwarenessEvent } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function YearOrbMesh({ active, hovered }: { active: boolean; hovered: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const speed = active || hovered ? 1.15 : 0.45;
    if (groupRef.current) {
      groupRef.current.rotation.y += dt * speed;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= dt * speed * 0.8;
    }
    const targetScale = active ? 1.12 : hovered ? 1.06 : 1.0;
    if (groupRef.current) {
      const s = THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 6, dt);
      groupRef.current.scale.setScalar(s);
    }
    void state;
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <icosahedronGeometry args={[0.92, 3]} />
        <MeshDistortMaterial
          color={active ? '#00F0FF' : '#38bdf8'}
          emissive={active ? '#0284c7' : '#1d4ed8'}
          emissiveIntensity={active ? 0.85 : 0.45}
          roughness={0.2}
          metalness={0.5}
          distort={active ? 0.28 : 0.16}
          speed={active ? 2.2 : 1.2}
        />
      </mesh>
      <mesh ref={ringRef} rotation={[Math.PI / 3, 0.35, 0]}>
        <torusGeometry args={[1.32, 0.045, 12, 48]} />
        <meshStandardMaterial
          color="#00F0FF"
          emissive="#00F0FF"
          emissiveIntensity={active ? 1.0 : 0.45}
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

function Sphere3DNode({
  year,
  active,
  onClick,
}: {
  year: string;
  active: boolean;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-expanded={active}
      aria-label={`Toggle ${year} PTA Cyber Security Awareness Week details`}
      className={`group relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF] ${
        active
          ? 'border-[#00F0FF] bg-[#07152B] shadow-[0_0_28px_rgba(0,240,255,0.38)]'
          : 'border-white/15 bg-[#070B1D] hover:border-[#00F0FF]/55'
      }`}
    >
      <div className="pointer-events-none absolute inset-1 overflow-hidden rounded-full">
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 3.6], fov: 42 }} gl={{ alpha: true }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[3, 3, 3]} intensity={1.5} color="#ffffff" />
          <directionalLight position={[-3, -2, -2]} intensity={1} color="#00F0FF" />
          <YearOrbMesh active={active} hovered={hovered} />
        </Canvas>
      </div>
      <span className="relative z-10 rounded bg-[#050511]/85 px-2 py-0.5 font-mono text-sm font-semibold text-white tabular-nums">
        {year}
      </span>
    </button>
  );
}

function EventBriefingVisual({ event }: { event: AwarenessEvent }) {
  if (event.visualType === 'employees') {
    return (
      <div className="rounded-xl border border-white/10 bg-[#060B1E] p-5">
        <div className="flex items-center justify-between text-xs font-mono text-slate-400">
          <span>KnowBe4 Campaign Telemetry</span>
          <span className="text-[#00F0FF] tabular-nums">18% → 10% Click Rate</span>
        </div>
        <svg viewBox="0 0 360 130" className="mt-4 w-full" aria-hidden="true">
          <defs>
            <linearGradient id="empAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#00F0FF" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          {/* Subtle baseline grid */}
          <line x1="24" y1="24" x2="340" y2="24" stroke="rgba(255,255,255,0.06)" />
          <line x1="24" y1="62" x2="340" y2="62" stroke="rgba(255,255,255,0.06)" />
          <line x1="24" y1="100" x2="340" y2="100" stroke="rgba(255,255,255,0.08)" />
          <path
            d="M 28 32 C 90 36, 130 56, 185 68 C 240 80, 290 88, 336 93 L 336 100 L 28 100 Z"
            fill="url(#empAreaGrad)"
          />
          <path
            d="M 28 32 C 90 36, 130 56, 185 68 C 240 80, 290 88, 336 93"
            fill="none"
            stroke="#00F0FF"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="28" cy="32" r="4" fill="#38bdf8" />
          <circle cx="185" cy="68" r="4" fill="#00F0FF" />
          <circle cx="336" cy="93" r="4.5" fill="#00F0FF" />
          <text x="28" y="118" fill="#94a3b8" fontSize="10" fontFamily="monospace">
            Baseline (18%)
          </text>
          <text x="155" y="118" fill="#94a3b8" fontSize="10" fontFamily="monospace">
            Workshops
          </text>
          <text x="268" y="118" fill="#00F0FF" fontSize="10" fontFamily="monospace">
            Post (10%)
          </text>
        </svg>
        <div className="mt-3 flex items-center gap-2 text-xs text-slate-300">
          <Users className="h-4 w-4 text-[#00F0FF]" aria-hidden="true" />
          <span>800+ Corporate Employees Trained & Assessed</span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-white/10 bg-[#060B1E] p-5">
      <div className="flex items-center justify-between text-xs font-mono text-slate-400">
        <span>Ecosystem Reach Architecture</span>
        <span className="text-[#00F0FF] tabular-nums">1,200+ Total Reach</span>
      </div>
      <svg viewBox="0 0 360 130" className="mt-4 w-full" aria-hidden="true">
        {/* Central Core Node */}
        <circle cx="64" cy="65" r="22" fill="rgba(0,240,255,0.12)" stroke="#00F0FF" strokeWidth="1.5" />
        <text x="64" y="69" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="600">
          GRC Hub
        </text>

        {/* Connecting conduits */}
        <path d="M 86 65 C 145 65, 165 26, 224 26" fill="none" stroke="#00F0FF" strokeOpacity="0.65" strokeWidth="1.8" />
        <path d="M 86 65 L 224 65" fill="none" stroke="#38bdf8" strokeOpacity="0.65" strokeWidth="1.8" />
        <path d="M 86 65 C 145 65, 165 104, 224 104" fill="none" stroke="#2563eb" strokeOpacity="0.85" strokeWidth="1.8" />

        {/* Target Nodes */}
        <rect x="224" y="12" width="118" height="28" rx="6" fill="#0B1633" stroke="rgba(0,240,255,0.35)" />
        <text x="283" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="10.5">
          Enterprise Customers
        </text>

        <rect x="224" y="51" width="118" height="28" rx="6" fill="#0B1633" stroke="rgba(56,189,248,0.35)" />
        <text x="283" y="69" textAnchor="middle" fill="#e2e8f0" fontSize="10.5">
          Telecom Subscribers
        </text>

        <rect x="224" y="90" width="118" height="28" rx="6" fill="#0B1633" stroke="rgba(37,99,235,0.45)" />
        <text x="283" y="108" textAnchor="middle" fill="#e2e8f0" fontSize="10.5">
          External Partners
        </text>
      </svg>
      <div className="mt-3 flex items-center gap-2 text-xs text-slate-300">
        <Globe2 className="h-4 w-4 text-[#00F0FF]" aria-hidden="true" />
        <span>1,200+ Employees, Customers, Subscribers & Partners</span>
      </div>
    </div>
  );
}

export default function AwarenessTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const linePathRef = useRef<SVGPathElement>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'awareness-2025': true,
    'awareness-2026': true,
  });

  useEffect(() => {
    const pathEl = linePathRef.current;
    if (!pathEl) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const length = pathEl.getTotalLength();
    gsap.set(pathEl, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });

    const ctx = gsap.context(() => {
      gsap.to(pathEl, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 65%',
          end: 'bottom 75%',
          scrub: 0.6,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggleEvent = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="awareness-timeline"
      ref={sectionRef}
      className="relative border-b border-white/8 bg-[#050511] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#00F0FF]">
            02. PTA Cyber Security Awareness Week
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
            Scaling Security Culture Across 2025 & 2026
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Select any 3D milestone sphere to inspect the awareness program strategy, human-risk
            reduction metrics, and stakeholder outreach from employees to external partners.
          </p>
        </div>

        {/* Vertical Timeline with GSAP ScrollTrigger SVG Spine */}
        <div className="relative mt-14">
          {/* Animated vertical line spine (positioned through left sphere centers on desktop) */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute top-12 left-12 hidden h-[calc(100%-6rem)] w-4 -translate-x-1/2 md:block"
            preserveAspectRatio="none"
            viewBox="0 0 16 600"
          >
            <line
              x1="8"
              y1="0"
              x2="8"
              y2="600"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="2"
            />
            <path
              ref={linePathRef}
              d="M 8 0 L 8 600"
              stroke="#00F0FF"
              strokeWidth="2.5"
              fill="none"
            />
          </svg>

          <div className="space-y-10">
            {AWARENESS_EVENTS.map((event) => {
              const isOpen = !!expandedIds[event.id];
              return (
                <div
                  key={event.id}
                  className="relative flex flex-col gap-6 md:flex-row md:items-start md:gap-10"
                >
                  {/* 3D Interactive Sphere Node */}
                  <div className="relative z-10 flex items-center gap-4">
                    <Sphere3DNode
                      year={event.year}
                      active={isOpen}
                      onClick={() => toggleEvent(event.id)}
                    />
                    <div className="md:hidden">
                      <span className="font-mono text-xs text-[#00F0FF]">{event.year} Milestone</span>
                      <p className="text-xs text-slate-400">{event.organization}</p>
                    </div>
                  </div>

                  {/* Frosted Glass Detail Card */}
                  <div className="hud-glass flex-1 rounded-2xl p-6 sm:p-8">
                    <button
                      type="button"
                      onClick={() => toggleEvent(event.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF] rounded"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
                          <span className="text-[#00F0FF] tabular-nums">{event.year} Program</span>
                          <span aria-hidden="true">·</span>
                          <span>{event.scaleMetric}</span>
                        </div>
                        <h3 className="mt-2 font-display text-xl font-semibold text-white sm:text-2xl">
                          {event.headline}
                        </h3>
                        <p className="mt-1 text-sm text-slate-400">{event.organization}</p>
                      </div>

                      <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:border-[#00F0FF]/40 hover:text-[#00F0FF]">
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#00F0FF]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-white/8 pt-6 lg:grid-cols-12">
                            <div className="lg:col-span-7">
                              <p className="text-sm leading-relaxed text-slate-300">
                                {event.summary}
                              </p>

                              <ul className="mt-5 space-y-2.5">
                                {event.keyHighlights.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2.5 text-sm text-slate-200"
                                  >
                                    <CheckCircle2
                                      className="mt-0.5 h-4 w-4 shrink-0 text-[#00F0FF]"
                                      aria-hidden="true"
                                    />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>

                              <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/8 pt-4">
                                {event.metrics.map((m) => (
                                  <div key={m.label}>
                                    <div className="font-mono text-base font-semibold text-[#00F0FF] tabular-nums">
                                      {m.value}
                                    </div>
                                    <div className="mt-0.5 text-xs text-slate-400">{m.label}</div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div className="lg:col-span-5">
                              <EventBriefingVisual event={event} />
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
