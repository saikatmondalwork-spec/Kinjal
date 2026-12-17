import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { ChevronDown, ChevronUp, Pause, Play } from 'lucide-react';
import {
  afterDraw,
  createStudioEnvironment,
  detectSoftwareGl,
  disposeSceneResources,
  isWebGLAvailable,
} from './webglUtils';

export type LabExperimentMode = 'chain' | 'injection' | 'extrusion';
export type MoldingStage = 0 | 1 | 2 | 3;

interface MaterialLabSceneProps {
  mode: LabExperimentMode;
  temperature: number; // 25..240 C
  isCrosslinked: boolean;
  moldingStage: MoldingStage;
  autoCycle: boolean;
  screwRpm: number;
  onModeChange: (m: LabExperimentMode) => void;
  onTemperatureChange: (t: number) => void;
  onCrosslinkToggle: (v: boolean) => void;
  onMoldingStageChange: (s: MoldingStage) => void;
  onAutoCycleToggle: (v: boolean) => void;
  onScrewRpmChange: (rpm: number) => void;
}

const _m4 = new THREE.Matrix4();
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _vmid = new THREE.Vector3();
const _vdir = new THREE.Vector3();
const _vup = new THREE.Vector3(0, 1, 0);
const _q = new THREE.Quaternion();
const _s = new THREE.Vector3();

export function MaterialLabScene({
  mode,
  temperature,
  isCrosslinked,
  moldingStage,
  autoCycle,
  screwRpm,
  onModeChange,
  onTemperatureChange,
  onCrosslinkToggle,
  onMoldingStageChange,
  onAutoCycleToggle,
  onScrewRpmChange,
}: MaterialLabSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({
    mode,
    temperature,
    isCrosslinked,
    moldingStage,
    autoCycle,
    screwRpm,
  });

  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [webglSupported] = useState(() => isWebGLAvailable());
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    stateRef.current = {
      mode,
      temperature,
      isCrosslinked,
      moldingStage,
      autoCycle,
      screwRpm,
    };
  }, [mode, temperature, isCrosslinked, moldingStage, autoCycle, screwRpm]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || !webglSupported) return;

    const isSoftwareGl = detectSoftwareGl();
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const width = container.clientWidth || 880;
    const height = container.clientHeight || 500;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x12171d);
    scene.fog = new THREE.FogExp2(0x12171d, 0.032);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(2.4, 3.0, 9.2);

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

    const onLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onRestored = () => setContextLost(false);
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestored);

    const envTex = createStudioEnvironment(renderer, scene);

    // Lighting
    const hemi = new THREE.HemisphereLight(0x9be7e4, 0x181e24, 0.65);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfff4e6, 2.3);
    key.position.set(6, 9, 6);
    if (!isSoftwareGl) {
      key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.camera.left = -6;
      key.shadow.camera.right = 6;
      key.shadow.camera.top = 6;
      key.shadow.camera.bottom = -6;
      key.shadow.bias = -0.0005;
      key.shadow.normalBias = 0.02;
    }
    scene.add(key);

    const rim = new THREE.DirectionalLight(0x25d9d0, 1.5);
    rim.position.set(-7, 2, -6);
    scene.add(rim);

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 4.5;
    controls.maxDistance = 16;

    // Grounded engineering bench plane
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x161c23,
      roughness: 0.78,
      metalness: 0.25,
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(34, 34), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.65;
    floor.receiveShadow = true;
    scene.add(floor);

    const gridHelper = new THREE.GridHelper(20, 20, 0x25d9d0, 0x242e38);
    gridHelper.position.y = -1.63;
    (gridHelper.material as THREE.Material).transparent = true;
    (gridHelper.material as THREE.Material).opacity = 0.25;
    scene.add(gridHelper);

    // =========================================================
    // GROUP 1: POLYMER CHAIN & THERMAL MOBILITY
    // =========================================================
    const chainGroup = new THREE.Group();
    scene.add(chainGroup);

    const CHAIN_ATOMS = 28;
    const atomGeo = new THREE.SphereGeometry(0.19, 20, 20);
    const atomMat = new THREE.MeshStandardMaterial({
      color: 0x25d9d0,
      roughness: 0.25,
      metalness: 0.35,
    });
    const chainAtomsMesh = new THREE.InstancedMesh(atomGeo, atomMat, CHAIN_ATOMS);
    chainAtomsMesh.frustumCulled = false;
    chainGroup.add(chainAtomsMesh);

    const chain2AtomsMesh = new THREE.InstancedMesh(
      atomGeo,
      new THREE.MeshStandardMaterial({
        color: 0xff8c42,
        roughness: 0.3,
        metalness: 0.3,
      }),
      CHAIN_ATOMS
    );
    chain2AtomsMesh.frustumCulled = false;
    chainGroup.add(chain2AtomsMesh);

    const linkGeo = new THREE.CylinderGeometry(0.05, 0.05, 1, 10);
    const linkMat = new THREE.MeshStandardMaterial({
      color: 0x9aa6b2,
      roughness: 0.4,
      metalness: 0.7,
    });
    const chainBondsMesh = new THREE.InstancedMesh(
      linkGeo,
      linkMat,
      (CHAIN_ATOMS - 1) * 2
    );
    chainBondsMesh.frustumCulled = false;
    chainGroup.add(chainBondsMesh);

    // Cross-link bridges (between chain 1 and chain 2)
    const BRIDGE_COUNT = 7;
    const bridgeMesh = new THREE.InstancedMesh(
      new THREE.CylinderGeometry(0.045, 0.045, 1, 10),
      new THREE.MeshStandardMaterial({
        color: 0xf2f4f5,
        roughness: 0.2,
        metalness: 0.5,
      }),
      BRIDGE_COUNT
    );
    bridgeMesh.frustumCulled = false;
    chainGroup.add(bridgeMesh);

    const c1Pos: THREE.Vector3[] = Array.from(
      { length: CHAIN_ATOMS },
      () => new THREE.Vector3()
    );
    const c2Pos: THREE.Vector3[] = Array.from(
      { length: CHAIN_ATOMS },
      () => new THREE.Vector3()
    );

    // =========================================================
    // GROUP 2: INJECTION MOLDING SCREW & MOLD CAVITY ASSEMBLY
    // =========================================================
    const injGroup = new THREE.Group();
    scene.add(injGroup);

    const steelMat = new THREE.MeshStandardMaterial({
      color: 0x6f7d8a,
      roughness: 0.28,
      metalness: 0.88,
    });
    const darkSteelMat = new THREE.MeshStandardMaterial({
      color: 0x262f39,
      roughness: 0.55,
      metalness: 0.7,
    });
    const barrelGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xd0e4ea,
      roughness: 0.12,
      metalness: 0.05,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    });
    const polymerMeltMat = new THREE.MeshStandardMaterial({
      color: 0xff8c42,
      roughness: 0.22,
      metalness: 0.1,
      emissive: 0x5c2608,
      emissiveIntensity: 0.6,
    });
    const moldedPartMat = new THREE.MeshPhysicalMaterial({
      color: 0x25d9d0,
      roughness: 0.18,
      metalness: 0.08,
      clearcoat: 0.9,
    });

    // Machine base bed
    const machineBed = new THREE.Mesh(
      new THREE.BoxGeometry(8.8, 0.35, 2.4),
      darkSteelMat
    );
    machineBed.position.set(0, -1.47, 0);
    machineBed.receiveShadow = true;
    injGroup.add(machineBed);

    // Translucent Barrel
    const barrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.58, 0.58, 3.8, 28, 1, true),
      barrelGlassMat
    );
    barrel.rotation.z = Math.PI / 2;
    barrel.position.set(-1.3, 0, 0);
    barrel.renderOrder = 4;
    injGroup.add(barrel);

    // Heater bands around barrel
    for (let h = 0; h < 3; h++) {
      const band = new THREE.Mesh(
        new THREE.TorusGeometry(0.61, 0.05, 10, 28),
        new THREE.MeshStandardMaterial({
          color: 0xff8c42,
          roughness: 0.35,
          metalness: 0.6,
          emissive: 0x7a3408,
          emissiveIntensity: 0.5,
        })
      );
      band.rotation.y = Math.PI / 2;
      band.position.set(-2.4 + h * 1.05, 0, 0);
      injGroup.add(band);
    }

    // Feed Hopper
    const hopperCone = new THREE.Mesh(
      new THREE.CylinderGeometry(0.72, 0.25, 1.25, 24),
      steelMat
    );
    hopperCone.position.set(-2.65, 1.15, 0);
    injGroup.add(hopperCone);

    // Polymer Pellets inside Hopper (InstancedMesh)
    const PELLET_COUNT = 36;
    const pelletMesh = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.085, 10, 10),
      new THREE.MeshStandardMaterial({
        color: 0x25d9d0,
        roughness: 0.25,
        metalness: 0.05,
      }),
      PELLET_COUNT
    );
    for (let p = 0; p < PELLET_COUNT; p++) {
      const angle = (p / PELLET_COUNT) * Math.PI * 6;
      const rad = 0.08 + ((p * 7) % 10) * 0.045;
      const py = 0.72 + (p / PELLET_COUNT) * 0.9;
      _m4.makeTranslation(-2.65 + Math.cos(angle) * rad, py, Math.sin(angle) * rad);
      pelletMesh.setMatrixAt(p, _m4);
    }
    pelletMesh.instanceMatrix.needsUpdate = true;
    injGroup.add(pelletMesh);

    // Reciprocating Screw Sub-Assembly
    const screwGroup = new THREE.Group();
    screwGroup.position.set(-1.3, 0, 0);
    injGroup.add(screwGroup);

    const screwCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.34, 3.6, 20),
      steelMat
    );
    screwCore.rotation.z = Math.PI / 2;
    screwGroup.add(screwCore);

    // Helical Screw Flights via TubeGeometry
    const helixPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 80; i++) {
      const t = i / 80;
      const x = -1.7 + t * 3.4;
      const theta = t * Math.PI * 14;
      const r = 0.44;
      helixPts.push(new THREE.Vector3(x, Math.cos(theta) * r, Math.sin(theta) * r));
    }
    const flightGeo = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(helixPts),
      96,
      0.055,
      8,
      false
    );
    const flightMesh = new THREE.Mesh(flightGeo, steelMat);
    screwGroup.add(flightMesh);

    // Melt Shot Zone inside front of barrel
    const meltShot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.16, 0.95, 20),
      polymerMeltMat
    );
    meltShot.rotation.z = Math.PI / 2;
    meltShot.position.set(0.65, 0, 0);
    injGroup.add(meltShot);

    // Nozzle
    const nozzle = new THREE.Mesh(
      new THREE.ConeGeometry(0.32, 0.75, 20),
      steelMat
    );
    nozzle.rotation.z = -Math.PI / 2;
    nozzle.position.set(0.95, 0, 0);
    injGroup.add(nozzle);

    // Stationary Mold Platen (left mold half)
    const stationaryPlaten = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 2.3, 2.1),
      darkSteelMat
    );
    stationaryPlaten.position.set(1.65, 0, 0);
    stationaryPlaten.castShadow = true;
    injGroup.add(stationaryPlaten);

    // Moving Mold Platen (right mold half)
    const movingPlaten = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 2.3, 2.1),
      darkSteelMat
    );
    movingPlaten.position.set(2.45, 0, 0);
    movingPlaten.castShadow = true;
    injGroup.add(movingPlaten);

    // Mold Tie Bars
    const tiePositions = [
      [0.9, 0.9],
      [0.9, -0.9],
      [-0.9, 0.9],
      [-0.9, -0.9],
    ];
    tiePositions.forEach(([ty, tz]) => {
      const tie = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.06, 2.6, 12),
        steelMat
      );
      tie.rotation.z = Math.PI / 2;
      tie.position.set(2.55, ty, tz);
      injGroup.add(tie);
    });

    // Molded Dog-Bone / Precision Component inside cavity
    const partShape = new THREE.Shape();
    partShape.moveTo(-0.35, -0.72);
    partShape.lineTo(0.35, -0.72);
    partShape.lineTo(0.35, -0.35);
    partShape.lineTo(0.16, -0.22);
    partShape.lineTo(0.16, 0.22);
    partShape.lineTo(0.35, 0.35);
    partShape.lineTo(0.35, 0.72);
    partShape.lineTo(-0.35, 0.72);
    partShape.lineTo(-0.35, 0.35);
    partShape.lineTo(-0.16, 0.22);
    partShape.lineTo(-0.16, -0.22);
    partShape.lineTo(-0.35, -0.35);
    partShape.closePath();

    const moldedPart = new THREE.Mesh(
      new THREE.ExtrudeGeometry(partShape, {
        depth: 0.16,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.025,
        bevelSegments: 2,
      }),
      moldedPartMat
    );
    moldedPart.rotation.y = Math.PI / 2;
    moldedPart.position.set(1.98, 0, 0);
    injGroup.add(moldedPart);

    // =========================================================
    // GROUP 3: EXTRUSION & CIRCULAR RECOVERY LOOP
    // =========================================================
    const extGroup = new THREE.Group();
    scene.add(extGroup);

    const extBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.45, 3.0, 24),
      darkSteelMat
    );
    extBarrel.rotation.z = Math.PI / 2;
    extBarrel.position.set(-2.0, 0, 0);
    extGroup.add(extBarrel);

    const extHopper = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.22, 1.1, 20),
      steelMat
    );
    extHopper.position.set(-2.9, 0.95, 0);
    extGroup.add(extHopper);

    const dieHead = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.48, 0.8, 24),
      new THREE.MeshStandardMaterial({
        color: 0xff8c42,
        roughness: 0.3,
        metalness: 0.75,
      })
    );
    dieHead.rotation.z = -Math.PI / 2;
    dieHead.position.set(-0.1, 0, 0);
    extGroup.add(dieHead);

    // Continuous extruded polymer profile flowing into cooling bath
    const extCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.3, 0, 0),
      new THREE.Vector3(1.2, -0.15, 0),
      new THREE.Vector3(2.2, -0.25, 0),
      new THREE.Vector3(3.3, -0.1, 0),
      new THREE.Vector3(4.1, 0.2, 0),
    ]);
    const extrudedStrand = new THREE.Mesh(
      new THREE.TubeGeometry(extCurve, 64, 0.09, 14, false),
      moldedPartMat
    );
    extGroup.add(extrudedStrand);

    // Cooling water bath trough
    const coolingBath = new THREE.Mesh(
      new THREE.BoxGeometry(2.5, 0.65, 1.25),
      barrelGlassMat
    );
    coolingBath.position.set(1.85, -0.35, 0);
    coolingBath.renderOrder = 3;
    extGroup.add(coolingBath);

    // Moving granule particles along extruded path + circular loop
    const EXT_GRANULES = 24;
    const extGranuleMesh = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.11, 0.09, 0.09),
      new THREE.MeshStandardMaterial({
        color: 0x25d9d0,
        roughness: 0.22,
        metalness: 0.15,
      }),
      EXT_GRANULES
    );
    extGranuleMesh.frustumCulled = false;
    extGroup.add(extGranuleMesh);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let timerId = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    let screwSlidePos = 0;
    let platenOpenOffset = 0;
    let partEjectOffset = 0;

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = prefersReducedMotion ? 0 : clock.getElapsedTime();
      const s = stateRef.current;

      chainGroup.visible = s.mode === 'chain';
      injGroup.visible = s.mode === 'injection';
      extGroup.visible = s.mode === 'extrusion';

      if (s.mode === 'chain') {
        const tempFactor = (s.temperature - 25) / 215; // 0..1
        const amp = 0.08 + tempFactor * (s.isCrosslinked ? 0.16 : 0.44);
        const speed = 1.1 + tempFactor * 3.2;

        for (let i = 0; i < CHAIN_ATOMS; i++) {
          const x = (i / (CHAIN_ATOMS - 1) - 0.5) * 6.8;
          const wave1 = Math.sin(i * 0.55 + elapsed * speed) * amp;
          const z1 = Math.cos(i * 0.45 + elapsed * speed * 0.8) * amp;
          c1Pos[i].set(x, 0.65 + wave1, z1);

          const wave2 = Math.sin(i * 0.55 + elapsed * speed + 1.4) * amp;
          const z2 = Math.cos(i * 0.45 + elapsed * speed * 0.8 + 1.1) * amp;
          c2Pos[i].set(x, -0.65 + wave2, z2);

          _m4.makeTranslation(c1Pos[i].x, c1Pos[i].y, c1Pos[i].z);
          chainAtomsMesh.setMatrixAt(i, _m4);

          _m4.makeTranslation(c2Pos[i].x, c2Pos[i].y, c2Pos[i].z);
          chain2AtomsMesh.setMatrixAt(i, _m4);
        }
        chainAtomsMesh.instanceMatrix.needsUpdate = true;
        chain2AtomsMesh.instanceMatrix.needsUpdate = true;

        let bondIdx = 0;
        for (let i = 0; i < CHAIN_ATOMS - 1; i++) {
          // Chain 1 bonds
          _v1.copy(c1Pos[i]);
          _v2.copy(c1Pos[i + 1]);
          _vmid.addVectors(_v1, _v2).multiplyScalar(0.5);
          _vdir.subVectors(_v2, _v1);
          const l1 = _vdir.length() || 0.001;
          _vdir.divideScalar(l1);
          _q.setFromUnitVectors(_vup, _vdir);
          _s.set(1, l1, 1);
          _m4.compose(_vmid, _q, _s);
          chainBondsMesh.setMatrixAt(bondIdx++, _m4);

          // Chain 2 bonds
          _v1.copy(c2Pos[i]);
          _v2.copy(c2Pos[i + 1]);
          _vmid.addVectors(_v1, _v2).multiplyScalar(0.5);
          _vdir.subVectors(_v2, _v1);
          const l2 = _vdir.length() || 0.001;
          _vdir.divideScalar(l2);
          _q.setFromUnitVectors(_vup, _vdir);
          _s.set(1, l2, 1);
          _m4.compose(_vmid, _q, _s);
          chainBondsMesh.setMatrixAt(bondIdx++, _m4);
        }
        chainBondsMesh.instanceMatrix.needsUpdate = true;

        bridgeMesh.visible = s.isCrosslinked;
        if (s.isCrosslinked) {
          for (let b = 0; b < BRIDGE_COUNT; b++) {
            const idx = 2 + b * 4;
            _v1.copy(c1Pos[idx]);
            _v2.copy(c2Pos[idx]);
            _vmid.addVectors(_v1, _v2).multiplyScalar(0.5);
            _vdir.subVectors(_v2, _v1);
            const len = _vdir.length() || 0.001;
            _vdir.divideScalar(len);
            _q.setFromUnitVectors(_vup, _vdir);
            _s.set(1, len, 1);
            _m4.compose(_vmid, _q, _s);
            bridgeMesh.setMatrixAt(b, _m4);
          }
          bridgeMesh.instanceMatrix.needsUpdate = true;
        }
      } else if (s.mode === 'injection') {
        const activeStage: MoldingStage =
          s.autoCycle && !prefersReducedMotion
            ? ((Math.floor(elapsed / 2.6) % 4) as MoldingStage)
            : s.moldingStage;

        // Smooth targets per cycle stage
        const targetScrewX =
          activeStage === 0
            ? -1.65
            : activeStage === 1
            ? -1.55
            : activeStage === 2
            ? -0.95
            : -1.35;
        const targetPlatenOffset = activeStage === 3 ? 1.15 : 0;
        const targetPartOffset = activeStage === 3 ? -0.45 : 0;

        screwSlidePos = THREE.MathUtils.damp(screwSlidePos, targetScrewX, 5.5, delta);
        platenOpenOffset = THREE.MathUtils.damp(
          platenOpenOffset,
          targetPlatenOffset,
          5.0,
          delta
        );
        partEjectOffset = THREE.MathUtils.damp(
          partEjectOffset,
          targetPartOffset,
          4.5,
          delta
        );

        screwGroup.position.x = screwSlidePos;
        if (!prefersReducedMotion && (activeStage === 0 || activeStage === 1)) {
          screwGroup.rotation.x += delta * 4.5;
        }

        movingPlaten.position.x = 2.45 + platenOpenOffset;
        moldedPart.visible = activeStage >= 2;
        moldedPart.position.set(1.98 + platenOpenOffset * 0.45, partEjectOffset, 0);

        const meltScale = activeStage === 1 ? 1.15 : activeStage === 2 ? 0.55 : 0.75;
        meltShot.scale.set(1, meltScale, 1);
      } else if (s.mode === 'extrusion') {
        const speedFactor = (s.screwRpm / 60) * (prefersReducedMotion ? 0 : 1);
        for (let i = 0; i < EXT_GRANULES; i++) {
          const phase = ((i / EXT_GRANULES) + elapsed * 0.14 * speedFactor) % 1;
          const angle = phase * Math.PI * 2;
          // Circular recycling trajectory feeding back to hopper
          const gx = 0.5 + Math.cos(angle) * 3.6;
          const gz = Math.sin(angle) * 1.4;
          const gy = phase < 0.5 ? -0.2 : 0.8 * Math.sin((phase - 0.5) * Math.PI * 2);
          _m4.makeTranslation(gx, gy, gz);
          extGranuleMesh.setMatrixAt(i, _m4);
        }
        extGranuleMesh.instanceMatrix.needsUpdate = true;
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

    const onControlChange = () => {
      if (prefersReducedMotion) renderer.render(scene, camera);
    };
    controls.addEventListener('change', onControlChange);

    const onResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 880;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (prefersReducedMotion) renderer.render(scene, camera);
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(timerId);
      resizeObserver.disconnect();
      controls.removeEventListener('change', onControlChange);
      controls.dispose();
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      disposeSceneResources(scene);
      envTex.dispose();
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, [webglSupported]);

  const stageNames = [
    '01. Hopper Feed',
    '02. Plastication',
    '03. Injection & Pack',
    '04. Cool & Eject',
  ];

  return (
    <div className="relative w-full h-[520px] lg:h-[580px] rounded-xl border border-white/10 bg-[#12171D] overflow-hidden">
      {/* Isolated WebGL Container */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D plastic engineering material lab"
      />

      {(!webglSupported || contextLost) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#14191F]">
          <p className="text-sm font-medium text-[#F2F4F5]">
            3D Laboratory Viewport Unavailable
          </p>
          <p className="text-xs text-[#A1ABB4] mt-1 max-w-md">
            Your browser or graphics context paused WebGL rendering. Use the process schematic below to explore polymer stages.
          </p>
        </div>
      )}

      {/* Minimal Top-Left Spec Readout (unobstructed center) */}
      <div className="pointer-events-none absolute top-4 left-4 bg-[#141920]/95 border border-white/10 rounded-lg px-3.5 py-2">
        <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#25D9D0]">
          {mode === 'chain' && 'Macromolecular Mobility'}
          {mode === 'injection' && 'Reciprocating Screw Injection Unit'}
          {mode === 'extrusion' && 'Extrusion & Circular Pellet Recovery'}
        </p>
        <p className="text-xs text-[#A1ABB4] mt-0.5 font-mono-tech tabular-nums">
          {mode === 'chain' &&
            `T = ${temperature}°C · ${isCrosslinked ? 'Thermoset Cross-Linked' : 'Linear Thermoplastic'}`}
          {mode === 'injection' &&
            `${autoCycle ? 'Auto-Cycle Active' : stageNames[moldingStage]}`}
          {mode === 'extrusion' && `Screw Speed: ${screwRpm} RPM`}
        </p>
      </div>

      {/* Unified Collapsible Bottom Control Dock (per Three.js Skill §5) */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 w-[min(920px,94%)] transition-transform duration-200 ease-out ${
          dockCollapsed ? 'bottom-3 translate-y-[calc(100%-34px)]' : 'bottom-4 translate-y-0'
        }`}
      >
        <div className="flex justify-center mb-1.5">
          <button
            type="button"
            onClick={() => setDockCollapsed((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#181F27] border border-white/10 text-xs font-medium text-[#A1ABB4] hover:text-[#F2F4F5] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D9D0]"
          >
            {dockCollapsed ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" /> Show Controls
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" /> Hide Controls
              </>
            )}
          </button>
        </div>

        <div className="bg-[#161C24]/95 border border-white/10 rounded-xl p-3 sm:p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          {/* Experiment Switcher */}
          <div className="flex items-center gap-1 bg-[#101418] p-1 rounded-lg border border-white/5 overflow-x-auto">
            {(
              [
                { id: 'chain', label: 'Polymer Chain' },
                { id: 'injection', label: 'Injection Molding' },
                { id: 'extrusion', label: 'Extrusion & Recycle' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onModeChange(tab.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D9D0] ${
                  mode === tab.id
                    ? 'bg-[#25D9D0] text-[#101418] font-semibold'
                    : 'text-[#A1ABB4] hover:text-[#F2F4F5]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Context-Specific Controls */}
          {mode === 'chain' && (
            <div className="flex flex-wrap items-center gap-4">
              <label className="flex items-center gap-3 text-xs text-[#A1ABB4]">
                <span className="whitespace-nowrap font-mono-tech">
                  Temp: <strong className="text-[#F2F4F5]">{temperature}°C</strong>
                </span>
                <input
                  type="range"
                  min={25}
                  max={240}
                  value={temperature}
                  onChange={(e) => onTemperatureChange(Number(e.target.value))}
                  className="w-28 sm:w-36 accent-[#25D9D0] cursor-pointer"
                />
              </label>
              <button
                type="button"
                onClick={() => onCrosslinkToggle(!isCrosslinked)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium border whitespace-nowrap shrink-0 transition-colors ${
                  isCrosslinked
                    ? 'bg-[#FF8C42]/15 border-[#FF8C42]/50 text-[#FF8C42]'
                    : 'bg-[#101418] border-white/10 text-[#A1ABB4] hover:text-[#F2F4F5]'
                }`}
              >
                {isCrosslinked ? 'Cross-Links: Active' : 'Add Cross-Links'}
              </button>
            </div>
          )}

          {mode === 'injection' && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onAutoCycleToggle(!autoCycle)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium border whitespace-nowrap shrink-0 ${
                  autoCycle
                    ? 'bg-[#25D9D0]/15 border-[#25D9D0]/40 text-[#25D9D0]'
                    : 'bg-[#101418] border-white/10 text-[#A1ABB4]'
                }`}
              >
                {autoCycle ? (
                  <>
                    <Pause className="w-3.5 h-3.5" /> Auto
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" /> Manual
                  </>
                )}
              </button>
              <div className="flex items-center gap-1 flex-wrap">
                {stageNames.map((label, idx) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      onAutoCycleToggle(false);
                      onMoldingStageChange(idx as MoldingStage);
                    }}
                    className={`px-2.5 py-1 rounded text-[11px] font-mono-tech whitespace-nowrap shrink-0 transition-colors ${
                      !autoCycle && moldingStage === idx
                        ? 'bg-[#FF8C42] text-[#101418] font-semibold'
                        : 'bg-[#101418] text-[#A1ABB4] hover:text-[#F2F4F5]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {mode === 'extrusion' && (
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-3 text-xs text-[#A1ABB4]">
                <span className="whitespace-nowrap font-mono-tech">
                  Screw RPM: <strong className="text-[#F2F4F5]">{screwRpm}</strong>
                </span>
                <input
                  type="range"
                  min={15}
                  max={120}
                  value={screwRpm}
                  onChange={(e) => onScrewRpmChange(Number(e.target.value))}
                  className="w-32 sm:w-40 accent-[#25D9D0] cursor-pointer"
                />
              </label>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
