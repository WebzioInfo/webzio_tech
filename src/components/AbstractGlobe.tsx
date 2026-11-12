"use client";

import React, {
  useRef,
  useMemo,
  useEffect,
  useState,
  MutableRefObject,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// Suppress known Three.js r184 Clock deprecation warning emitted by @react-three/fiber
if (typeof (THREE as any).setConsoleFunction === "function") {
  (THREE as any).setConsoleFunction((type: string, ...args: any[]) => {
    if (
      type === "warn" &&
      typeof args[0] === "string" &&
      args[0].includes("Clock: This module has been deprecated")
    ) {
      return;
    }
    if (type === "error") {
      console.error(...args);
    } else if (type === "warn") {
      console.warn(...args);
    } else {
      console.log(...args);
    }
  });
}

/* ─────────────────────────────────────────────────────────────
   GLOBAL INTELLIGENCE MATRIX — 3D GLOBE NAVIGATION SYSTEM
   
   Visual Benchmark (Matching Reference):
   - Large centered wireframe globe (42-48vw desktop).
   - Delicate, thin, low-density grid lines (30-40% fewer lines).
   - ONE CLEAN FRONT-FACING SERVICE LABEL visible at a time.
   - Smooth continuous auto-rotation with drag interaction.
   - Zero UI blocking & zero overflow.
   ───────────────────────────────────────────────────────────── */

const SERVICES = [
  { title: "WEB DEVELOPMENT", phi: 0.85, theta: -0.75 },
  { title: "AI SOLUTIONS", phi: 0.85, theta: 0.75 },
  { title: "E-COMMERCE", phi: 1.57, theta: 0.00 },
  { title: "ERP", phi: 2.25, theta: 0.80 },
  { title: "SEO", phi: 2.25, theta: -0.80 },
  { title: "CLOUD DEPLOYMENT", phi: 1.57, theta: 2.20 },
  { title: "AI AUTOMATIONS", phi: 1.57, theta: -2.20 },
];

// Pre-allocated vector instances for 60fps frame loop calculation
const _camPos = new THREE.Vector3();
const _worldPos = new THREE.Vector3();
const _normal = new THREE.Vector3();
const _camDir = new THREE.Vector3();
const _vProj = new THREE.Vector3();

function springLerp(
  current: number,
  target: number,
  velocity: { v: number },
  dt: number
): number {
  const stiffness = 14;
  const damping = 9.0;
  const mass = 4.0;
  const force = stiffness * (target - current);
  const damp = damping * velocity.v;
  velocity.v += ((force - damp) / mass) * dt;
  return current + velocity.v * dt;
}

function generateFibonacciSphere(count: number, radius: number): Float32Array {
  const positions = new Float32Array(count * 3);
  const gr = (1 + Math.sqrt(5)) / 2;
  for (let i = 0; i < count; i++) {
    const theta = (2 * Math.PI * i) / gr;
    const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
    const r = radius * (1 + (Math.random() - 0.5) * 0.003);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.cos(phi);
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  return positions;
}

interface GlobeSceneProps {
  mouseRef: MutableRefObject<{ x: number; y: number }>;
  isDraggingRef: MutableRefObject<boolean>;
  autoRotateRef: MutableRefObject<boolean>;
  manualRotRef: MutableRefObject<{ rx: number; ry: number }>;
  dragVelocityRef: MutableRefObject<{ rx: number; ry: number }>;
  labelDomRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
}

function GlobeScene({
  mouseRef,
  isDraggingRef,
  autoRotateRef,
  manualRotRef,
  dragVelocityRef,
  labelDomRefs,
}: GlobeSceneProps) {
  const globeRef = useRef<THREE.Group>(null);
  const nodeMeshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const { camera, gl, size } = useThree();

  useEffect(() => {
    const canvasEl = gl.domElement;
    const handleContextLost = (e: Event) => {
      e.preventDefault();
    };
    canvasEl.addEventListener("webglcontextlost", handleContextLost, false);
    return () => {
      canvasEl.removeEventListener("webglcontextlost", handleContextLost);
    };
  }, [gl]);

  const isDesktop = size.width >= 1024;
  const isTablet = size.width >= 768 && size.width < 1024;

  // Globe size target: ~42-48vw width on desktop (radius = 2.45)
  const radius = isDesktop ? 2.45 : isTablet ? 1.95 : 1.40;
  const particleCount = isDesktop || isTablet ? 600 : 350;

  const spring = useRef({
    rx: 0,
    ry: 0,
    vx: { v: 0 },
    vy: { v: 0 },
    mx: 0,
    my: 0,
    vmx: { v: 0 },
    vmy: { v: 0 },
  });

  // Smooth lerp state for individual label opacities
  const currentOpacities = useRef<number[]>(SERVICES.map(() => 0));

  const particlePositions = useMemo(
    () => generateFibonacciSphere(particleCount, radius),
    [particleCount, radius]
  );

  // 3D Spherical Positions for Services
  const servicePositions = useMemo(() => {
    return SERVICES.map((s) => {
      const x = radius * Math.sin(s.phi) * Math.cos(s.theta);
      const y = radius * Math.cos(s.phi);
      const z = radius * Math.sin(s.phi) * Math.sin(s.theta);
      return new THREE.Vector3(x, y, z);
    });
  }, [radius]);

  const servicePositionArrays = useMemo(() => {
    return servicePositions.map((p) => [p.x, p.y, p.z] as [number, number, number]);
  }, [servicePositions]);

  useFrame((state, delta) => {
    const globe = globeRef.current;
    if (!globe) return;

    const dt = Math.min(delta, 0.05);
    const s = spring.current;
    const mouse = mouseRef.current;

    // Continuous rotation physics (~0.14 - 0.18 rad/s)
    if (isDraggingRef.current) {
      s.rx = springLerp(s.rx, manualRotRef.current.rx, s.vx, dt);
      s.ry = springLerp(s.ry, manualRotRef.current.ry, s.vy, dt);
    } else {
      dragVelocityRef.current.rx *= 0.92;
      dragVelocityRef.current.ry *= 0.92;
      manualRotRef.current.rx += dragVelocityRef.current.rx;
      manualRotRef.current.ry += dragVelocityRef.current.ry;

      // Noticeable, elegant continuous auto-rotation speed (0.12 rad/sec)
      if (autoRotateRef.current) {
        manualRotRef.current.ry += 0.12 * dt;
      }

      // Gentle natural tilt wave
      const targetTilt = Math.sin(state.clock.elapsedTime * 0.2) * 0.04;
      manualRotRef.current.rx = THREE.MathUtils.lerp(
        manualRotRef.current.rx,
        targetTilt,
        dt * 1.2
      );

      s.rx = springLerp(s.rx, manualRotRef.current.rx, s.vx, dt);
      s.ry = springLerp(s.ry, manualRotRef.current.ry, s.vy, dt);
    }

    // Microscopic Mouse Parallax
    s.mx = springLerp(s.mx, mouse.y * 0.002, s.vmx, dt);
    s.my = springLerp(s.my, mouse.x * 0.002, s.vmy, dt);

    globe.rotation.set(s.rx + s.mx, s.ry + s.my, 0, "YXZ");
    _camPos.copy(camera.position);

    // ─────────────────────────────────────────────────────────────
    // ONE FRONT-MOST SERVICE LABEL SELECTION & 3D DOM PROJECTION
    // ─────────────────────────────────────────────────────────────
    const containerW = size.width;
    const containerH = size.height;

    let maxDot = -1;
    let frontIndex = -1;

    const serviceDots: number[] = [];
    const serviceScreens: { x: number; y: number }[] = [];

    servicePositions.forEach((pos, i) => {
      _worldPos.copy(pos).applyEuler(globe.rotation).add(globe.position);
      _normal.copy(_worldPos).sub(globe.position).normalize();
      _camDir.copy(_camPos).sub(_worldPos).normalize();

      const dot = _normal.dot(_camDir);
      serviceDots.push(dot);

      _vProj.copy(_worldPos).project(camera);
      const sx = (_vProj.x * 0.5 + 0.5) * containerW;
      const sy = (-_vProj.y * 0.5 + 0.5) * containerH;
      serviceScreens.push({ x: sx, y: sy });

      if (dot > maxDot) {
        maxDot = dot;
        frontIndex = i;
      }
    });

    // Update Node Mesh dots on 3D canvas
    servicePositions.forEach((_, i) => {
      const nodeMesh = nodeMeshRefs.current[i];
      if (nodeMesh && nodeMesh.material) {
        const mat = nodeMesh.material as THREE.Material;
        const isFront = i === frontIndex && maxDot > 0.35;
        const targetMatOpacity = isFront ? Math.min(1, (maxDot - 0.35) * 2.5) : 0.08;
        mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetMatOpacity, dt * 10);
      }
    });

    // SINGLE LABEL VISIBILITY RULE:
    // Only the front-most service label (`frontIndex` where `maxDot > 0.35`) fades in to 1.0 opacity.
    // All other labels fade out to 0.0 opacity.
    SERVICES.forEach((_, i) => {
      const dom = labelDomRefs.current[i];
      if (!dom) return;

      const isFront = i === frontIndex && maxDot > 0.35;
      const targetOpacity = isFront ? Math.min(1, Math.pow((maxDot - 0.35) / 0.55, 0.75)) : 0;

      // Smooth interpolation for elegant motion transitions
      const curOpacity = THREE.MathUtils.lerp(
        currentOpacities.current[i],
        targetOpacity,
        dt * 8
      );
      currentOpacities.current[i] = curOpacity;

      if (curOpacity <= 0.005) {
        dom.style.opacity = "0";
        dom.style.visibility = "hidden";
      } else {
        const { x, y } = serviceScreens[i];
        const dot = serviceDots[i];
        const scale = 0.92 + 0.08 * Math.max(0, dot);
        const zIndex = Math.round(100 + dot * 50);

        dom.style.visibility = "visible";
        dom.style.opacity = `${curOpacity.toFixed(3)}`;
        dom.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0px) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        dom.style.zIndex = `${zIndex}`;
      }
    });
  });

  return (
    <group ref={globeRef} position={[0, 0, 0]}>
      {/* ─── DELICATE LOW-DENSITY WIREFRAME SPHERE (14x10 Grid - 35% Fewer Lines) ─── */}
      <mesh renderOrder={1}>
        <sphereGeometry args={[radius, 14, 10]} />
        <meshBasicMaterial
          wireframe
          color="#2D151F"
          transparent
          opacity={0.075}
          depthWrite={false}
        />
      </mesh>

      {/* ─── SUBTLE PARTICLE CLOUD ─── */}
      <points renderOrder={2}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#2D151F"
          size={0.011}
          sizeAttenuation
          transparent
          opacity={0.15}
          depthWrite={false}
        />
      </points>

      {/* ─── TERRACOTTA NODE ACCENT DOTS ─── */}
      {servicePositionArrays.map((pos, i) => (
        <mesh
          key={`node-${i}`}
          ref={(el: THREE.Mesh | null) => {
            nodeMeshRefs.current[i] = el;
          }}
          position={pos}
          renderOrder={3}
        >
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshBasicMaterial
            color="#C0714A"
            transparent
            opacity={0.08}
            depthWrite={false}
          />
        </mesh>
      ))}

      <ambientLight intensity={0.2} color="#F4F3DC" />
    </group>
  );
}

interface AbstractGlobeProps {
  mouseRef: MutableRefObject<{ x: number; y: number }>;
  autoRotate: boolean;
}

const AbstractGlobe = React.memo(function AbstractGlobe({
  mouseRef,
  autoRotate,
}: AbstractGlobeProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const isDraggingRef = useRef(false);
  const autoRotateRef = useRef(autoRotate);
  const manualRotRef = useRef({ rx: 0, ry: 0 });
  const dragVelocityRef = useRef({ rx: 0, ry: 0 });
  const dragStartRef = useRef({ x: 0, y: 0, rx: 0, ry: 0 });

  const labelDomRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    setIsDragging(true);

    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      rx: manualRotRef.current.rx,
      ry: manualRotRef.current.ry,
    };
    dragVelocityRef.current = { rx: 0, ry: 0 };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;

    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;

    const nextRy = dragStartRef.current.ry + dx * 0.0045;
    const nextRx = THREE.MathUtils.clamp(
      dragStartRef.current.rx + dy * 0.0045,
      -1.2,
      1.2
    );

    dragVelocityRef.current.ry = nextRy - manualRotRef.current.ry;
    dragVelocityRef.current.rx = nextRx - manualRotRef.current.rx;

    manualRotRef.current.ry = nextRy;
    manualRotRef.current.rx = nextRx;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (isDraggingRef.current) {
      isDraggingRef.current = false;
      setIsDragging(false);
      try {
        (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
      } catch {
        // pointer release fallback
      }
    }
  };

  if (!isMounted) return null;

  return (
    <div
      className={`relative w-full h-full select-none transition-transform duration-500 ease-out ${
        isDragging ? "cursor-grabbing" : isHovered ? "cursor-grab scale-[1.005]" : "cursor-grab"
      }`}
      style={{ touchAction: "pan-y" }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        if (isDraggingRef.current) {
          isDraggingRef.current = false;
          setIsDragging(false);
        }
      }}
      aria-label="Interactive 3D Globe Capabilities Navigator"
    >
      {/* LAYER 1: 3D Canvas Visual Layer */}
      <div className="absolute inset-0 pointer-events-auto" style={{ zIndex: 10 }}>
        <Canvas
          dpr={[1, Math.min(typeof window !== "undefined" ? window.devicePixelRatio : 1, 2)]}
          camera={{ position: [0, 0, 10], fov: 36 }}
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: "high-performance",
            preserveDrawingBuffer: false,
          }}
          style={{ background: "transparent" }}
        >
          <GlobeScene
            mouseRef={mouseRef}
            isDraggingRef={isDraggingRef}
            autoRotateRef={autoRotateRef}
            manualRotRef={manualRotRef}
            dragVelocityRef={dragVelocityRef}
            labelDomRefs={labelDomRefs}
          />
        </Canvas>
      </div>

      {/* LAYER 2: 3D-Projected Single Front Label DOM Overlay Layer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 20 }}>
        {SERVICES.map((service, i) => (
          <div
            key={service.title}
            ref={(el) => {
              labelDomRefs.current[i] = el;
            }}
            className="absolute top-0 left-0 font-sans text-xs sm:text-sm md:text-base lg:text-[17px] font-semibold tracking-[0.12em] uppercase text-[#2D151F] whitespace-nowrap select-none flex items-center gap-2.5 drop-shadow-sm"
            style={{
              pointerEvents: "none",
              willChange: "transform, opacity",
              opacity: 0,
            }}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#C0714A] inline-block shrink-0" />
            <span>{service.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
});

export default AbstractGlobe;
