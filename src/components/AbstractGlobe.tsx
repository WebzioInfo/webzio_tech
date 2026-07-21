"use client";

import React, {
  useRef,
  useMemo,
  useEffect,
  useState,
  MutableRefObject,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";

/* ─────────────────────────────────────────────────────────────
   GLOBAL INTELLIGENCE MATRIX — 3D GLOBE ENGINE
   
   Interaction Architecture:
   - Zero Scroll Hijacking: Page scrolling passes through unimpeded.
   - Desktop: Click + Drag directly rotates globe. Mouse wheel scrolls page.
   - Mobile: One-finger intentional drag rotates globe. `touchAction: "pan-y"` permits native touch scrolling.
   - Subtle Idle Rotation: 5-10° per minute organic drift when user is idle.
   - Visual rendering, size, labels, camera, and lighting 100% UNTOUCHED.
   ───────────────────────────────────────────────────────────── */

const SERVICES = [
  { title: "AUTOMATION",      phi: 0.900, theta: -1.250 }, // Upper-left
  { title: "E-COMMERCE",      phi: 0.850, theta:  1.100 }, // Upper-right
  { title: "SEO",             phi: 1.571, theta:  0.000 }, // Equator center
  { title: "WEB SOLUTIONS",   phi: 1.400, theta:  2.100 }, // Far-right
  { title: "ERP",             phi: 2.250, theta:  1.200 }, // Lower-right
  { title: "AI SOLUTIONS",    phi: 1.100, theta: -2.800 }, // Rear-left
  { title: "CUSTOM SOFTWARE", phi: 0.650, theta:  2.900 }, // Upper-back
  { title: "BRAND IDENTITY",  phi: 1.571, theta: -2.000 }, // Far-left
  { title: "UI / UX DESIGN",  phi: 2.400, theta: -0.900 }, // Bottom-left
];

const GLOBE_TARGETS = SERVICES.map((s) => ({
  rotX: s.phi - Math.PI / 2,
  rotY: -s.theta,
}));

// Pre-allocated static vectors
const _camPos = new THREE.Vector3();
const _worldPos = new THREE.Vector3();
const _normal = new THREE.Vector3();
const _camDir = new THREE.Vector3();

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
  lastInteractionTimeRef: MutableRefObject<number>;
}

function GlobeScene({
  activeIndexRef,
  mouseRef,
  isDraggingRef,
  manualRotRef,
  dragVelocityRef,
  lastInteractionTimeRef,
}: GlobeSceneProps) {
  const globeRef = useRef<THREE.Group>(null);
  const textMeshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const { camera, gl, size } = useThree();

  useEffect(() => {
    const canvasEl = gl.domElement;
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      console.warn("[LIFECYCLE] Context lost!");
    };
    const handleContextRestored = () => {
      console.log("[LIFECYCLE] Context restored!");
    };

    canvasEl.addEventListener("webglcontextlost", handleContextLost, false);
    canvasEl.addEventListener("webglcontextrestored", handleContextRestored, false);

    return () => {
      canvasEl.removeEventListener("webglcontextlost", handleContextLost);
      canvasEl.removeEventListener("webglcontextrestored", handleContextRestored);
    };
  }, [gl]);

  const isDesktop = size.width >= 1024;
  const isTablet = size.width >= 768 && size.width < 1024;
  const isSmallMobile = size.width < 420;

  const radius = isDesktop ? 3.0 : isTablet ? 2.7 : isSmallMobile ? 1.35 : 1.55;
  const textSize = isDesktop || isTablet ? 0.60 : isSmallMobile ? 0.22 : 0.28;
  const particleCount = isDesktop || isTablet ? 3500 : 1500;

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

  const serviceQuaternions = useMemo(() => {
    return servicePositions.map((pos) => {
      const normal = pos.clone().normalize();
      const q = new THREE.Quaternion();
      q.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
      return q;
    });
  }, [servicePositions]);

  const arcObjects = useMemo(() => {
    const connections = [
      [0, 1], [1, 2], [2, 3], [3, 4], [4, 5],
      [5, 6], [6, 7], [7, 8], [8, 0], [0, 3], [2, 6],
    ];
    return connections.map(([a, b]) => {
      const p1 = servicePositions[a].clone().normalize();
      const p2 = servicePositions[b].clone().normalize();
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 48; i++) {
        const t = i / 48;
        const pt = new THREE.Vector3().lerpVectors(p1, p2, t);
        pt.normalize().multiplyScalar(
          radius * (1 + 0.08 * Math.sin(Math.PI * t))
        );
        pts.push(pt);
      }
      const geom = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: "#2D151F",
        transparent: true,
        opacity: 0.05,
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
    if (!globeRef.current) return;
    const dt = Math.min(delta, 0.05);
    const s = spring.current;
    const now = Date.now();
    const elapsedSinceInteraction = now - lastInteractionTimeRef.current;
    const mouse = mouseRef.current;

    // Interaction & Idle Rotation Controller
    if (isDraggingRef.current) {
      s.rx = springLerp(s.rx, manualRotRef.current.rx, s.vx, dt);
      s.ry = springLerp(s.ry, manualRotRef.current.ry, s.vy, dt);
    } else {
      // Smooth Inertial Release
      dragVelocityRef.current.rx *= 0.90;
      dragVelocityRef.current.ry *= 0.90;
      manualRotRef.current.rx += dragVelocityRef.current.rx;
      manualRotRef.current.ry += dragVelocityRef.current.ry;
      manualRotRef.current.rx = THREE.MathUtils.clamp(
        manualRotRef.current.rx,
        -1.3,
        1.3
      );

      // Subtle Idle Drift (5-10° per minute = ~0.002 rad/sec)
      if (elapsedSinceInteraction > 1500) {
        manualRotRef.current.ry += 0.0022 * dt;
      }

      s.rx = springLerp(s.rx, manualRotRef.current.rx, s.vx, dt);
      s.ry = springLerp(s.ry, manualRotRef.current.ry, s.vy, dt);
    }

    // Microscopic Mouse Parallax
    s.mx = springLerp(s.mx, mouse.y * 0.004, s.vmx, dt);
    s.my = springLerp(s.my, mouse.x * 0.004, s.vmy, dt);

    globeRef.current.rotation.set(
      s.rx + s.mx,
      s.ry + s.my,
      0,
      "YXZ"
    );

    let breathingScale = 1.0;
    if (elapsedSinceInteraction > 4000) {
      breathingScale = 1.0 + 0.012 * Math.sin(state.clock.elapsedTime * 1.1);
    }

    _camPos.copy(camera.position);

    let maxDot = -1;
    let maxDotIdx = 0;

    textMeshRefs.current.forEach((mesh, index) => {
      if (!mesh) return;

      mesh.getWorldPosition(_worldPos);
      _normal.copy(_worldPos).normalize();
      _camDir.copy(_camPos).sub(_worldPos).normalize();
      const dot = _normal.dot(_camDir);

      if (dot > maxDot) {
        maxDot = dot;
        maxDotIdx = index;
      }

      let opacity = 0;
      let scale = 0.45;

      if (dot > 0.88) {
        const factor = (dot - 0.88) / 0.12;
        opacity = 0.85 + factor * 0.15;
        scale = (1.0 + factor * 0.35) * breathingScale;
      } else if (dot > 0.40) {
        const factor = (dot - 0.40) / 0.48;
        opacity = 0.20 + factor * 0.65;
        scale = 0.55 + factor * 0.45;
      } else if (dot > 0.10) {
        const factor = (dot - 0.10) / 0.30;
        opacity = factor * 0.20;
        scale = 0.45 + factor * 0.10;
      } else {
        opacity = 0;
        scale = 0.45;
      }

      if (mesh.material) {
        (mesh.material as THREE.Material).opacity = opacity;
        (mesh.material as THREE.Material).transparent = true;
      }
      mesh.scale.setScalar(scale);
    });

    activeIndexRef.current = maxDotIdx;
  });

  return (
    <group ref={globeRef}>
      <mesh renderOrder={0}>
        <sphereGeometry args={[radius * 0.88, 32, 20]} />
        <meshBasicMaterial colorWrite={false} depthWrite={true} />
      </mesh>

      <mesh renderOrder={1}>
        <sphereGeometry args={[radius, 36, 22]} />
        <meshBasicMaterial
          wireframe
          color="#2D151F"
          transparent
          opacity={0.07}
          depthWrite={false}
        />
      </mesh>

      <points renderOrder={2}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#2D151F"
          size={0.018}
          sizeAttenuation
          transparent
          opacity={0.22}
          depthWrite={false}
        />
      </points>

      {arcObjects.map((arc, i) => (
        <primitive key={`arc-${i}`} object={arc} />
      ))}

      {servicePositionArrays.map((pos, i) => (
        <mesh key={`node-${i}`} position={pos} renderOrder={4}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshBasicMaterial
            color="#C0714A"
            transparent
            opacity={0.3}
            depthWrite={false}
          />
        </mesh>
      ))}

      {SERVICES.map((service, i) => (
        <Text
          key={service.title}
          ref={(el: unknown) => {
            textMeshRefs.current[i] = el as THREE.Mesh | null;
          }}
          position={servicePositionArrays[i]}
          quaternion={serviceQuaternions[i]}
          fontSize={textSize}
          color="#2D151F"
          anchorX="center"
          anchorY="middle"
          letterSpacing={-0.04}
          renderOrder={5}
        >
          {service.title}
        </Text>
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
  const lastInteractionTimeRef = useRef(Date.now());
  const dragStartRef = useRef({ x: 0, y: 0, rx: 0, ry: 0 });

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    setIsDragging(true);
    lastInteractionTimeRef.current = Date.now();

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
    lastInteractionTimeRef.current = Date.now();

    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;

    const nextRy = dragStartRef.current.ry + dx * 0.005;
    const nextRx = THREE.MathUtils.clamp(
      dragStartRef.current.rx + dy * 0.005,
      -1.3,
      1.3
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
      lastInteractionTimeRef.current = Date.now();
      try {
        (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
      } catch {
        // ignore pointer capture release if uncaptured
      }
    }
  };

  if (!isMounted) return null;

  return (
    <div
      className={`absolute inset-0 select-none transition-transform duration-500 ease-out px-6 md:px-0 ${
        isDragging
          ? "cursor-grabbing"
          : isHovered
          ? "cursor-grab scale-[1.02]"
          : "cursor-grab"
      }`}
      style={{ zIndex: 10, touchAction: "pan-y" }}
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
      <Canvas
        dpr={[1, Math.min(typeof window !== "undefined" ? window.devicePixelRatio : 1, 2)]}
        camera={{ position: [0, 0, 10], fov: 38 }}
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
          lastInteractionTimeRef={lastInteractionTimeRef}
        />
      </Canvas>
    </div>
  );
});

export default AbstractGlobe;
