import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import characterAvatarUrl from '../assets/images/cyber_character_avatar_1796368675338.jpg';
import { PROFILE } from '../data/portfolioData';

// Pre-allocated math helpers outside render loop (zero GC)
const _targetEuler = new THREE.Euler();
const _dummyObj = new THREE.Object3D();

function detectSoftwareGl(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

function StudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    return () => {
      scene.environment = null;
      envTarget.dispose();
      roomEnv.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  return null;
}

/**
 * Loads the generated 3D artificial character avatar image into an sRGB Three.js Texture
 * with high anisotropic filtering so the face and cyber-suit stay razor sharp in 3D space.
 */
function useCharacterAvatarTexture(src: string) {
  const { gl } = useThree();
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let mounted = true;
    const loader = new THREE.TextureLoader();
    let loadedTex: THREE.Texture | null = null;

    loader.load(
      src,
      (tex) => {
        if (!mounted) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
        tex.needsUpdate = true;
        loadedTex = tex;
        setTexture(tex);
      },
      undefined,
      () => {
        if (mounted) setTexture(null);
      }
    );

    return () => {
      mounted = false;
      loadedTex?.dispose();
    };
  }, [src, gl]);

  return texture;
}

interface FortressMeshProps {
  scrollProgress: number;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}

function FortressAssembly({ scrollProgress, pointerRef, reducedMotion }: FortressMeshProps) {
  const rootGroupRef = useRef<THREE.Group>(null);
  const characterRigRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const armorLeftRef = useRef<THREE.Mesh>(null);
  const armorRightRef = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<THREE.InstancedMesh>(null);

  const avatarTexture = useCharacterAvatarTexture(characterAvatarUrl);

  // Rounded-corner 3D bevel frame around the artificial character portrait
  const portraitFrameGeo = useMemo(() => {
    const w = 1.18;
    const h = 1.18;
    const r = 0.16;
    const outer = new THREE.Shape();
    outer.moveTo(-w + r, -h);
    outer.lineTo(w - r, -h);
    outer.quadraticCurveTo(w, -h, w, -h + r);
    outer.lineTo(w, h - r);
    outer.quadraticCurveTo(w, h, w - r, h);
    outer.lineTo(-w + r, h);
    outer.quadraticCurveTo(-w, h, -w, h - r);
    outer.lineTo(-w, -h + r);
    outer.quadraticCurveTo(-w, -h, -w + r, -h);

    const iw = 1.07;
    const ih = 1.07;
    const ir = 0.11;
    const hole = new THREE.Path();
    hole.moveTo(-iw + ir, -ih);
    hole.lineTo(iw - ir, -ih);
    hole.quadraticCurveTo(iw, -ih, iw, -ih + ir);
    hole.lineTo(iw, ih - ir);
    hole.quadraticCurveTo(iw, ih, iw - ir, ih);
    hole.lineTo(-iw + ir, ih);
    hole.quadraticCurveTo(-iw, ih, -iw, ih - ir);
    hole.lineTo(-iw, -ih + ir);
    hole.quadraticCurveTo(-iw, -ih, -iw + ir, -ih);
    outer.holes.push(hole);

    const geo = new THREE.ExtrudeGeometry(outer, {
      depth: 0.1,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 2,
    });
    geo.center();
    return geo;
  }, []);

  // Armor wing plate geometry
  const wingGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0.58);
    shape.lineTo(0.28, 0.36);
    shape.lineTo(0.22, -0.58);
    shape.lineTo(0, -0.74);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.07,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.018,
      bevelSegments: 2,
    });
    geo.center();
    return geo;
  }, []);

  // Outer perimeter data nodes
  const nodeData = useMemo(() => {
    const count = 14;
    const positions: { base: THREE.Vector3; speed: number; phase: number; scale: number }[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const r = 2.25 + (i % 3) * 0.16;
      positions.push({
        base: new THREE.Vector3(Math.cos(theta) * radiusAtY * r, y * r, Math.sin(theta) * radiusAtY * r),
        speed: 0.35 + (i % 4) * 0.12,
        phase: i * 0.7,
        scale: 0.8 + (i % 3) * 0.16,
      });
    }
    return positions;
  }, []);

  const tetherGeometry = useMemo(() => {
    const pts: number[] = [];
    for (let i = 0; i < nodeData.length; i++) {
      const p = nodeData[i].base;
      pts.push(0, 0, -0.35, p.x, p.y, p.z);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    return geo;
  }, [nodeData]);

  useEffect(() => {
    return () => {
      portraitFrameGeo.dispose();
      wingGeo.dispose();
      tetherGeometry.dispose();
    };
  }, [portraitFrameGeo, wingGeo, tetherGeometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const lock = THREE.MathUtils.clamp(scrollProgress, 0, 1);

    // Outer orbital fortress gentle parallax
    if (rootGroupRef.current) {
      const targetRotY = pointerRef.current.x * 0.18;
      const targetRotX = -pointerRef.current.y * 0.12;
      _targetEuler.set(targetRotX, targetRotY, 0);
      rootGroupRef.current.rotation.x = THREE.MathUtils.damp(
        rootGroupRef.current.rotation.x,
        _targetEuler.x,
        4.5,
        dt
      );
      rootGroupRef.current.rotation.y = THREE.MathUtils.damp(
        rootGroupRef.current.rotation.y,
        _targetEuler.y,
        4.5,
        dt
      );
    }

    // 3D Artificial Character Rig actively moves and turns toward the mouse cursor
    if (characterRigRef.current) {
      const charYaw = pointerRef.current.x * 0.42 + (reducedMotion ? 0 : Math.sin(t * 1.1) * 0.04);
      const charPitch = -pointerRef.current.y * 0.28;
      const charBob = reducedMotion ? 0 : Math.sin(t * 1.8) * 0.05;
      const charShiftX = pointerRef.current.x * 0.22;
      const charShiftY = pointerRef.current.y * 0.14 + charBob;

      characterRigRef.current.rotation.y = THREE.MathUtils.damp(
        characterRigRef.current.rotation.y,
        charYaw,
        7.5,
        dt
      );
      characterRigRef.current.rotation.x = THREE.MathUtils.damp(
        characterRigRef.current.rotation.x,
        charPitch,
        7.5,
        dt
      );
      characterRigRef.current.position.x = THREE.MathUtils.damp(
        characterRigRef.current.position.x,
        charShiftX,
        6.5,
        dt
      );
      characterRigRef.current.position.y = THREE.MathUtils.damp(
        characterRigRef.current.position.y,
        charShiftY,
        6.5,
        dt
      );
    }

    // Scroll-lock armor wings
    if (armorLeftRef.current && armorRightRef.current) {
      const spread = THREE.MathUtils.lerp(0.28, 0.02, lock);
      armorLeftRef.current.position.x = THREE.MathUtils.damp(
        armorLeftRef.current.position.x,
        -1.52 - spread,
        6,
        dt
      );
      armorRightRef.current.position.x = THREE.MathUtils.damp(
        armorRightRef.current.position.x,
        1.52 + spread,
        6,
        dt
      );
    }

    // Dual gyroscopic orbital rings behind/around the character
    if (ringARef.current && ringBRef.current) {
      const targetTiltA = THREE.MathUtils.lerp(Math.PI / 3.2, Math.PI / 2, lock);
      const targetTiltB = THREE.MathUtils.lerp(-Math.PI / 4, 0, lock);
      ringARef.current.rotation.x = THREE.MathUtils.damp(ringARef.current.rotation.x, targetTiltA, 5, dt);
      ringBRef.current.rotation.y = THREE.MathUtils.damp(ringBRef.current.rotation.y, targetTiltB, 5, dt);
      if (!reducedMotion) {
        ringARef.current.rotation.z += dt * 0.28;
        ringBRef.current.rotation.z -= dt * 0.22;
      }
    }

    if (nodesRef.current) {
      const contraction = THREE.MathUtils.lerp(1.0, 0.86, lock);
      for (let i = 0; i < nodeData.length; i++) {
        const nd = nodeData[i];
        const bob = reducedMotion ? 0 : Math.sin(t * nd.speed + nd.phase) * 0.08;
        _dummyObj.position.set(
          nd.base.x * contraction,
          nd.base.y * contraction + bob,
          nd.base.z * contraction - 0.25
        );
        _dummyObj.rotation.set(t * 0.4 + nd.phase, t * 0.5, 0);
        _dummyObj.scale.setScalar(nd.scale);
        _dummyObj.updateMatrix();
        nodesRef.current.setMatrixAt(i, _dummyObj.matrix);
      }
      nodesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={rootGroupRef} position={[0, 0, 0]}>
      {/* Central 3D Mouse-Tracking Artificial Character Rig */}
      <group ref={characterRigRef} position={[0, 0, 0.22]}>
        {/* Sculpted Dark Titanium Backing Plate */}
        <mesh position={[0, 0, -0.05]}>
          <boxGeometry args={[2.18, 2.18, 0.08]} />
          <meshStandardMaterial
            color="#070d20"
            metalness={0.85}
            roughness={0.28}
          />
        </mesh>

        {/* Beveled Metallic Cyber-Teal Perimeter Bezel */}
        <mesh geometry={portraitFrameGeo} position={[0, 0, 0]}>
          <meshPhysicalMaterial
            color="#0f172a"
            metalness={0.9}
            roughness={0.2}
            clearcoat={0.85}
            emissive="#00F0FF"
            emissiveIntensity={0.22}
          />
        </mesh>

        {/* Front Artificial Character Plane (unwashed, true-color sRGB rendering) */}
        <mesh position={[0, 0, 0.025]} key={avatarTexture ? 'avatar-front-loaded' : 'avatar-front-wait'}>
          <planeGeometry args={[2.12, 2.12]} />
          {avatarTexture ? (
            <meshBasicMaterial map={avatarTexture} toneMapped={false} />
          ) : (
            <meshBasicMaterial color="#071127" />
          )}
        </mesh>

        {/* Back Character Plane (visible if user drags OrbitControls 180°) */}
        <mesh
          position={[0, 0, -0.095]}
          rotation={[0, Math.PI, 0]}
          key={avatarTexture ? 'avatar-back-loaded' : 'avatar-back-wait'}
        >
          <planeGeometry args={[2.12, 2.12]} />
          {avatarTexture ? (
            <meshBasicMaterial map={avatarTexture} toneMapped={false} />
          ) : (
            <meshBasicMaterial color="#071127" />
          )}
        </mesh>
      </group>

      {/* Left/Right Locking Armor Flanks */}
      <mesh
        ref={armorLeftRef}
        geometry={wingGeo}
        position={[-1.65, 0, -0.1]}
        rotation={[0, 0.26, 0]}
      >
        <meshStandardMaterial
          color="#1e293b"
          metalness={0.88}
          roughness={0.28}
          emissive="#00F0FF"
          emissiveIntensity={0.18}
        />
      </mesh>

      <mesh
        ref={armorRightRef}
        geometry={wingGeo}
        position={[1.65, 0, -0.1]}
        rotation={[0, Math.PI - 0.26, 0]}
      >
        <meshStandardMaterial
          color="#1e293b"
          metalness={0.88}
          roughness={0.28}
          emissive="#00F0FF"
          emissiveIntensity={0.18}
        />
      </mesh>

      {/* Gyroscopic Telemetry Rings Orbiting Around the Character */}
      <mesh ref={ringARef} position={[0, 0, -0.2]} rotation={[Math.PI / 3.2, 0.25, 0]}>
        <torusGeometry args={[1.9, 0.022, 16, 72]} />
        <meshStandardMaterial
          color="#00F0FF"
          emissive="#00F0FF"
          emissiveIntensity={0.85}
          metalness={0.85}
          roughness={0.18}
        />
      </mesh>

      <mesh ref={ringBRef} position={[0, 0, -0.2]} rotation={[-Math.PI / 4, -0.35, 0.25]}>
        <torusGeometry args={[2.12, 0.016, 12, 72]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#2563eb"
          emissiveIntensity={0.6}
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* Data Node Network (InstancedMesh + Radial Tethers) */}
      <instancedMesh ref={nodesRef} args={[undefined, undefined, 14]} frustumCulled={false}>
        <octahedronGeometry args={[0.072, 0]} />
        <meshStandardMaterial
          color="#e0f2fe"
          emissive="#00F0FF"
          emissiveIntensity={0.95}
          metalness={0.4}
          roughness={0.2}
        />
      </instancedMesh>

      <lineSegments geometry={tetherGeometry}>
        <lineBasicMaterial color="#00F0FF" transparent opacity={0.14} />
      </lineSegments>
    </group>
  );
}

interface Hero3DProps {
  scrollProgress: number;
}

export default function Hero3D({ scrollProgress }: Hero3DProps) {
  const [contextLost, setContextLost] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });
  const isSoftwareGl = useMemo(() => detectSoftwareGl(), []);

  useEffect(() => {
    const checkEnv = () => {
      setIsMobile(window.innerWidth < 768);
      setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    };
    checkEnv();
    window.addEventListener('resize', checkEnv);
    return () => window.removeEventListener('resize', checkEnv);
  }, []);

  useEffect(() => {
    const handleGlobalMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
      pointerRef.current.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerRef.current.y = THREE.MathUtils.clamp(ny, -1, 1);
    };
    window.addEventListener('pointermove', handleGlobalMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleGlobalMove);
  }, []);

  if (contextLost) {
    return (
      <div className="relative flex h-full min-h-[380px] w-full flex-col items-center justify-center rounded-2xl border border-[#00F0FF]/25 bg-[#080D22] p-8 text-center">
        <img
          src={characterAvatarUrl}
          alt={PROFILE.name}
          className="mb-4 h-44 w-44 rounded-2xl border border-[#00F0FF]/50 object-cover"
        />
        <p className="font-display text-lg font-semibold text-white">{PROFILE.name}</p>
        <p className="mt-1 text-sm text-slate-400">ISO/IEC 27001 · PTA CTDISR · Enterprise GRC</p>
      </div>
    );
  }

  return (
    <div
      className="relative h-full min-h-[400px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#06091A]"
      aria-label="Interactive 3D character avatar inside digital fortress shield"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(0,240,255,0.14),rgba(37,99,235,0.06)_42%,transparent_72%)]"
      />

      <Canvas
        dpr={isSoftwareGl ? 1 : isMobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0.08, 5.1], fov: 44 }}
        gl={{
          antialias: !isSoftwareGl,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.08;
          const canvas = gl.domElement;
          canvas.addEventListener('webglcontextlost', (ev) => {
            ev.preventDefault();
            setContextLost(true);
          });
          canvas.addEventListener('webglcontextrestored', () => {
            setContextLost(false);
          });
        }}
      >
        <StudioEnvironment />
        <hemisphereLight args={['#bae6fd', '#050511', 0.7]} />
        <directionalLight position={[4, 5, 4]} intensity={1.7} color="#fff7ed" />
        <directionalLight position={[-4, -3, -4]} intensity={1.3} color="#00F0FF" />

        <FortressAssembly
          scrollProgress={scrollProgress}
          pointerRef={pointerRef}
          reducedMotion={reducedMotion}
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping={!isSoftwareGl}
          dampingFactor={0.06}
          rotateSpeed={0.7}
        />
      </Canvas>

      <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between rounded-lg border border-white/10 bg-[#080D22]/90 px-3.5 py-2 text-xs text-slate-300">
        <span>Move mouse to track character · Drag to orbit</span>
        <span className="font-mono tabular-nums text-[#00F0FF]">
          Lock: {Math.round(scrollProgress * 100)}%
        </span>
      </div>
    </div>
  );
}
