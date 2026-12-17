import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {
  afterDraw,
  createStudioEnvironment,
  detectSoftwareGl,
  disposeSceneResources,
  isWebGLAvailable,
} from './webglUtils';

export type PolymerArchitecture = 'helix' | 'crosslinked' | 'lamella';

interface HeroPolymerSceneProps {
  architecture: PolymerArchitecture;
  onSelectArchitecture: (mode: PolymerArchitecture) => void;
}

const _vecA = new THREE.Vector3();
const _vecB = new THREE.Vector3();
const _mid = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3();
const _mat4 = new THREE.Matrix4();

export function HeroPolymerScene({
  architecture,
  onSelectArchitecture,
}: HeroPolymerSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<PolymerArchitecture>(architecture);
  const [webglSupported] = useState(() => isWebGLAvailable());
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    modeRef.current = architecture;
  }, [architecture]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !webglSupported) return;

    const isSoftwareGl = detectSoftwareGl();
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x101418);
    scene.fog = new THREE.FogExp2(0x101418, 0.045);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0.4, 1.4, 9.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.appendChild(canvas);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    const envTex = createStudioEnvironment(renderer, scene);

    // Three-point studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0x9be7e4, 0x161b22, 0.7);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1e0, 2.2);
    keyLight.position.set(6, 8, 6);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x25d9d0, 1.8);
    rimLight.position.set(-7, -2, -5);
    scene.add(rimLight);

    const accentPoint = new THREE.PointLight(0xff8c42, 2.0, 18, 1.5);
    accentPoint.position.set(4, -3, 3);
    scene.add(accentPoint);

    // OrbitControls
    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.05;
    controls.enablePan = false;
    controls.minDistance = 5.5;
    controls.maxDistance = 14;
    controls.autoRotate = !isSoftwareGl && !prefersReducedMotion;
    controls.autoRotateSpeed = 0.7;

    // Composite polymer assembly root
    const assemblyGroup = new THREE.Group();
    scene.add(assemblyGroup);

    // 1. Calibration coordinate frame & datum rings (structural engineering context)
    const ringGeo = new THREE.TorusGeometry(3.45, 0.012, 12, 96);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x2b3642,
      roughness: 0.4,
      metalness: 0.85,
    });
    const equatorialRing = new THREE.Mesh(ringGeo, ringMat);
    equatorialRing.rotation.x = Math.PI / 2;
    assemblyGroup.add(equatorialRing);

    const tiltedRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.95, 0.009, 10, 84),
      new THREE.MeshStandardMaterial({
        color: 0x25d9d0,
        roughness: 0.3,
        metalness: 0.7,
        emissive: 0x0a3b39,
        emissiveIntensity: 0.5,
      })
    );
    tiltedRing.rotation.set(Math.PI / 3.2, Math.PI / 6, 0);
    assemblyGroup.add(tiltedRing);

    // Subtle grounded engineering grid disc beneath assembly
    const axisPoints = [
      new THREE.Vector3(-4.2, -2.5, 0),
      new THREE.Vector3(4.2, -2.5, 0),
      new THREE.Vector3(0, -2.5, -4.2),
      new THREE.Vector3(0, -2.5, 4.2),
    ];
    const axisLineGeo = new THREE.BufferGeometry().setFromPoints(axisPoints);
    const axisLines = new THREE.LineSegments(
      axisLineGeo,
      new THREE.LineBasicMaterial({
        color: 0x2c3744,
        transparent: true,
        opacity: 0.65,
      })
    );
    assemblyGroup.add(axisLines);

    // 2. Polymer Backbone Nodes, Side Groups & Bonds via InstancedMesh
    const NODE_COUNT = 34;
    const SIDE_COUNT = 34;
    const BOND_COUNT = 67; // 33 backbone bonds + 34 side bonds

    const carbonGeo = new THREE.SphereGeometry(0.18, 22, 22);
    const carbonMat = new THREE.MeshStandardMaterial({
      color: 0x202730,
      roughness: 0.28,
      metalness: 0.65,
    });
    const carbonMesh = new THREE.InstancedMesh(carbonGeo, carbonMat, NODE_COUNT);
    carbonMesh.frustumCulled = false;
    assemblyGroup.add(carbonMesh);

    const sideGeo = new THREE.SphereGeometry(0.145, 20, 20);
    const sideMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.16,
      metalness: 0.12,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
    });
    const sideMesh = new THREE.InstancedMesh(sideGeo, sideMat, SIDE_COUNT);
    sideMesh.frustumCulled = false;
    assemblyGroup.add(sideMesh);

    const bondGeo = new THREE.CylinderGeometry(0.042, 0.042, 1, 12);
    const bondMat = new THREE.MeshStandardMaterial({
      color: 0x8d9aa6,
      roughness: 0.38,
      metalness: 0.72,
    });
    const bondMesh = new THREE.InstancedMesh(bondGeo, bondMat, BOND_COUNT);
    bondMesh.frustumCulled = false;
    assemblyGroup.add(bondMesh);

    // Set alternating cyan & industrial orange functional group colors
    const cyanCol = new THREE.Color(0x25d9d0);
    const orangeCol = new THREE.Color(0xff8c42);
    const iceCol = new THREE.Color(0xe5eef2);
    for (let i = 0; i < SIDE_COUNT; i++) {
      if (i % 5 === 0) {
        sideMesh.setColorAt(i, orangeCol);
      } else if (i % 2 === 0) {
        sideMesh.setColorAt(i, cyanCol);
      } else {
        sideMesh.setColorAt(i, iceCol);
      }
    }
    if (sideMesh.instanceColor) sideMesh.instanceColor.needsUpdate = true;

    // 3. Translucent Polymer Ribbon Tube surrounding backbone
    const initialSplinePts: THREE.Vector3[] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      initialSplinePts.push(new THREE.Vector3(0, 0, 0));
    }

    const backboneNodes: THREE.Vector3[] = Array.from(
      { length: NODE_COUNT },
      () => new THREE.Vector3()
    );
    const targetBackboneNodes: THREE.Vector3[] = Array.from(
      { length: NODE_COUNT },
      () => new THREE.Vector3()
    );
    const sideNodes: THREE.Vector3[] = Array.from(
      { length: SIDE_COUNT },
      () => new THREE.Vector3()
    );
    const targetSideNodes: THREE.Vector3[] = Array.from(
      { length: SIDE_COUNT },
      () => new THREE.Vector3()
    );

    // Function to compute target coordinates for each polymer architecture
    const computeTargets = (mode: PolymerArchitecture, time: number) => {
      for (let i = 0; i < NODE_COUNT; i++) {
        const t = i / (NODE_COUNT - 1);
        const u = t * Math.PI * 4.2;

        if (mode === 'helix') {
          const radius = 1.45;
          const x = Math.cos(u + time * 0.25) * radius;
          const y = (t - 0.5) * 4.8;
          const z = Math.sin(u + time * 0.25) * radius;
          targetBackboneNodes[i].set(x, y, z);

          const outAngle = u + time * 0.25 + (i % 2 === 0 ? 0.35 : -0.35);
          const sideR = radius + 0.68;
          targetSideNodes[i].set(
            Math.cos(outAngle) * sideR,
            y + (i % 2 === 0 ? 0.18 : -0.18),
            Math.sin(outAngle) * sideR
          );
        } else if (mode === 'crosslinked') {
          // 3D thermoset cross-linked lattice across 3 planes
          const chainIdx = i % 3;
          const step = Math.floor(i / 3) / 11;
          const x = (step - 0.5) * 4.6;
          const y =
            (chainIdx - 1) * 1.45 +
            Math.sin(step * Math.PI * 2 + chainIdx + time * 0.4) * 0.38;
          const z =
            Math.cos(step * Math.PI * 2 + chainIdx * 2.1 + time * 0.3) * 1.15;
          targetBackboneNodes[i].set(x, y, z);

          // Cross-link bridge nodes pointing toward neighboring chains
          const bridgeDir = chainIdx === 0 ? 1 : chainIdx === 2 ? -1 : i % 2 === 0 ? 1 : -1;
          targetSideNodes[i].set(
            x + 0.15,
            y + bridgeDir * 0.62,
            z + Math.sin(i * 1.3) * 0.45
          );
        } else {
          // Semicrystalline folded lamella ribbon
          const folds = 4;
          const foldPos = t * folds;
          const foldIdx = Math.floor(foldPos);
          const localT = foldPos - foldIdx;
          const dirSign = foldIdx % 2 === 0 ? 1 : -1;
          const x = (foldIdx / folds - 0.38) * 3.8 + localT * 0.32;
          const y = dirSign * (localT - 0.5) * 3.2;
          const z =
            Math.sin(t * Math.PI * 3 + time * 0.3) * 0.65 +
            (foldIdx % 2 === 0 ? 0.35 : -0.35);
          targetBackboneNodes[i].set(x, y, z);

          targetSideNodes[i].set(
            x + (i % 2 === 0 ? 0.42 : -0.42),
            y + dirSign * 0.25,
            z + (i % 2 === 0 ? 0.48 : -0.48)
          );
        }
      }
    };

    // Initialize positions immediately so frame 0 renders complete structure
    computeTargets(modeRef.current, 0);
    for (let i = 0; i < NODE_COUNT; i++) {
      backboneNodes[i].copy(targetBackboneNodes[i]);
      sideNodes[i].copy(targetSideNodes[i]);
    }

    // Helper to update instanced transforms
    const updateMatrices = () => {
      for (let i = 0; i < NODE_COUNT; i++) {
        _mat4.makeTranslation(
          backboneNodes[i].x,
          backboneNodes[i].y,
          backboneNodes[i].z
        );
        carbonMesh.setMatrixAt(i, _mat4);

        _mat4.makeTranslation(sideNodes[i].x, sideNodes[i].y, sideNodes[i].z);
        sideMesh.setMatrixAt(i, _mat4);
      }
      carbonMesh.instanceMatrix.needsUpdate = true;
      sideMesh.instanceMatrix.needsUpdate = true;

      let bIdx = 0;
      // Backbone covalent bonds
      for (let i = 0; i < NODE_COUNT - 1; i++) {
        _vecA.copy(backboneNodes[i]);
        _vecB.copy(backboneNodes[i + 1]);
        _mid.addVectors(_vecA, _vecB).multiplyScalar(0.5);
        _dir.subVectors(_vecB, _vecA);
        const len = _dir.length() || 0.001;
        _dir.divideScalar(len);
        _quat.setFromUnitVectors(_up, _dir);
        _scale.set(1, len, 1);
        _mat4.compose(_mid, _quat, _scale);
        bondMesh.setMatrixAt(bIdx++, _mat4);
      }
      // Side group bonds
      for (let i = 0; i < SIDE_COUNT; i++) {
        _vecA.copy(backboneNodes[i]);
        _vecB.copy(sideNodes[i]);
        _mid.addVectors(_vecA, _vecB).multiplyScalar(0.5);
        _dir.subVectors(_vecB, _vecA);
        const len = _dir.length() || 0.001;
        _dir.divideScalar(len);
        _quat.setFromUnitVectors(_up, _dir);
        _scale.set(0.75, len, 0.75);
        _mat4.compose(_mid, _quat, _scale);
        bondMesh.setMatrixAt(bIdx++, _mat4);
      }
      bondMesh.instanceMatrix.needsUpdate = true;
    };

    updateMatrices();

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let timerId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = prefersReducedMotion ? 0 : clock.getElapsedTime();

      computeTargets(modeRef.current, elapsed);
      const dampLambda = prefersReducedMotion ? 20 : 6.5;
      const alpha = 1 - Math.exp(-dampLambda * delta);

      for (let i = 0; i < NODE_COUNT; i++) {
        backboneNodes[i].lerp(targetBackboneNodes[i], alpha);
        sideNodes[i].lerp(targetSideNodes[i], alpha);
      }
      updateMatrices();

      if (!prefersReducedMotion) {
        tiltedRing.rotation.z += delta * 0.14;
      }

      controls.update();
      renderer.render(scene, camera);

      if (prefersReducedMotion) return;

      if (isSoftwareGl) {
        afterDraw(renderer, tick, (id) => {
          timerId = id;
        });
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else {
      tick();
    }

    const handleControlChange = () => {
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };
    controls.addEventListener('change', handleControlChange);

    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(timerId);
      resizeObserver.disconnect();
      controls.removeEventListener('change', handleControlChange);
      controls.dispose();
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);
      disposeSceneResources(scene);
      envTex.dispose();
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, [webglSupported]);

  const modes: { id: PolymerArchitecture; label: string; spec: string }[] = [
    { id: 'helix', label: 'Isotactic Helix', spec: 'SP3 Backbone · 3₁ Helical Chain' },
    { id: 'crosslinked', label: 'Cross-Linked', spec: 'Thermoset 3D Network' },
    { id: 'lamella', label: 'Folded Lamella', spec: 'Semicrystalline Chain Folding' },
  ];

  const activeSpec = modes.find((m) => m.id === architecture)?.spec ?? '';

  return (
    <div className="relative w-full h-full min-h-[400px] lg:min-h-[540px] rounded-xl border border-white/10 bg-[#101418] overflow-hidden">
      {/* WebGL Canvas Container */}
      <div
        ref={containerRef}
        className="w-full h-full min-h-[400px] lg:min-h-[540px] cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D polymer molecular structure viewport"
      />

      {/* Fallback when WebGL unavailable or context lost */}
      {(!webglSupported || contextLost) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#14191F]">
          <svg
            viewBox="0 0 240 160"
            className="w-56 h-36 mb-4 text-[#25D9D0]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M20 80 Q50 20 80 80 T140 80 T200 80" stroke="#25D9D0" />
            <path d="M20 80 Q50 140 80 80 T140 80 T200 80" stroke="#FF8C42" strokeOpacity="0.8" />
            {[20, 50, 80, 110, 140, 170, 200].map((x, idx) => (
              <circle
                key={x}
                cx={x}
                cy={80 + (idx % 2 === 0 ? 0 : idx % 4 === 1 ? -28 : 28)}
                r="5"
                fill={idx % 3 === 0 ? '#FF8C42' : '#25D9D0'}
              />
            ))}
          </svg>
          <p className="text-sm text-[#A1ABB4]">
            Interactive 2D macromolecular schematic preview
          </p>
        </div>
      )}

      {/* Top HUD Readout (Solid surface, no backdrop-blur over WebGL) */}
      <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-start justify-between gap-4">
        <div className="bg-[#151A20]/95 border border-white/10 rounded-lg px-3 py-2">
          <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#25D9D0]">
            Polymer Morphology
          </p>
          <p className="text-xs text-[#F2F4F5] mt-0.5">{activeSpec}</p>
        </div>
        <div className="hidden sm:block bg-[#151A20]/95 border border-white/10 rounded-lg px-3 py-2 text-right">
          <p className="font-mono-tech text-[11px] text-[#A1ABB4]">
            Drag to orbit · Scroll to zoom
          </p>
        </div>
      </div>

      {/* Bottom Compact Architecture Selector Dock */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 max-w-[94%] bg-[#151A20]/95 border border-white/10 rounded-lg p-1 flex items-center gap-1">
        {modes.map((m) => {
          const active = architecture === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => onSelectArchitecture(m.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D9D0] ${
                active
                  ? 'bg-[#25D9D0] text-[#101418] font-semibold'
                  : 'text-[#A1ABB4] hover:text-[#F2F4F5] hover:bg-white/5'
              }`}
            >
              {m.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
