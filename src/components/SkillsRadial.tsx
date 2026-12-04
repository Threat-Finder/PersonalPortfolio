import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Line, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { CheckCircle2, Shield } from 'lucide-react';
import {
  CERTIFICATIONS,
  RADIAL_SKILLS,
  REFERENCES,
  RadialSkill,
  TOOLKIT_STACK,
} from '../data/portfolioData';

// Pre-allocated math helpers outside render loop (zero GC)
const _packetVec = new THREE.Vector3();
const _worldVec = new THREE.Vector3();

interface SatelliteDef {
  skill: RadialSkill;
  index: number;
  basePos: THREE.Vector3;
  curvePoints: THREE.Vector3[];
  curve: THREE.QuadraticBezierCurve3;
  phase: number;
}

function OrbitConstellationScene({
  selectedId,
  onSelect,
  reducedMotion,
  labelRefs,
  coreLabelRef,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
  reducedMotion: boolean;
  labelRefs: React.MutableRefObject<(HTMLButtonElement | null)[]>;
  coreLabelRef: React.RefObject<HTMLDivElement | null>;
}) {
  const { camera, size } = useThree();
  const constellationRef = useRef<THREE.Group>(null);
  const coreMeshRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const packetRef = useRef<THREE.Mesh>(null);
  const nodeGroupRefs = useRef<(THREE.Group | null)[]>([]);

  // Position 9 competencies in a true 3D tilted dual-ring spatial constellation
  const satellites = useMemo<SatelliteDef[]>(() => {
    const count = RADIAL_SKILLS.length;
    return RADIAL_SKILLS.map((skill, idx) => {
      const angle = (idx / count) * Math.PI * 2 - Math.PI / 2;
      const radius = idx % 2 === 0 ? 2.45 : 2.95;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const y = Math.sin(angle * 2 + idx) * 0.52;
      const basePos = new THREE.Vector3(x, y, z);

      const mid = basePos.clone().multiplyScalar(0.5);
      mid.y += idx % 2 === 0 ? 0.45 : -0.35;
      const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0, 0), mid, basePos);
      const curvePoints = curve.getPoints(22);

      return {
        skill,
        index: idx,
        basePos,
        curvePoints,
        curve,
        phase: idx * 0.72,
      };
    });
  }, []);

  const activeSat = useMemo(
    () => satellites.find((s) => s.skill.id === selectedId) || satellites[0],
    [satellites, selectedId]
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (constellationRef.current && !reducedMotion) {
      constellationRef.current.rotation.y += dt * 0.09;
    }
    if (coreMeshRef.current && !reducedMotion) {
      coreMeshRef.current.rotation.y -= dt * 0.45;
      coreMeshRef.current.rotation.x += dt * 0.18;
    }
    if (outerRingRef.current && !reducedMotion) {
      outerRingRef.current.rotation.z += dt * 0.2;
    }
    if (innerRingRef.current && !reducedMotion) {
      innerRingRef.current.rotation.z -= dt * 0.3;
    }

    // Project central GRC Core label to screen coords without nested React roots
    if (constellationRef.current && coreLabelRef.current) {
      constellationRef.current.getWorldPosition(_worldVec);
      _worldVec.project(camera);
      const cx = (_worldVec.x * 0.5 + 0.5) * size.width;
      const cy = (-_worldVec.y * 0.5 + 0.5) * size.height;
      coreLabelRef.current.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) translate(-50%, -50%)`;
      coreLabelRef.current.style.opacity = _worldVec.z < 1 ? '1' : '0';
    }

    // Gentle zero-gravity bobbing, active scaling, and 3D->2D DOM projection
    satellites.forEach((sat, i) => {
      const grp = nodeGroupRefs.current[i];
      if (!grp) return;
      const isSelected = sat.skill.id === selectedId;
      const bob = reducedMotion ? 0 : Math.sin(t * 1.4 + sat.phase) * 0.08;
      grp.position.set(sat.basePos.x, sat.basePos.y + bob, sat.basePos.z);
      const targetScale = isSelected ? 1.28 : 0.94;
      const nextScale = THREE.MathUtils.damp(grp.scale.x, targetScale, 7, dt);
      grp.scale.setScalar(nextScale);

      const btn = labelRefs.current[i];
      if (btn) {
        grp.getWorldPosition(_worldVec);
        _worldVec.y += 0.36;
        _worldVec.project(camera);
        const px = (_worldVec.x * 0.5 + 0.5) * size.width;
        const py = (-_worldVec.y * 0.5 + 0.5) * size.height;
        const inFront = _worldVec.z < 1;
        btn.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -50%)`;
        btn.style.zIndex = String(Math.max(1, Math.round((1 - _worldVec.z) * 100)));
        btn.style.opacity = inFront ? '1' : '0';
      }
    });

    // Data packet pulse traveling along active curve between GRC Core and Selected Competency
    if (packetRef.current && activeSat) {
      const u = reducedMotion ? 0.5 : (t * 0.65) % 1;
      activeSat.curve.getPoint(u, _packetVec);
      packetRef.current.position.copy(_packetVec);
    }
  });

  return (
    <group ref={constellationRef} rotation={[0.24, 0, 0]}>
      {/* Central GRC Governance Core */}
      <group>
        <mesh ref={coreMeshRef}>
          <icosahedronGeometry args={[0.64, 1]} />
          <meshPhysicalMaterial
            color="#0b1f3d"
            emissive="#00F0FF"
            emissiveIntensity={0.45}
            metalness={0.85}
            roughness={0.2}
            clearcoat={0.8}
          />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.84, 1]} />
          <meshStandardMaterial
            color="#00F0FF"
            emissive="#00F0FF"
            emissiveIntensity={0.65}
            wireframe
            transparent
            opacity={0.48}
          />
        </mesh>
      </group>

      {/* Tilted 3D Orbital Guide Rings */}
      <mesh ref={outerRingRef} rotation={[Math.PI / 2.2, 0.14, 0]}>
        <torusGeometry args={[2.95, 0.012, 8, 96]} />
        <meshStandardMaterial
          color="#2563eb"
          emissive="#38bdf8"
          emissiveIntensity={0.45}
          transparent
          opacity={0.55}
        />
      </mesh>
      <mesh ref={innerRingRef} rotation={[Math.PI / 1.85, -0.18, 0]}>
        <torusGeometry args={[2.45, 0.014, 8, 96]} />
        <meshStandardMaterial
          color="#00F0FF"
          emissive="#00F0FF"
          emissiveIntensity={0.55}
          transparent
          opacity={0.45}
        />
      </mesh>

      {/* Curved Vector Tethers & 9 Satellite Nodes */}
      {satellites.map((sat, i) => {
        const isSelected = sat.skill.id === selectedId;
        return (
          <group key={sat.skill.id}>
            <Line
              points={sat.curvePoints}
              color={isSelected ? '#00F0FF' : '#334155'}
              lineWidth={isSelected ? 2.4 : 1}
              transparent
              opacity={isSelected ? 0.95 : 0.45}
            />

            <group
              ref={(el) => {
                nodeGroupRefs.current[i] = el;
              }}
              position={[sat.basePos.x, sat.basePos.y, sat.basePos.z]}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(sat.skill.id);
              }}
            >
              <mesh>
                <octahedronGeometry args={[0.21, 0]} />
                <meshStandardMaterial
                  color={isSelected ? '#00F0FF' : '#1e293b'}
                  emissive={sat.skill.orbitColor}
                  emissiveIntensity={isSelected ? 1.15 : 0.38}
                  metalness={0.75}
                  roughness={0.22}
                />
              </mesh>

              {isSelected && (
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                  <torusGeometry args={[0.34, 0.018, 8, 32]} />
                  <meshStandardMaterial
                    color="#00F0FF"
                    emissive="#00F0FF"
                    emissiveIntensity={1}
                  />
                </mesh>
              )}
            </group>
          </group>
        );
      })}

      {/* Animated Data Packet along Selected Tether */}
      <mesh ref={packetRef}>
        <sphereGeometry args={[0.075, 12, 12]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#00F0FF"
          emissiveIntensity={1.6}
        />
      </mesh>
    </group>
  );
}

export default function SkillsRadial() {
  const [selectedId, setSelectedId] = useState<string>(RADIAL_SKILLS[0].id);
  const [reducedMotion, setReducedMotion] = useState(false);
  const labelRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const coreLabelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  const activeIndex = useMemo(
    () => Math.max(0, RADIAL_SKILLS.findIndex((s) => s.id === selectedId)),
    [selectedId]
  );

  const activeSkill: RadialSkill = RADIAL_SKILLS[activeIndex];

  return (
    <section
      id="skills-toolkit"
      className="relative border-b border-white/8 bg-[#050511] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#00F0FF]">
            03. Core Competencies & Security Stack
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
            3D Governance & Technical Orbit
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Drag to inspect the 3D GRC constellation or select any orbiting competency node to
            explore LinkedIn-verified deliverables, leadership scope, and enterprise tooling.
          </p>
        </div>

        {/* 3D Orbit Map + Detailed LinkedIn Competency Briefing */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Interactive 3D Spatial Orbit Canvas */}
          <div className="flex flex-col lg:col-span-7">
            <div className="relative h-[430px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#06091A] sm:h-[490px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,240,255,0.12),rgba(37,99,235,0.05)_48%,transparent_75%)]"
              />

              <Canvas
                dpr={[1, 1.75]}
                camera={{ position: [0, 2.35, 6.4], fov: 44 }}
                gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
              >
                <hemisphereLight args={['#bae6fd', '#050511', 0.7]} />
                <directionalLight position={[4, 6, 4]} intensity={1.6} color="#ffffff" />
                <directionalLight position={[-4, -3, -4]} intensity={1.2} color="#00F0FF" />

                <OrbitConstellationScene
                  selectedId={selectedId}
                  onSelect={setSelectedId}
                  reducedMotion={reducedMotion}
                  labelRefs={labelRefs}
                  coreLabelRef={coreLabelRef}
                />

                <OrbitControls
                  enableZoom={false}
                  enablePan={false}
                  enableDamping
                  dampingFactor={0.06}
                  rotateSpeed={0.65}
                />
              </Canvas>

              {/* Projected 3D->2D DOM Labels Overlay (zero nested createRoot) */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div
                  ref={coreLabelRef}
                  style={{ left: 0, top: 0 }}
                  className="pointer-events-none absolute select-none rounded-md border border-[#00F0FF]/50 bg-[#050816]/90 px-2.5 py-1 text-center font-mono text-[10px] font-semibold tracking-wider text-[#00F0FF] whitespace-nowrap shadow-[0_0_16px_rgba(0,240,255,0.3)]"
                >
                  GRC CORE
                </div>

                {RADIAL_SKILLS.map((skill, idx) => {
                  const isSelected = skill.id === selectedId;
                  return (
                    <button
                      key={skill.id}
                      ref={(el) => {
                        labelRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => setSelectedId(skill.id)}
                      onMouseEnter={() => setSelectedId(skill.id)}
                      style={{ left: 0, top: 0 }}
                      className={`pointer-events-auto absolute rounded-md border px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF] ${
                        isSelected
                          ? 'border-[#00F0FF] bg-[#071836]/95 text-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.45)]'
                          : 'border-white/15 bg-[#070C20]/90 text-slate-200 hover:border-[#00F0FF]/55 hover:text-white'
                      }`}
                    >
                      {skill.shortLabel}
                    </button>
                  );
                })}
              </div>

              <div className="pointer-events-none absolute inset-x-4 bottom-4 z-30 flex items-center justify-between rounded-lg border border-white/10 bg-[#080D22]/90 px-3.5 py-2 text-xs text-slate-300">
                <span>Drag to orbit 3D constellation · Click any node</span>
                <span className="font-mono text-[#00F0FF]">{activeSkill.shortLabel}</span>
              </div>
            </div>

            {/* Accessible Quick-Select Strip below 3D Map */}
            <div className="mt-4 flex flex-wrap gap-2">
              {RADIAL_SKILLS.map((skill) => {
                const isActive = skill.id === activeSkill.id;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => setSelectedId(skill.id)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? 'border-[#00F0FF] bg-[#00F0FF]/15 text-[#00F0FF]'
                        : 'border-white/10 bg-[#080D20] text-slate-300 hover:border-[#00F0FF]/40 hover:text-white'
                    }`}
                  >
                    {skill.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: LinkedIn-Detailed Competency Briefing Card */}
          <div className="lg:col-span-5">
            <div className="hud-glass flex h-full flex-col justify-between rounded-2xl p-7">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-xs text-[#00F0FF] tabular-nums">
                      0{activeIndex + 1}. {activeSkill.domain}
                    </span>
                    <div className="mt-1 text-xs text-slate-400">{activeSkill.roleTag}</div>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00F0FF]/30 bg-[#00F0FF]/10 text-[#00F0FF]">
                    <Shield className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl font-bold text-white">
                    {activeSkill.name}
                  </h3>
                  <span className="font-mono text-xs font-semibold text-[#00F0FF]">
                    {activeSkill.impactMetric}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {activeSkill.summary}
                </p>

                {/* Detailed LinkedIn Contributions */}
                <div className="mt-5 border-t border-white/8 pt-5">
                  <div className="text-xs font-semibold tracking-wide text-[#00F0FF]">
                    Key Responsibilities & Contributions
                  </div>
                  <ul className="mt-3 space-y-2.5">
                    {activeSkill.linkedinHighlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-snug text-slate-200"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#00F0FF]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {activeSkill.auditedUnits && activeSkill.auditedUnits.length > 0 && (
                  <div className="mt-5 border-t border-white/8 pt-4">
                    <div className="text-xs font-semibold tracking-wide text-[#00F0FF]">
                      Audited Departments & Technical Units
                    </div>
                    <p className="mt-2 font-mono text-xs leading-relaxed text-slate-300">
                      {activeSkill.auditedUnits.join(' · ')}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-6 space-y-4">
                <div className="rounded-xl border border-white/8 bg-white/[0.03] p-4">
                  <div className="text-xs font-semibold text-slate-400">Verified Proof Point</div>
                  <p className="mt-1 text-sm text-slate-200">{activeSkill.proofPoint}</p>
                </div>

                <div className="border-t border-white/8 pt-4 text-xs font-mono text-slate-400">
                  Operational Stack:{' '}
                  <span className="text-slate-200">{activeSkill.tools.join(' · ')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications, Technical Stack & References */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-white/8 pt-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="font-display text-xl font-semibold text-white">
              Verified Certifications
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="rounded-xl border border-white/8 bg-[#080D20] p-4 transition-colors hover:border-[#00F0FF]/30"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#00F0FF]"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="text-sm font-semibold text-white leading-snug">
                        {cert.title}
                      </div>
                      <div className="mt-1 text-xs text-slate-400">
                        {cert.issuer} · {cert.focus}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8 lg:col-span-5">
            <div>
              <h3 className="font-display text-xl font-semibold text-white">
                Enterprise Tooling & Platforms
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 font-mono">
                {TOOLKIT_STACK.join('  ·  ')}
              </p>
            </div>

            <div className="border-t border-white/8 pt-6">
              <h3 className="font-display text-xl font-semibold text-white">
                Executive References
              </h3>
              <div className="mt-4 space-y-3">
                {REFERENCES.map((ref) => (
                  <div
                    key={ref.name}
                    className="rounded-xl border border-white/8 bg-[#080D20] px-4 py-3"
                  >
                    <div className="text-sm font-semibold text-white">{ref.name}</div>
                    <div className="text-xs text-slate-400">
                      {ref.role} · {ref.organization}
                    </div>
                    <div className="mt-1 font-mono text-xs text-[#00F0FF]">{ref.contact}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
