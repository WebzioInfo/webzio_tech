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

/* ─────────────────────────────────────────────────────────────
   GLOBAL INTELLIGENCE MATRIX — SYNCHRONIZED 3D SPATIAL SYSTEM
   
   Visual Refinement Architecture:
   - Hierarchy: 1. WEB SOLUTIONS -> 2. Service Labels -> 3. Supporting Wireframe
   - Reduced wireframe density (18x12 grid) for a clean, elegant visual stage
   - 20–30% larger service label typography for enhanced readability
   - 3D-to-2D camera projection into DOM Overlay Layer (z-index 20)
   - Soft depth model: Front = 1.0 opacity / scale 1.0; Rear MINIMUM 0.30 opacity
   ───────────────────────────────────────────────────────────── */

const SERVICES = [
  { title: "WEB DEVELOPMENT", phi: 0.700, theta: -0.800 }, // Upper-left perimeter
  { title: "AI SOLUTIONS", phi: 0.700, theta: 0.800 }, // Upper-right perimeter
  { title: "E-COMMERCE", phi: 1.571, theta: 1.850 }, // Mid-right perimeter
  { title: "ERP", phi: 2.300, theta: 0.900 }, // Lower-right perimeter
  { title: "SEO", phi: 2.300, theta: -0.900 }, // Lower-left perimeter
  { title: "CLOUD DEPLOYMENT", phi: 1.571, theta: -1.850 }, // Mid-left perimeter
  { title: "AI AUTOMATIONS", phi: 2.600, theta: 0.000 }, // Bottom-center perimeter
];

// Pre-allocated static vectors for 60fps calculations
const _camPos = new THREE.Vector3();
const _worldPos = new THREE.Vector3();
const _normal = new THREE.Vector3();
const _camDir = new THREE.Vector3();
const _vTitle = new THREE.Vector3();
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
    const r = radius * (1 + (Math.random() - 0.5) * 0.005);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.cos(phi);
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  return positions;
}

interface GlobeSceneProps {
  activeIndexRef: MutableRefObject<number>;
  mouseRef: MutableRefObject<{ x: number; y: number }>;
  isDraggingRef: MutableRefObject<boolean>;
  manualRotRef: MutableRefObject<{ rx: number; ry: number }>;
  dragVelocityRef: MutableRefObject<{ rx: number; ry: number }>;
  titleDomRef: React.RefObject<HTMLDivElement | null>;
  labelDomRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
}

function GlobeScene({
  activeIndexRef,
  mouseRef,
  isDraggingRef,
  manualRotRef,
  dragVelocityRef,
  titleDomRef,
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
  const isSmallMobile = size.width < 420;

  // Refined Globe Radius for 40-45vw Desktop Proportion and Clean Breathing Room
  const radius = isDesktop ? 2.65 : isTablet ? 2.25 : isSmallMobile ? 1.25 : 1.40;
  // Lighter Particle Cloud Density
  const particleCount = isDesktop || isTablet ? 1800 : 900;

  const spring = useRef({
    rx: 0, ry: 0,
    vx: { v: 0 }, vy: { v: 0 },
    mx: 0, my: 0,
    vmx: { v: 0 }, vmy: { v: 0 },
  });

  const particlePositions = useMemo(
    () => generateFibonacciSphere(particleCount, radius),
    [particleCount, radius]
  );

  // 3D Spherical Service Positions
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

  // Arc connections (Light Accent Lines)
  const arcObjects = useMemo(() => {
    const connections = [
      [0, 1], [1, 3], [3, 5], [5, 6], [6, 4], [4, 2], [2, 0], [0, 6],
    ];
    return connections.map(([a, b]) => {
      const p1 = servicePositions[a].clone().normalize();
      const p2 = servicePositions[b].clone().normalize();
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 48; i++) {
        const t = i / 48;
        const pt = new THREE.Vector3().lerpVectors(p1, p2, t);
        pt.normalize().multiplyScalar(
          radius * (1 + 0.07 * Math.sin(Math.PI * t))
        );
        pts.push(pt);
      }
      const geom = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: "#2D151F",
        transparent: true,
        opacity: 0.10,
        depthWrite: false,
      });
      const line = new THREE.Line(geom, mat);
      line.renderOrder = 3;
      return line;
    });
  }, [servicePositions, radius]);

  useEffect(() => {
    return () => {
      arcObjects.forEach((line) => {
        line.geometry.dispose();
        if (Array.isArray(line.material)) {
          line.material.forEach((m) => m.dispose());
        } else {
          line.material.dispose();
        }
      });
    };
  }, [arcObjects]);

  useFrame((state, delta) => {
    const globe = globeRef.current;
    if (!globe) return;
    const dt = Math.min(delta, 0.05);
    const s = spring.current;
    const mouse = mouseRef.current;

    // Unified 3D Rotation Physics
    if (isDraggingRef.current) {
      s.rx = springLerp(s.rx, manualRotRef.current.rx, s.vx, dt);
      s.ry = springLerp(s.ry, manualRotRef.current.ry, s.vy, dt);
    } else {
      dragVelocityRef.current.rx *= 0.90;
      dragVelocityRef.current.ry *= 0.90;
      manualRotRef.current.rx += dragVelocityRef.current.rx;
      manualRotRef.current.ry += dragVelocityRef.current.ry;

      // Continuous Slow Auto-Rotation (Always Active)
      manualRotRef.current.ry += 0.0018 * dt;

      // Subtle Wave Tilt
      const targetTilt = Math.sin(state.clock.elapsedTime * 0.3) * 0.07;
      manualRotRef.current.rx = THREE.MathUtils.lerp(manualRotRef.current.rx, targetTilt, dt * 1.5);

      s.rx = springLerp(s.rx, manualRotRef.current.rx, s.vx, dt);
      s.ry = springLerp(s.ry, manualRotRef.current.ry, s.vy, dt);
    }

    // Microscopic Mouse Parallax
    s.mx = springLerp(s.mx, mouse.y * 0.004, s.vmx, dt);
    s.my = springLerp(s.my, mouse.x * 0.004, s.vmy, dt);

    // Apply shared 3D rotation matrix to Globe
    globe.rotation.set(
      s.rx + s.mx,
      s.ry + s.my,
      0,
      "YXZ"
    );

    _camPos.copy(camera.position);

    // ─────────────────────────────────────────────────────────────
    // 3D PROJECTION TO 2D OVERLAY (WEB SOLUTIONS & 7 SERVICES)
    // ─────────────────────────────────────────────────────────────
    const containerW = size.width;
    const containerH = size.height;

    // 1. Project WEB SOLUTIONS Wordmark Title
    // Positioned at the front center of the globe sphere
    _vTitle.set(0, 0, radius * 1.02);
    _vTitle.applyEuler(globe.rotation);
    _vTitle.add(globe.position);

    _vProj.copy(_vTitle).project(camera);
    const titleScreenX = (_vProj.x * 0.5 + 0.5) * containerW;
    const titleScreenY = (-_vProj.y * 0.5 + 0.5) * containerH;

    _normal.copy(_vTitle).sub(globe.position).normalize();
    _camDir.copy(_camPos).sub(_vTitle).normalize();
    const titleDot = _normal.dot(_camDir);

    if (titleDomRef.current) {
      const titleOpacity = Math.max(0.40, (titleDot + 1) / 2);
      const titleScale = 0.85 + 0.15 * Math.max(0, titleDot);
      const titleZIndex = Math.round(100 + titleDot * 50);

      titleDomRef.current.style.transform = `translate3d(${titleScreenX.toFixed(2)}px, ${titleScreenY.toFixed(2)}px, 0px) translate(-50%, -50%) scale(${titleScale.toFixed(3)})`;
      titleDomRef.current.style.opacity = `${titleOpacity.toFixed(3)}`;
      titleDomRef.current.style.zIndex = `${titleZIndex}`;
    }

    // 2. Project 7 Service Data Markers
    let maxDot = -1;
    let maxDotIdx = 0;

    const rawServiceData: { x: number; y: number; dot: number; index: number }[] = [];

    servicePositions.forEach((pos, i) => {
      _worldPos.copy(pos).applyEuler(globe.rotation).add(globe.position);
      _normal.copy(_worldPos).sub(globe.position).normalize();
      _camDir.copy(_camPos).sub(_worldPos).normalize();
      const dot = _normal.dot(_camDir);

      if (dot > maxDot) {
        maxDot = dot;
        maxDotIdx = i;
      }

      _vProj.copy(_worldPos).project(camera);
      const sx = (_vProj.x * 0.5 + 0.5) * containerW;
      const sy = (-_vProj.y * 0.5 + 0.5) * containerH;

      rawServiceData.push({ x: sx, y: sy, dot, index: i });

      // Node point mesh opacity in 3D canvas
      const nodeMesh = nodeMeshRefs.current[i];
      if (nodeMesh && nodeMesh.material) {
        const nodeT = Math.max(0, Math.min(1, (dot + 1) / 2));
        (nodeMesh.material as THREE.Material).opacity = 0.25 + 0.65 * nodeT;
      }
    });

    activeIndexRef.current = maxDotIdx;

    // 3. Collision Avoidance & Central Title Exclusion Pass
    const adjustedPositions = rawServiceData.map((p) => ({ ...p }));

    // Central Exclusion Zone around WEB SOLUTIONS
    const titleHW = isDesktop ? 170 : isTablet ? 140 : 100;
    const titleHH = isDesktop ? 48 : isTablet ? 40 : 30;

    adjustedPositions.forEach((p) => {
      const dx = p.x - titleScreenX;
      const dy = p.y - titleScreenY;

      if (Math.abs(dx) < titleHW && Math.abs(dy) < titleHH) {
        const pushY = (titleHH - Math.abs(dy)) * 1.15 * (dy >= 0 ? 1 : -1);
        const pushX = (titleHW - Math.abs(dx)) * 0.25 * (dx >= 0 ? 1 : -1);
        p.y += pushY;
        p.x += pushX;
      }
    });

    // Inter-service label collision resolution
    const minDistX = isDesktop ? 135 : isTablet ? 110 : 85;
    const minDistY = isDesktop ? 34 : isTablet ? 28 : 24;

    for (let i = 0; i < adjustedPositions.length; i++) {
      for (let j = i + 1; j < adjustedPositions.length; j++) {
        const a = adjustedPositions[i];
        const b = adjustedPositions[j];
        const dx = Math.abs(a.x - b.x);
        const dy = Math.abs(a.y - b.y);

        if (dx < minDistX && dy < minDistY) {
          const overlapY = (minDistY - dy) / 2;
          if (a.y <= b.y) {
            a.y -= overlapY;
            b.y += overlapY;
          } else {
            a.y += overlapY;
            b.y -= overlapY;
          }
        }
      }
    }

    // 4. Update Service Label DOM Elements with Soft Depth Rules
    adjustedPositions.forEach((p) => {
      const dom = labelDomRefs.current[p.index];
      if (!dom) return;

      // t ranges from 0.0 (rear hemisphere) to 1.0 (front center)
      const t = Math.max(0, Math.min(1, (p.dot + 1) / 2));

      // SOFT DEPTH MODEL:
      // Front (dot=1.0) -> opacity 1.0, scale 1.0
      // Side  (dot=0.0) -> opacity ~0.75, scale ~0.93
      // Rear  (dot=-1.0) -> MINIMUM opacity 0.30 (NEVER 0!), scale ~0.86
      const opacity = 0.30 + 0.70 * Math.pow(t, 0.75);
      const scale = 0.86 + 0.14 * t;
      const zIndex = Math.round(100 + p.dot * 50);

      dom.style.transform = `translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px, 0px) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      dom.style.opacity = `${opacity.toFixed(3)}`;
      dom.style.zIndex = `${zIndex}`;
    });
  });

  return (
    <group ref={globeRef} position={[0, 0.10, 0]}>
      {/* ─── REFINED WIREFRAME SPHERE: Reduced Density (18x12 grid) & Lighter Opacity (0.11) ─── */}
      <mesh renderOrder={1}>
        <sphereGeometry args={[radius, 18, 12]} />
        <meshBasicMaterial
          wireframe
          color="#2D151F"
          transparent
          opacity={0.11}
          depthWrite={false}
        />
      </mesh>

      {/* ─── LIGHTER PARTICLE DOT CLOUD ─── */}
      <points renderOrder={2}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#2D151F"
          size={0.015}
          sizeAttenuation
          transparent
          opacity={0.25}
          depthWrite={false}
        />
      </points>

      {/* Arc Connections */}
      {arcObjects.map((arc, i) => (
        <primitive key={`arc-${i}`} object={arc} />
      ))}

      {/* Terracotta Node Points */}
      {servicePositionArrays.map((pos, i) => (
        <mesh
          key={`node-${i}`}
          ref={(el: THREE.Mesh | null) => {
            nodeMeshRefs.current[i] = el;
          }}
          position={pos}
          renderOrder={4}
        >
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshBasicMaterial
            color="#C0714A"
            transparent
            opacity={0.45}
            depthWrite={false}
          />
        </mesh>
      ))}

      <directionalLight position={[5, 3, 5]} intensity={0.4} color="#F5E6D3" />
      <ambientLight intensity={0.15} color="#F2EEE4" />
    </group>
  );
}

interface AbstractGlobeProps {
  activeIndexRef: MutableRefObject<number>;
  mouseRef: MutableRefObject<{ x: number; y: number }>;
}

const AbstractGlobe = React.memo(function AbstractGlobe({
  activeIndexRef,
  mouseRef,
}: AbstractGlobeProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const isDraggingRef = useRef(false);
  const manualRotRef = useRef({ rx: 0, ry: 0 });
  const dragVelocityRef = useRef({ rx: 0, ry: 0 });
  const dragStartRef = useRef({ x: 0, y: 0, rx: 0, ry: 0 });

  const titleDomRef = useRef<HTMLDivElement | null>(null);
  const labelDomRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    setIsMounted(true);
  }, []);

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
        // ignore if pointer uncaptured
      }
    }
  };

  if (!isMounted) return null;

  return (
    <div
      className={`relative w-full h-full select-none transition-transform duration-500 ease-out ${isDragging
        ? "cursor-grabbing"
        : isHovered
          ? "cursor-grab scale-[1.005]"
          : "cursor-grab"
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
      {/* LAYER 1: 3D Canvas Visual Layer (Lighter Wireframe Globe, Particles, Nodes, Arcs) */}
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
            activeIndexRef={activeIndexRef}
            mouseRef={mouseRef}
            isDraggingRef={isDraggingRef}
            manualRotRef={manualRotRef}
            dragVelocityRef={dragVelocityRef}
            titleDomRef={titleDomRef}
            labelDomRefs={labelDomRefs}
          />
        </Canvas>
      </div>

      {/* LAYER 2: 3D-Projected DOM Overlay Layer (Guaranteed Above Canvas) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 20 }}>
        {/* Central Wordmark Title: WEB SOLUTIONS */}


        {/* 7 Synchronized 3D Service Labels (~25% Larger Typography) */}
        {SERVICES.map((service, i) => (
          <div
            key={service.title}
            ref={(el) => {
              labelDomRefs.current[i] = el;
            }}
            className="absolute top-0 left-0 font-mono text-[12px] sm:text-sm md:text-base lg:text-[17px] font-extrabold tracking-[0.14em] uppercase text-[#2D151F] whitespace-nowrap select-none flex items-center gap-2 drop-shadow-sm"
            style={{
              pointerEvents: "none",
              willChange: "transform, opacity",
            }}
          >
            <span className="w-2 h-2 rounded-full bg-[#C0714A] inline-block shrink-0" />
            <span>{service.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
});

export default AbstractGlobe;

