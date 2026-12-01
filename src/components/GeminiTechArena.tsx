import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  GEMINI_MODELS,
  getGeminiModelById,
  GeminiModelId,
} from '../data/geminiModels';
import {
  Cpu,
  Layers,
  Network,
  Brain,
  Sparkles,
  Gauge,
  Trophy,
  Zap,
  Lock,
  Radio,
  Flag,
  Move3d,
} from 'lucide-react';

type ArenaTab = 'cockpit' | 'benchmark';
type ConceptId = 'context' | 'mcp' | 'thinking' | 'multimodal' | 'turbine';
type ThinkingLevel = 'low' | 'medium' | 'high' | 'xhigh';
type BenchmarkEventId = 'intelligence' | 'coding' | 'context' | 'speed';

interface BenchmarkEventMeta {
  id: BenchmarkEventId;
  label: string;
  subtitle: string;
  unit: string;
  maxScale: number;
  getValue: (m: (typeof GEMINI_MODELS)[number]) => number | null;
  getNote?: (m: (typeof GEMINI_MODELS)[number]) => string | undefined;
}

const BENCHMARK_EVENTS: BenchmarkEventMeta[] = [
  {
    id: 'intelligence',
    label: '종합 지능 AA',
    subtitle: 'Artificial Analysis 종합 지능 지수 (점)',
    unit: '점',
    maxScale: 72,
    getValue: (m) => m.aaIntelligence,
  },
  {
    id: 'coding',
    label: '에이전트 코딩',
    subtitle: '자율 버그 수정 & PR 생성 정확도 (%)',
    unit: '%',
    maxScale: 78,
    getValue: (m) => m.agenticCoding,
    getNote: (m) => m.agenticCodingNote,
  },
  {
    id: 'context',
    label: '초장문 맥락',
    subtitle: '장문 니들 인 어 헤이스택 정확도 (%)',
    unit: '%',
    maxScale: 108,
    getValue: (m) => m.longContext,
    getNote: (m) => m.longContextNote,
  },
  {
    id: 'speed',
    label: '출력 속도',
    subtitle: '초당 실시간 토큰 출력량 (tok/s)',
    unit: ' tok/s',
    maxScale: 190,
    getValue: (m) => m.speedTokPerSec,
  },
];

const THINKING_CONFIG: Record<
  ThinkingLevel,
  { label: string; rays: number; speed: number; desc: string; tokens: string }
> = {
  low: {
    label: 'low',
    rays: 2,
    speed: 0.028,
    desc: '단순 질의응답을 위한 최소 추론 경로 (초저지연)',
    tokens: '~256 Thinking Tokens',
  },
  medium: {
    label: 'medium',
    rays: 6,
    speed: 0.048,
    desc: '일상 업무와 문서 요약에 최적화된 균형 추론',
    tokens: '~2,048 Thinking Tokens',
  },
  high: {
    label: 'high',
    rays: 12,
    speed: 0.074,
    desc: '복합 코딩 및 논리 검증을 위한 다중 경로 반사 추론',
    tokens: '~8,192 Thinking Tokens',
  },
  xhigh: {
    label: 'xhigh',
    rays: 22,
    speed: 0.115,
    desc: '수학·아키텍처·심층 연구 난제를 돌파하는 초고밀도 입체 추론',
    tokens: '32,768+ Max Reasoning',
  },
};

const CONCEPT_TABS: {
  id: ConceptId;
  code: string;
  label: string;
  sub: string;
  icon: React.ReactNode;
}[] = [
  {
    id: 'context',
    code: '01',
    label: '컨텍스트 100만 토큰',
    sub: '3D 궤도 링 & 밀도 확장',
    icon: <Layers className="w-3.5 h-3.5" />,
  },
  {
    id: 'mcp',
    code: '02',
    label: 'MCP 툴 도킹',
    sub: '4대 외부 노드 광선 교신',
    icon: <Network className="w-3.5 h-3.5" />,
  },
  {
    id: 'thinking',
    code: '03',
    label: '추론 연산량 Thinking',
    sub: '3D 레이저 큐브 내부 반사',
    icon: <Brain className="w-3.5 h-3.5" />,
  },
  {
    id: 'multimodal',
    code: '04',
    label: '네이티브 멀티모달',
    sub: '4대 감각 스트림 프리즘 융합',
    icon: <Sparkles className="w-3.5 h-3.5" />,
  },
  {
    id: 'turbine',
    code: '05',
    label: '토큰 단가 & 속도',
    sub: '실시간 3D 터빈 RPM 비교',
    icon: <Gauge className="w-3.5 h-3.5" />,
  },
];

// Pre-allocated scratch helpers outside RAF loop (zero GC churn)
const _dummyMatrix = new THREE.Object3D();
const _vecA = new THREE.Vector3();
const _vecB = new THREE.Vector3();
const _vecMid = new THREE.Vector3();
const _upVec = new THREE.Vector3(0, 1, 0);
const _quat = new THREE.Quaternion();
const _colorTmp = new THREE.Color();

function createLabelSprite(text: string, accentHex: string): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 80;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(10, 14, 24, 0.92)';
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(14, 14, 228, 52, 26);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 26px Pretendard, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 128, 41);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(1.25, 0.39, 1);
  return sprite;
}

export const GeminiTechArena: React.FC = () => {
  const [arenaTab, setArenaTab] = useState<ArenaTab>('cockpit');
  const [concept, setConcept] = useState<ConceptId>('context');

  // Cockpit Interactive Controls State
  const [contextTokensK, setContextTokensK] = useState<number>(1000); // 32 ~ 2000
  const [mcpEnabled, setMcpEnabled] = useState<boolean>(true);
  const [thinkingLevel, setThinkingLevel] = useState<ThinkingLevel>('high');
  const [modalities, setModalities] = useState({
    text: true,
    image: true,
    audio: true,
    video: true,
  });
  const [fusionBurstTick, setFusionBurstTick] = useState<number>(0);
  const [turbineModelId, setTurbineModelId] = useState<GeminiModelId>('gemini-4-neon');

  // Benchmark Interactive Controls State
  const [activeEventId, setActiveEventId] = useState<BenchmarkEventId>('intelligence');
  const [raceGeneration, setRaceGeneration] = useState<number>(1);
  const [raceProgressMap, setRaceProgressMap] = useState<Record<string, number>>({});
  const [isRacing, setIsRacing] = useState<boolean>(true);

  const threeMountRef = useRef<HTMLDivElement | null>(null);
  const raceCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Live state ref read by Three.js RAF loop without tearing down WebGL context
  const cockpitStateRef = useRef({
    concept,
    contextTokensK,
    mcpEnabled,
    thinkingLevel,
    modalities,
    fusionBurstTick,
    turbineModelId,
  });

  useEffect(() => {
    cockpitStateRef.current = {
      concept,
      contextTokensK,
      mcpEnabled,
      thinkingLevel,
      modalities,
      fusionBurstTick,
      turbineModelId,
    };
  }, [concept, contextTokensK, mcpEnabled, thinkingLevel, modalities, fusionBurstTick, turbineModelId]);

  const selectedTurbineModel = useMemo(
    () => getGeminiModelById(turbineModelId),
    [turbineModelId]
  );

  const activeEvent = useMemo(
    () => BENCHMARK_EVENTS.find((e) => e.id === activeEventId) || BENCHMARK_EVENTS[0],
    [activeEventId]
  );

  // =========================================================================
  // TAB 1: REAL THREE.JS WEBGL 3D ENGINE COCKPIT (OrbitControls + 5 Modes)
  // =========================================================================
  useEffect(() => {
    if (arenaTab !== 'cockpit') return;
    const container = threeMountRef.current;
    if (!container) return;

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 440);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });

    // Software WebGL detection for SwiftShader / headless environments
    const gl = renderer.getContext();
    const dbgInfo = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererStr = dbgInfo ? String(gl.getParameter(dbgInfo.UNMASKED_RENDERER_WEBGL)) : '';
    const isSoftwareGl = /SwiftShader|llvmpipe|Software/i.test(rendererStr);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSoftwareGl ? 1 : 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#070a12');
    scene.fog = new THREE.FogExp2('#070a12', 0.055);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 2.2, 7.4);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.minDistance = 4.2;
    controls.maxDistance = 12.5;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.55;

    // Lighting rig: warm key + cool rim + soft hemisphere + dynamic core point light
    const hemiLight = new THREE.HemisphereLight('#c7d2fe', '#0f172a', 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#fff7ed', 2.4);
    keyLight.position.set(5, 7, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#38bdf8', 1.5);
    rimLight.position.set(-6, -2, -4);
    scene.add(rimLight);

    const corePointLight = new THREE.PointLight('#00f5d4', 3.5, 14);
    scene.add(corePointLight);

    // Subtle spatial floor grid ring
    const floorGrid = new THREE.GridHelper(16, 24, '#1e293b', '#0f172a');
    floorGrid.position.y = -2.45;
    scene.add(floorGrid);

    // Ambient distant starfield points
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(300 * 3);
    for (let i = 0; i < 300; i++) {
      const r = 10 + Math.random() * 14;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.cos(phi);
      starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: '#64748b',
      size: 0.055,
      transparent: true,
      opacity: 0.65,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // =========================================================================
    // MODE 1 GROUP: CONTEXT WINDOW (3D Composite Core + 6 Torus Rings + 600 Instanced Nodes)
    // =========================================================================
    const contextGroup = new THREE.Group();
    scene.add(contextGroup);

    const coreComposite = new THREE.Group();
    const innerCrystalMat = new THREE.MeshPhysicalMaterial({
      color: '#00f5d4',
      emissive: '#00a896',
      emissiveIntensity: 0.75,
      roughness: 0.12,
      metalness: 0.2,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
    });
    const innerCrystal = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.68, 1),
      innerCrystalMat
    );
    coreComposite.add(innerCrystal);

    const cageMat = new THREE.MeshStandardMaterial({
      color: '#e2e8f0',
      metalness: 0.88,
      roughness: 0.22,
      wireframe: true,
    });
    const coreCage = new THREE.Mesh(new THREE.IcosahedronGeometry(0.84, 1), cageMat);
    coreComposite.add(coreCage);

    const gimbalMat = new THREE.MeshStandardMaterial({
      color: '#94a3b8',
      metalness: 0.9,
      roughness: 0.2,
    });
    const gimbal1 = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.025, 16, 64), gimbalMat);
    const gimbal2 = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.02, 16, 64), gimbalMat);
    gimbal2.rotation.x = Math.PI / 2.2;
    coreComposite.add(gimbal1, gimbal2);
    contextGroup.add(coreComposite);

    const ctxRingMeshes: THREE.Mesh[] = [];
    const ctxRingConfigs = [
      { r: 1.55, tiltX: 0.35, tiltZ: 0.2, color: '#00f5d4' },
      { r: 1.95, tiltX: -0.65, tiltZ: 0.5, color: '#c084fc' },
      { r: 2.35, tiltX: 0.85, tiltZ: -0.45, color: '#38bdf8' },
      { r: 2.75, tiltX: -0.35, tiltZ: 0.9, color: '#00f5d4' },
      { r: 3.15, tiltX: 0.55, tiltZ: -0.8, color: '#f472b6' },
      { r: 3.55, tiltX: -0.9, tiltZ: 0.15, color: '#a78bfa' },
    ];
    ctxRingConfigs.forEach((cfg) => {
      const mat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        emissive: cfg.color,
        emissiveIntensity: 0.55,
        metalness: 0.5,
        roughness: 0.25,
        transparent: true,
        opacity: 0.72,
      });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(cfg.r, 0.018, 12, 96), mat);
      ring.rotation.set(cfg.tiltX, 0, cfg.tiltZ);
      contextGroup.add(ring);
      ctxRingMeshes.push(ring);
    });

    const MAX_CTX_PARTICLES = 540;
    const ctxOrbGeo = new THREE.SphereGeometry(0.045, 8, 8);
    const ctxOrbMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
    const ctxInstanced = new THREE.InstancedMesh(ctxOrbGeo, ctxOrbMat, MAX_CTX_PARTICLES);
    ctxInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    const ctxParticleData = Array.from({ length: MAX_CTX_PARTICLES }, (_, i) => {
      const ringIdx = i % 6;
      const palette = ['#00f5d4', '#c084fc', '#38bdf8', '#f472b6'];
      _colorTmp.set(palette[i % palette.length]);
      ctxInstanced.setColorAt(i, _colorTmp);
      return {
        ringIdx,
        angle: Math.random() * Math.PI * 2,
        speed: (0.012 + Math.random() * 0.014) * (i % 2 === 0 ? 1 : -1),
        radialOffset: (Math.random() - 0.5) * 0.14,
        scale: 0.65 + Math.random() * 0.9,
      };
    });
    if (ctxInstanced.instanceColor) ctxInstanced.instanceColor.needsUpdate = true;
    contextGroup.add(ctxInstanced);

    // =========================================================================
    // MODE 2 GROUP: MCP PROTOCOL (Central Hub + 4 3D Tool Pods + Laser Beams & Packets)
    // =========================================================================
    const mcpGroup = new THREE.Group();
    scene.add(mcpGroup);

    const mcpHub = new THREE.Group();
    const mcpHubBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.75, 0.85, 0.45, 8),
      new THREE.MeshStandardMaterial({
        color: '#1e293b',
        metalness: 0.85,
        roughness: 0.22,
      })
    );
    const mcpHubCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.46, 24, 24),
      new THREE.MeshStandardMaterial({
        color: '#00f5d4',
        emissive: '#00f5d4',
        emissiveIntensity: 0.9,
        roughness: 0.15,
      })
    );
    mcpHubCore.position.y = 0.22;
    const mcpHubRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.92, 0.03, 14, 48),
      new THREE.MeshStandardMaterial({
        color: '#00f5d4',
        emissive: '#00f5d4',
        emissiveIntensity: 0.5,
      })
    );
    mcpHubRing.rotation.x = Math.PI / 2;
    mcpHub.add(mcpHubBody, mcpHubCore, mcpHubRing);
    mcpGroup.add(mcpHub);

    const mcpPodMeta = [
      { label: '터미널', color: '#00f5d4', angle: Math.PI * 0.25, y: 0.55 },
      { label: '파일', color: '#c084fc', angle: Math.PI * 0.75, y: -0.45 },
      { label: 'DB', color: '#4ade80', angle: Math.PI * 1.25, y: 0.45 },
      { label: '웹', color: '#fbbf24', angle: Math.PI * 1.75, y: -0.5 },
    ];

    const mcpPods: {
      group: THREE.Group;
      beaconMat: THREE.MeshStandardMaterial;
      beam: THREE.Mesh;
      beamMat: THREE.MeshBasicMaterial;
      baseAngle: number;
      baseY: number;
      color: string;
    }[] = [];

    mcpPodMeta.forEach((meta) => {
      const pod = new THREE.Group();
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(0.36, 0.44, 0.3, 6),
        new THREE.MeshStandardMaterial({
          color: '#1e293b',
          metalness: 0.82,
          roughness: 0.28,
        })
      );
      const collar = new THREE.Mesh(
        new THREE.TorusGeometry(0.38, 0.025, 10, 32),
        new THREE.MeshStandardMaterial({
          color: meta.color,
          emissive: meta.color,
          emissiveIntensity: 0.5,
        })
      );
      collar.rotation.x = Math.PI / 2;
      collar.position.y = 0.16;

      const beaconMat = new THREE.MeshStandardMaterial({
        color: meta.color,
        emissive: meta.color,
        emissiveIntensity: 0.9,
        roughness: 0.15,
      });
      const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), beaconMat);
      beacon.position.y = 0.46;

      const label = createLabelSprite(meta.label, meta.color);
      label.position.set(0, 0.98, 0);

      pod.add(base, collar, beacon, label);
      mcpGroup.add(pod);

      const beamMat = new THREE.MeshBasicMaterial({
        color: meta.color,
        transparent: true,
        opacity: 0.42,
      });
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1, 8), beamMat);
      mcpGroup.add(beam);

      mcpPods.push({
        group: pod,
        beaconMat,
        beam,
        beamMat,
        baseAngle: meta.angle,
        baseY: meta.y,
        color: meta.color,
      });
    });

    const mcpPackets: {
      mesh: THREE.Mesh;
      podIdx: number;
      t: number;
      dir: 1 | -1;
      speed: number;
    }[] = [];
    for (let i = 0; i < 16; i++) {
      const podIdx = i % 4;
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.085, 12, 12),
        new THREE.MeshBasicMaterial({ color: mcpPodMeta[podIdx].color })
      );
      mcpGroup.add(mesh);
      mcpPackets.push({
        mesh,
        podIdx,
        t: Math.random(),
        dir: i % 2 === 0 ? 1 : -1,
        speed: 0.015 + (i % 4) * 0.004,
      });
    }

    // =========================================================================
    // MODE 3 GROUP: THINKING EFFORT (3D Wireframe Cube + Bouncing Laser Rays)
    // =========================================================================
    const thinkingGroup = new THREE.Group();
    scene.add(thinkingGroup);

    const CUBE_HALF = 1.65;
    const cubeBoxGeo = new THREE.BoxGeometry(CUBE_HALF * 2, CUBE_HALF * 2, CUBE_HALF * 2);
    const cubeEdgesGeo = new THREE.EdgesGeometry(cubeBoxGeo);
    const cubeEdgesMat = new THREE.LineBasicMaterial({
      color: '#38bdf8',
      transparent: true,
      opacity: 0.72,
    });
    const cubeWireframe = new THREE.LineSegments(cubeEdgesGeo, cubeEdgesMat);
    thinkingGroup.add(cubeWireframe);

    const cubeGlass = new THREE.Mesh(
      cubeBoxGeo,
      new THREE.MeshPhysicalMaterial({
        color: '#0f172a',
        transparent: true,
        opacity: 0.14,
        roughness: 0.1,
        metalness: 0.1,
        depthWrite: false,
      })
    );
    thinkingGroup.add(cubeGlass);

    // 8 Metallic Corner Nodes on Cube
    const cornerGeo = new THREE.SphereGeometry(0.075, 12, 12);
    const cornerMat = new THREE.MeshStandardMaterial({
      color: '#ff3d8b',
      emissive: '#ff3d8b',
      emissiveIntensity: 0.85,
    });
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const corner = new THREE.Mesh(cornerGeo, cornerMat);
          corner.position.set(sx * CUBE_HALF, sy * CUBE_HALF, sz * CUBE_HALF);
          thinkingGroup.add(corner);
        }
      }
    }

    const MAX_RAYS = 22;
    const TRAIL_LEN = 22;
    const laserPalette = ['#00f5d4', '#ff3d8b', '#c084fc', '#38bdf8', '#fbbf24'];

    const thinkingRays = Array.from({ length: MAX_RAYS }, (_, i) => {
      const dir = new THREE.Vector3(
        Math.random() - 0.5,
        Math.random() - 0.5,
        Math.random() - 0.5
      ).normalize();
      const pos = new THREE.Vector3(
        (Math.random() - 0.5) * 2.2,
        (Math.random() - 0.5) * 2.2,
        (Math.random() - 0.5) * 2.2
      );

      const positions = new Float32Array(TRAIL_LEN * 3);
      for (let k = 0; k < TRAIL_LEN; k++) {
        positions[k * 3] = pos.x;
        positions[k * 3 + 1] = pos.y;
        positions[k * 3 + 2] = pos.z;
      }
      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const color = laserPalette[i % laserPalette.length];
      const line = new THREE.Line(
        lineGeo,
        new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.9 })
      );
      const head = new THREE.Mesh(
        new THREE.SphereGeometry(0.065, 10, 10),
        new THREE.MeshBasicMaterial({ color: '#ffffff' })
      );
      thinkingGroup.add(line, head);

      return { pos, dir, line, lineGeo, positions, head, historyCount: 1 };
    });

    // =========================================================================
    // MODE 4 GROUP: NATIVE MULTIMODAL (4 Emitter Pods + Helical Particles + Central Prism)
    // =========================================================================
    const multimodalGroup = new THREE.Group();
    scene.add(multimodalGroup);

    const prismMat = new THREE.MeshPhysicalMaterial({
      color: '#ffffff',
      emissive: '#38bdf8',
      emissiveIntensity: 0.45,
      metalness: 0.15,
      roughness: 0.08,
      clearcoat: 1,
      iridescence: 1,
    });
    const prismMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.85, 0), prismMat);
    const prismWire = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.95, 0),
      new THREE.MeshBasicMaterial({
        color: '#00f5d4',
        wireframe: true,
        transparent: true,
        opacity: 0.45,
      })
    );
    multimodalGroup.add(prismMesh, prismWire);

    const modalityChannels = [
      { key: 'text' as const, label: '텍스트', color: '#38bdf8', angle: Math.PI * 0.25, y: 0.9 },
      { key: 'image' as const, label: '이미지', color: '#ff3d8b', angle: Math.PI * 0.75, y: -0.7 },
      { key: 'audio' as const, label: '오디오', color: '#a3e635', angle: Math.PI * 1.25, y: 0.75 },
      { key: 'video' as const, label: '비디오', color: '#c084fc', angle: Math.PI * 1.75, y: -0.85 },
    ];

    const modalityPods = modalityChannels.map((ch) => {
      const dist = 2.95;
      const g = new THREE.Group();
      g.position.set(Math.cos(ch.angle) * dist, ch.y, Math.sin(ch.angle) * dist);
      const orbMat = new THREE.MeshStandardMaterial({
        color: ch.color,
        emissive: ch.color,
        emissiveIntensity: 0.85,
      });
      const orb = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 0), orbMat);
      const sprite = createLabelSprite(ch.label, ch.color);
      sprite.position.set(0, 0.56, 0);
      g.add(orb, sprite);
      multimodalGroup.add(g);
      return { ...ch, group: g, orbMat };
    });

    const MM_PARTICLES = 160;
    const mmGeo = new THREE.SphereGeometry(0.055, 8, 8);
    const mmMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
    const mmInstanced = new THREE.InstancedMesh(mmGeo, mmMat, MM_PARTICLES);
    mmInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    const mmData = Array.from({ length: MM_PARTICLES }, (_, i) => {
      const chIdx = i % 4;
      _colorTmp.set(modalityChannels[chIdx].color);
      mmInstanced.setColorAt(i, _colorTmp);
      return {
        chIdx,
        progress: Math.random(),
        speed: 0.009 + Math.random() * 0.008,
        helixOffset: (Math.random() - 0.5) * 0.45,
      };
    });
    if (mmInstanced.instanceColor) mmInstanced.instanceColor.needsUpdate = true;
    multimodalGroup.add(mmInstanced);

    const shockwaves: { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; scale: number; alpha: number }[] = [];
    for (let i = 0; i < 4; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: '#00f5d4',
        transparent: true,
        opacity: 0,
      });
      const mesh = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.025, 10, 64), mat);
      mesh.rotation.x = Math.PI / 2;
      multimodalGroup.add(mesh);
      shockwaves.push({ mesh, mat, scale: 1, alpha: 0 });
    }
    let lastBurstSeen = cockpitStateRef.current.fusionBurstTick;
    let nextWaveCursor = 0;

    // =========================================================================
    // MODE 5 GROUP: TURBINE (Multi-blade 3D Rotor + Stator Housing + Airflow)
    // =========================================================================
    const turbineGroup = new THREE.Group();
    scene.add(turbineGroup);

    const statorMat = new THREE.MeshStandardMaterial({
      color: '#1e293b',
      metalness: 0.88,
      roughness: 0.22,
    });
    const outerShroud = new THREE.Mesh(
      new THREE.TorusGeometry(2.25, 0.14, 18, 72),
      statorMat
    );
    const accentShroudMat = new THREE.MeshStandardMaterial({
      color: '#00f5d4',
      emissive: '#00f5d4',
      emissiveIntensity: 0.65,
      roughness: 0.2,
    });
    const accentShroud = new THREE.Mesh(
      new THREE.TorusGeometry(2.08, 0.04, 12, 72),
      accentShroudMat
    );
    turbineGroup.add(outerShroud, accentShroud);

    const rotorGroup = new THREE.Group();
    const hubCone = new THREE.Mesh(
      new THREE.ConeGeometry(0.55, 1.15, 24),
      new THREE.MeshStandardMaterial({
        color: '#e2e8f0',
        metalness: 0.9,
        roughness: 0.18,
      })
    );
    hubCone.rotation.x = Math.PI / 2;
    hubCone.position.z = 0.25;
    rotorGroup.add(hubCone);

    const bladeGeo = new THREE.BoxGeometry(0.22, 1.45, 0.055);
    const bladeMat = new THREE.MeshStandardMaterial({
      color: '#00f5d4',
      emissive: '#00f5d4',
      emissiveIntensity: 0.35,
      metalness: 0.78,
      roughness: 0.2,
    });
    const BLADE_COUNT = 14;
    for (let i = 0; i < BLADE_COUNT; i++) {
      const bladeWrap = new THREE.Group();
      bladeWrap.rotation.z = (i * Math.PI * 2) / BLADE_COUNT;
      const blade = new THREE.Mesh(bladeGeo, bladeMat);
      blade.position.y = 1.22;
      blade.rotation.y = 0.42;
      bladeWrap.add(blade);
      rotorGroup.add(bladeWrap);
    }
    turbineGroup.add(rotorGroup);

    const counterRotor = new THREE.Group();
    const innerBladeGeo = new THREE.BoxGeometry(0.14, 0.88, 0.04);
    const innerBladeMat = new THREE.MeshStandardMaterial({
      color: '#f8fafc',
      metalness: 0.85,
      roughness: 0.2,
    });
    for (let i = 0; i < 10; i++) {
      const wrap = new THREE.Group();
      wrap.rotation.z = (i * Math.PI * 2) / 10;
      const b = new THREE.Mesh(innerBladeGeo, innerBladeMat);
      b.position.y = 0.88;
      b.rotation.y = -0.35;
      wrap.add(b);
      counterRotor.add(wrap);
    }
    counterRotor.position.z = -0.35;
    turbineGroup.add(counterRotor);

    // Airflow wind streak particles
    const AIR_COUNT = 48;
    const airGeo = new THREE.BoxGeometry(0.035, 0.035, 0.48);
    const airMat = new THREE.MeshBasicMaterial({
      color: '#00f5d4',
      transparent: true,
      opacity: 0.65,
    });
    const airInstanced = new THREE.InstancedMesh(airGeo, airMat, AIR_COUNT);
    airInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    const airData = Array.from({ length: AIR_COUNT }, () => ({
      angle: Math.random() * Math.PI * 2,
      radius: 0.7 + Math.random() * 1.35,
      z: -3 + Math.random() * 6,
    }));
    turbineGroup.add(airInstanced);

    // ResizeObserver for crisp WebGL sizing
    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 320);
      const h = Math.max(container.clientHeight, 440);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    let animId = 0;
    let time = 0;

    const animate = () => {
      time += 0.016;
      const st = cockpitStateRef.current;

      // Toggle active 3D sub-scene visibility cleanly without remounting WebGL
      contextGroup.visible = st.concept === 'context';
      mcpGroup.visible = st.concept === 'mcp';
      thinkingGroup.visible = st.concept === 'thinking';
      multimodalGroup.visible = st.concept === 'multimodal';
      turbineGroup.visible = st.concept === 'turbine';

      stars.rotation.y += 0.0008;

      if (st.concept === 'context') {
        corePointLight.color.set('#00f5d4');
        const ratio = (st.contextTokensK - 32) / (2000 - 32);
        const activeRings = Math.max(1, Math.round(1 + ratio * 5));
        const activeParticles = Math.round(45 + ratio * (MAX_CTX_PARTICLES - 45));

        coreComposite.rotation.y += 0.01;
        coreComposite.rotation.x = Math.sin(time * 0.7) * 0.22;
        gimbal1.rotation.x += 0.014;
        gimbal2.rotation.y -= 0.018;
        const pulseScale = 1 + Math.sin(time * 3) * 0.04;
        innerCrystal.scale.setScalar(pulseScale);

        ctxRingMeshes.forEach((ring, rIdx) => {
          ring.visible = rIdx < activeRings;
          if (ring.visible) {
            ring.rotation.y += 0.004 * (rIdx % 2 === 0 ? 1 : -1);
          }
        });

        ctxInstanced.count = activeParticles;
        for (let i = 0; i < activeParticles; i++) {
          const pd = ctxParticleData[i];
          const ringIdx = pd.ringIdx % activeRings;
          const cfg = ctxRingConfigs[ringIdx];
          pd.angle += pd.speed * (1 + ratio * 0.75);

          const ringMesh = ctxRingMeshes[ringIdx];
          const r = cfg.r + pd.radialOffset;
          _vecA.set(Math.cos(pd.angle) * r, Math.sin(pd.angle) * r, 0);
          _vecA.applyEuler(ringMesh.rotation);

          _dummyMatrix.position.copy(_vecA);
          _dummyMatrix.scale.setScalar(pd.scale);
          _dummyMatrix.updateMatrix();
          ctxInstanced.setMatrixAt(i, _dummyMatrix.matrix);
        }
        ctxInstanced.instanceMatrix.needsUpdate = true;
      } else if (st.concept === 'mcp') {
        corePointLight.color.set(st.mcpEnabled ? '#00f5d4' : '#475569');
        mcpHub.rotation.y += st.mcpEnabled ? 0.015 : 0.003;
        mcpHubCore.scale.setScalar(st.mcpEnabled ? 1 + Math.sin(time * 4) * 0.06 : 0.9);

        const orbitDist = st.mcpEnabled ? 2.65 : 3.25;
        mcpPods.forEach((pod, idx) => {
          const curAngle = pod.baseAngle + time * (st.mcpEnabled ? 0.22 : 0.06);
          const curY = pod.baseY + Math.sin(time * 1.5 + idx * 1.4) * 0.14;
          pod.group.position.set(
            Math.cos(curAngle) * orbitDist,
            curY,
            Math.sin(curAngle) * orbitDist
          );
          pod.group.rotation.y = -curAngle;
          pod.beaconMat.emissiveIntensity = st.mcpEnabled ? 0.95 : 0.18;

          // Update 3D docking laser beam cylinder between (0, 0.2, 0) and pod position
          _vecA.set(0, 0.2, 0);
          _vecB.copy(pod.group.position).add(_vecMid.set(0, 0.2, 0));
          const len = _vecA.distanceTo(_vecB);
          pod.beam.position.copy(_vecA).lerp(_vecB, 0.5);
          pod.beam.scale.set(1, len, 1);
          _vecMid.subVectors(_vecB, _vecA).normalize();
          _quat.setFromUnitVectors(_upVec, _vecMid);
          pod.beam.quaternion.copy(_quat);
          pod.beamMat.opacity = st.mcpEnabled ? 0.45 : 0.08;
        });

        mcpPackets.forEach((pkt) => {
          pkt.mesh.visible = st.mcpEnabled;
          if (!st.mcpEnabled) return;
          pkt.t += pkt.speed * pkt.dir;
          if (pkt.t >= 1) {
            pkt.t = 1;
            pkt.dir = -1;
          } else if (pkt.t <= 0) {
            pkt.t = 0;
            pkt.dir = 1;
          }
          const podPos = mcpPods[pkt.podIdx].group.position;
          _vecA.set(0, 0.2, 0);
          _vecB.copy(podPos);
          _vecB.y += 0.25;
          pkt.mesh.position.lerpVectors(_vecA, _vecB, pkt.t);
          pkt.mesh.position.y += Math.sin(pkt.t * Math.PI) * 0.35 * pkt.dir;
        });
      } else if (st.concept === 'thinking') {
        const cfg = THINKING_CONFIG[st.thinkingLevel];
        corePointLight.color.set(st.thinkingLevel === 'xhigh' ? '#ff3d8b' : '#38bdf8');
        cubeEdgesMat.color.set(st.thinkingLevel === 'xhigh' ? '#ff3d8b' : '#38bdf8');
        thinkingGroup.rotation.y += st.thinkingLevel === 'xhigh' ? 0.008 : 0.003;

        const limit = CUBE_HALF - 0.06;
        for (let i = 0; i < MAX_RAYS; i++) {
          const ray = thinkingRays[i];
          const active = i < cfg.rays;
          ray.line.visible = active;
          ray.head.visible = active;
          if (!active) continue;

          ray.pos.addScaledVector(ray.dir, cfg.speed);
          if (ray.pos.x > limit || ray.pos.x < -limit) {
            ray.dir.x *= -1;
            ray.pos.x = THREE.MathUtils.clamp(ray.pos.x, -limit, limit);
          }
          if (ray.pos.y > limit || ray.pos.y < -limit) {
            ray.dir.y *= -1;
            ray.pos.y = THREE.MathUtils.clamp(ray.pos.y, -limit, limit);
          }
          if (ray.pos.z > limit || ray.pos.z < -limit) {
            ray.dir.z *= -1;
            ray.pos.z = THREE.MathUtils.clamp(ray.pos.z, -limit, limit);
          }

          // Shift trail buffer backwards (zero allocations)
          for (let k = TRAIL_LEN - 1; k > 0; k--) {
            ray.positions[k * 3] = ray.positions[(k - 1) * 3];
            ray.positions[k * 3 + 1] = ray.positions[(k - 1) * 3 + 1];
            ray.positions[k * 3 + 2] = ray.positions[(k - 1) * 3 + 2];
          }
          ray.positions[0] = ray.pos.x;
          ray.positions[1] = ray.pos.y;
          ray.positions[2] = ray.pos.z;
          ray.historyCount = Math.min(TRAIL_LEN, ray.historyCount + 1);
          ray.lineGeo.setDrawRange(0, ray.historyCount);
          (ray.lineGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
          ray.head.position.copy(ray.pos);
        }
      } else if (st.concept === 'multimodal') {
        corePointLight.color.set('#38bdf8');
        prismMesh.rotation.y += 0.015;
        prismMesh.rotation.z = Math.sin(time) * 0.18;
        prismWire.rotation.y -= 0.012;

        const flags = [
          st.modalities.text,
          st.modalities.image,
          st.modalities.audio,
          st.modalities.video,
        ];

        modalityPods.forEach((pod, idx) => {
          const on = flags[idx];
          pod.orbMat.emissiveIntensity = on ? 0.95 : 0.08;
          pod.group.scale.setScalar(on ? 1 + Math.sin(time * 2.5 + idx) * 0.05 : 0.72);
        });

        if (st.fusionBurstTick !== lastBurstSeen) {
          lastBurstSeen = st.fusionBurstTick;
          const sw = shockwaves[nextWaveCursor % shockwaves.length];
          nextWaveCursor += 1;
          sw.scale = 0.8;
          sw.alpha = 1;
          sw.mat.color.set('#00f5d4');
        }

        for (let i = 0; i < MM_PARTICLES; i++) {
          const md = mmData[i];
          const active = flags[md.chIdx];
          if (!active) {
            _dummyMatrix.position.set(0, 0, 0);
            _dummyMatrix.scale.setScalar(0);
            _dummyMatrix.updateMatrix();
            mmInstanced.setMatrixAt(i, _dummyMatrix.matrix);
            continue;
          }
          md.progress += md.speed;
          if (md.progress >= 1) {
            md.progress = 0;
          }
          const ch = modalityPods[md.chIdx];
          const remain = 1 - md.progress;
          const spiral = ch.angle + md.progress * 2.4 + md.helixOffset;
          const radius = remain * 2.95;
          const py = ch.y * remain + Math.sin(md.progress * Math.PI * 2) * 0.22;

          _dummyMatrix.position.set(Math.cos(spiral) * radius, py, Math.sin(spiral) * radius);
          _dummyMatrix.scale.setScalar(0.65 + remain * 0.85);
          _dummyMatrix.updateMatrix();
          mmInstanced.setMatrixAt(i, _dummyMatrix.matrix);
        }
        mmInstanced.instanceMatrix.needsUpdate = true;

        shockwaves.forEach((sw) => {
          if (sw.alpha > 0) {
            sw.scale += 0.075;
            sw.alpha = Math.max(0, sw.alpha - 0.024);
            sw.mesh.scale.setScalar(sw.scale);
            sw.mat.opacity = sw.alpha;
          } else {
            sw.mat.opacity = 0;
          }
        });
      } else if (st.concept === 'turbine') {
        const model = getGeminiModelById(st.turbineModelId);
        corePointLight.color.set(model.color);
        accentShroudMat.color.set(model.color);
        accentShroudMat.emissive.set(model.color);
        bladeMat.color.set(model.color);
        bladeMat.emissive.set(model.color);
        airMat.color.set(model.color);

        const rpmFactor = model.speedTokPerSec / 40; // 1x at 40 tok/s, 4.25x at 170 tok/s
        rotorGroup.rotation.z -= 0.025 * rpmFactor;
        counterRotor.rotation.z += 0.018 * rpmFactor;

        for (let i = 0; i < AIR_COUNT; i++) {
          const ad = airData[i];
          ad.z += 0.045 * rpmFactor;
          ad.angle += 0.015 * rpmFactor;
          if (ad.z > 3) ad.z = -3;
          _dummyMatrix.position.set(
            Math.cos(ad.angle) * ad.radius,
            Math.sin(ad.angle) * ad.radius,
            ad.z
          );
          _dummyMatrix.scale.set(1, 1, 0.7 + rpmFactor * 0.45);
          _dummyMatrix.updateMatrix();
          airInstanced.setMatrixAt(i, _dummyMatrix.matrix);
        }
        airInstanced.instanceMatrix.needsUpdate = true;
      }

      controls.update();
      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      controls.dispose();
      pmremGenerator.dispose();
      envTarget.dispose();
      roomEnv.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points || obj instanceof THREE.Line) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        } else if (obj instanceof THREE.Sprite) {
          obj.material.map?.dispose();
          obj.material.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [arenaTab]);

  // =========================================================================
  // TAB 2: ATHLETICS 5-LANE BENCHMARK RACE CANVAS (Energy Orbs + Comet Trails)
  // =========================================================================
  useEffect(() => {
    if (arenaTab !== 'benchmark') return;
    const canvas = raceCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const eventMeta =
      BENCHMARK_EVENTS.find((e) => e.id === activeEventId) || BENCHMARK_EVENTS[0];
    const startTime = performance.now();
    const raceDuration = 1450;

    interface LaneSpark {
      x: number;
      y: number;
      vx: number;
      vy: number;
      alpha: number;
      color: string;
    }
    const sparks: LaneSpark[] = [];
    const trails: { x: number; y: number }[][] = GEMINI_MODELS.map(() => []);
    let lastLivePublish = 0;
    let raceFinishedNotified = false;

    const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

    const renderRace = (now: number) => {
      const elapsed = now - startTime;
      const rawT = Math.min(1, elapsed / raceDuration);
      const easedT = easeOutExpo(rawT);

      if (rawT >= 1 && !raceFinishedNotified) {
        raceFinishedNotified = true;
        setIsRacing(false);
      }

      // Athletics Stadium Track Surface Backdrop
      ctx.fillStyle = '#080b13';
      ctx.fillRect(0, 0, width, height);

      const leftPad = width < 560 ? 124 : 184;
      const rightPad = width < 560 ? 84 : 124;
      const trackWidth = Math.max(140, width - leftPad - rightPad);
      const topPad = 42;
      const bottomPad = 32;
      const laneAreaHeight = height - topPad - bottomPad;
      const laneH = laneAreaHeight / GEMINI_MODELS.length;

      // Subtle alternating tartan stadium lane bands
      GEMINI_MODELS.forEach((_, idx) => {
        const ly = topPad + idx * laneH;
        ctx.fillStyle = idx % 2 === 0 ? 'rgba(255,255,255,0.025)' : 'rgba(255,255,255,0.008)';
        ctx.fillRect(0, ly + 2, width, laneH - 4);
        // Lane divider stripe
        if (idx > 0) {
          ctx.strokeStyle = 'rgba(255,255,255,0.08)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(14, ly);
          ctx.lineTo(width - 14, ly);
          ctx.stroke();
        }
      });

      // Vertical stadium distance markers (0%, 25%, 50%, 75%, 100%)
      for (let g = 0; g <= 4; g++) {
        const gx = leftPad + (trackWidth * g) / 4;
        ctx.strokeStyle = g === 0 ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.08)';
        ctx.lineWidth = g === 0 ? 2 : 1;
        ctx.beginPath();
        ctx.moveTo(gx, topPad - 10);
        ctx.lineTo(gx, height - bottomPad + 6);
        ctx.stroke();

        const tickVal = Math.round((eventMeta.maxScale * g) / 4);
        ctx.fillStyle = g === 0 ? '#e2e8f0' : 'rgba(148,163,184,0.6)';
        ctx.font = '700 10px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(g === 0 ? 'START' : `${tickVal}${eventMeta.unit.trim()}`, gx, topPad - 18);
      }

      // Draw Gemini 3.1 Pro '전 세대 한계선' Vertical Barrier
      const legacyModel = getGeminiModelById('gemini-3.1-pro');
      const legacyVal = eventMeta.getValue(legacyModel);
      if (legacyVal !== null) {
        const legacyX = leftPad + (legacyVal / eventMeta.maxScale) * trackWidth;
        const pulse = 0.55 + Math.sin(now * 0.007) * 0.3;

        ctx.save();
        ctx.strokeStyle = `rgba(244, 63, 94, ${pulse})`;
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 5]);
        ctx.beginPath();
        ctx.moveTo(legacyX, topPad - 6);
        ctx.lineTo(legacyX, height - bottomPad + 8);
        ctx.stroke();

        const labelText = `전 세대 한계선 (${legacyVal}${eventMeta.unit.trim()})`;
        ctx.font = '700 10px Pretendard, sans-serif';
        const tw = ctx.measureText(labelText).width + 16;
        const lx = Math.min(width - tw - 10, Math.max(leftPad, legacyX - tw / 2));
        ctx.fillStyle = '#e11d48';
        ctx.beginPath();
        ctx.roundRect(lx, height - 24, tw, 18, 9);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(labelText, lx + tw / 2, height - 15);
        ctx.restore();
      }

      const nextScores: Record<string, number> = {};

      // Draw each of 5 stadium lanes
      GEMINI_MODELS.forEach((model, idx) => {
        const cy = topPad + idx * laneH + laneH / 2;
        const targetVal = eventMeta.getValue(model);
        const isNull = targetVal === null;

        // Lane Number Badge + Model Name on Left Starting Block
        ctx.save();
        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        ctx.beginPath();
        ctx.roundRect(12, cy - 11, 24, 22, 6);
        ctx.fill();
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '800 10px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`0${idx + 1}`, 24, cy);

        ctx.fillStyle = model.isLegacy ? '#94a3b8' : '#f8fafc';
        ctx.font = model.isLegacy ? '600 12px Pretendard, sans-serif' : '700 13px Pretendard, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(model.name, 44, cy - 7);

        ctx.fillStyle = model.color;
        ctx.font = '600 10px Pretendard, sans-serif';
        ctx.fillText(model.roleTitle, 44, cy + 9);
        ctx.restore();

        ctx.save();
        if (isNull) {
          // Dashed track + '상위권 비공개' badge
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
          ctx.lineWidth = 2.2;
          ctx.setLineDash([7, 7]);
          ctx.beginPath();
          ctx.moveTo(leftPad, cy);
          ctx.lineTo(leftPad + trackWidth, cy);
          ctx.stroke();

          const badgeX = leftPad + trackWidth * 0.56;
          ctx.setLineDash([]);
          ctx.fillStyle = 'rgba(74, 222, 128, 0.16)';
          ctx.strokeStyle = 'rgba(74, 222, 128, 0.5)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.roundRect(badgeX - 62, cy - 12, 124, 24, 12);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#86efac';
          ctx.font = '700 11px Pretendard, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('상위권 비공개', badgeX, cy);

          ctx.fillStyle = '#86efac';
          ctx.font = '700 11px Pretendard, sans-serif';
          ctx.textAlign = 'right';
          ctx.fillText('상위권 비공개', width - 14, cy);
        } else {
          // Solid track rail
          ctx.strokeStyle = 'rgba(255,255,255,0.1)';
          ctx.lineWidth = 7;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(leftPad, cy);
          ctx.lineTo(leftPad + trackWidth, cy);
          ctx.stroke();

          const currentRatio = (targetVal / eventMeta.maxScale) * easedT;
          const currentX = leftPad + currentRatio * trackWidth;
          nextScores[model.id] = Number((targetVal * easedT).toFixed(1));

          const laneTrail = trails[idx];
          if (rawT < 1) {
            laneTrail.push({ x: currentX, y: cy });
            if (laneTrail.length > 26) laneTrail.shift();
            if (Math.random() < 0.5) {
              sparks.push({
                x: currentX,
                y: cy + (Math.random() - 0.5) * 7,
                vx: -1.8 - Math.random() * 2.5,
                vy: (Math.random() - 0.5) * 1.4,
                alpha: 0.92,
                color: model.color,
              });
            }
          }

          // Track progress fill
          const beamGrad = ctx.createLinearGradient(leftPad, cy, currentX, cy);
          beamGrad.addColorStop(0, 'rgba(255,255,255,0.06)');
          beamGrad.addColorStop(0.7, model.glowColor);
          beamGrad.addColorStop(1, model.color);
          ctx.strokeStyle = beamGrad;
          ctx.lineWidth = model.isLegacy ? 4 : 6;
          ctx.beginPath();
          ctx.moveTo(leftPad, cy);
          ctx.lineTo(currentX, cy);
          ctx.stroke();

          // Comet streak tail during dash
          if (laneTrail.length > 1 && rawT < 0.99) {
            const tailStart = laneTrail[0];
            const tailGrad = ctx.createLinearGradient(tailStart.x, cy, currentX, cy);
            tailGrad.addColorStop(0, 'rgba(255,255,255,0)');
            tailGrad.addColorStop(1, '#ffffff');
            ctx.strokeStyle = tailGrad;
            ctx.lineWidth = 3.2;
            ctx.beginPath();
            ctx.moveTo(tailStart.x, cy);
            ctx.lineTo(currentX, cy);
            ctx.stroke();
          }

          // Glowing Energy Orb
          const orbR = model.isLegacy ? 6.5 : 9 + (rawT >= 1 ? Math.sin(now * 0.006 + idx) * 1.1 : 1.5);
          ctx.shadowBlur = model.isLegacy ? 8 : 20;
          ctx.shadowColor = model.color;
          ctx.fillStyle = model.color;
          ctx.beginPath();
          ctx.arc(currentX, cy, orbR, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(currentX, cy, orbR * 0.44, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;

          // Exact Score Readout at Lane End
          const displayNum =
            eventMeta.id === 'intelligence' || eventMeta.id === 'speed'
              ? Math.round(targetVal * easedT)
              : (targetVal * easedT).toFixed(1);
          ctx.fillStyle = model.isLegacy ? '#94a3b8' : '#ffffff';
          ctx.font = '800 13px monospace';
          ctx.textAlign = 'right';
          ctx.textBaseline = 'middle';
          ctx.fillText(`${model.shortName.replace('4 ', '')} ${displayNum}${eventMeta.unit}`, width - 14, cy);
        }
        ctx.restore();
      });

      // Render Sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.alpha -= 0.04;
        if (sp.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.fillStyle = sp.color;
        ctx.globalAlpha = sp.alpha;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      if (now - lastLivePublish > 60) {
        lastLivePublish = now;
        setRaceProgressMap(nextScores);
      }

      animId = requestAnimationFrame(renderRace);
    };

    animId = requestAnimationFrame(renderRace);
    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, [arenaTab, activeEventId, raceGeneration]);

  const handleStartRace = () => {
    setIsRacing(true);
    setRaceGeneration((g) => g + 1);
  };

  return (
    <section
      id="tech-arena"
      className="py-20 sm:py-24 relative px-4 sm:px-6 bg-white dark:bg-[#000000] transition-colors"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 font-figma-mono text-xs text-neutral-500 dark:text-neutral-400 mb-3 tracking-widest uppercase">
            <Cpu className="w-3.5 h-3.5 text-black dark:text-white" />
            <span>GEMINI 4 REAL-TIME THREE.JS ARENA</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-black dark:text-white tracking-tight leading-tight">
            살아 움직이는 3D AI 엔진 & 벤치마크 운동회
          </h2>
          <p
            className="text-neutral-600 dark:text-neutral-300 text-sm sm:text-base mt-3 font-normal"
            style={{ textWrap: 'balance' }}
          >
            마우스로 직접 돌려보는 Three.js 3D 엔진 5대 개념 조종석과, 5개 모델이 동시 출발하는 실시간 벤치마크 육상 트랙을 경험해 보세요.
          </p>

          {/* Primary 2-Tab Switcher Pills */}
          <div className="mt-8 inline-flex flex-wrap justify-center items-center p-1.5 rounded-full bg-[#f7f7f5] dark:bg-neutral-900 border border-[#e6e6e6] dark:border-neutral-800 gap-1">
            <button
              onClick={() => setArenaTab('cockpit')}
              className={`relative px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-colors flex items-center gap-2 cursor-pointer ${
                arenaTab === 'cockpit'
                  ? 'text-white dark:text-black'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
              }`}
            >
              {arenaTab === 'cockpit' && (
                <motion.span
                  layoutId="arena-main-tab"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-black dark:bg-white shadow-sm"
                />
              )}
              <Cpu className="w-4 h-4 relative z-10" />
              <span className="relative z-10">AI 엔진 5대 개념 3D 모델링 조종석</span>
            </button>

            <button
              onClick={() => {
                setArenaTab('benchmark');
                handleStartRace();
              }}
              className={`relative px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-colors flex items-center gap-2 cursor-pointer ${
                arenaTab === 'benchmark'
                  ? 'text-white dark:text-black'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
              }`}
            >
              {arenaTab === 'benchmark' && (
                <motion.span
                  layoutId="arena-main-tab"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-black dark:bg-white shadow-sm"
                />
              )}
              <Trophy className="w-4 h-4 relative z-10" />
              <span className="relative z-10">벤치마크 운동회 라이브 트랙</span>
            </button>
          </div>
        </div>

        {/* ================================================================= */}
        {/* MAIN INTERACTIVE ARENA SHELL (min-h-[680px] >= 650px)             */}
        {/* ================================================================= */}
        <AnimatePresence mode="wait">
          {arenaTab === 'cockpit' ? (
            <motion.div
              key="cockpit-panel"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="rounded-[32px] bg-[#0c0e15] border border-neutral-800 p-5 sm:p-8 text-white shadow-2xl overflow-hidden min-h-[680px] flex flex-col justify-between"
            >
              {/* 3-Column Cockpit Layout: Left 5 Concepts + Center Three.js Canvas + Right Live Controls */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch flex-1">
                {/* LEFT COLUMN: 5 Concepts Selector */}
                <div className="lg:col-span-3 flex flex-col justify-between gap-2.5">
                  <div className="space-y-2">
                    <div className="font-figma-mono text-[11px] text-neutral-400 tracking-wider uppercase px-1 mb-2">
                      ENGINE CONCEPTS (5)
                    </div>
                    {CONCEPT_TABS.map((tab) => {
                      const active = concept === tab.id;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => setConcept(tab.id)}
                          className={`w-full text-left px-4 py-3.5 rounded-2xl border transition-all flex items-center gap-3 cursor-pointer relative overflow-hidden ${
                            active
                              ? 'bg-[#dceeb1] text-black border-[#dceeb1] shadow-lg'
                              : 'bg-white/[0.03] text-neutral-300 border-white/10 hover:bg-white/[0.07] hover:text-white'
                          }`}
                        >
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                              active ? 'bg-black text-[#dceeb1]' : 'bg-white/10 text-neutral-200'
                            }`}
                          >
                            {tab.icon}
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-extrabold truncate">
                              {tab.code}. {tab.label}
                            </div>
                            <div
                              className={`text-[11px] truncate ${
                                active ? 'text-neutral-700' : 'text-neutral-400'
                              }`}
                            >
                              {tab.sub}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="hidden lg:flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-[11px] text-neutral-400">
                    <Move3d className="w-4 h-4 text-[#00f5d4] shrink-0" />
                    <span>중앙 3D 코어를 마우스로 드래그해 자유롭게 회전시켜 보세요.</span>
                  </div>
                </div>

                {/* CENTER COLUMN: Three.js WebGL Viewport */}
                <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-white/15 bg-[#070a12] min-h-[440px] lg:min-h-[580px]">
                  <div
                    ref={threeMountRef}
                    className="w-full h-full min-h-[440px] lg:min-h-[580px] cursor-grab active:cursor-grabbing"
                  />

                  {/* Solid HUD pills (no backdrop-blur & no animate-pulse per Three.js guidelines) */}
                  <div className="pointer-events-none absolute top-3.5 left-3.5 px-3 py-1.5 rounded-full bg-[#0c0e15]/95 border border-white/20 flex items-center gap-2 text-[11px] font-figma-mono">
                    <span className="w-2 h-2 rounded-full bg-[#00f5d4]" />
                    <span className="text-neutral-100">
                      THREE.JS 3D · {CONCEPT_TABS.find((t) => t.id === concept)?.label}
                    </span>
                  </div>

                  <div className="pointer-events-none absolute top-3.5 right-3.5 px-3 py-1.5 rounded-full bg-[#0c0e15]/95 border border-white/20 text-[10px] font-figma-mono text-neutral-300 flex items-center gap-1.5">
                    <Move3d className="w-3.5 h-3.5 text-[#00f5d4]" />
                    <span>DRAG TO ROTATE</span>
                  </div>

                  <div className="pointer-events-none absolute bottom-3.5 right-3.5 px-3.5 py-1.5 rounded-full bg-[#0c0e15]/95 border border-[#00f5d4]/40 text-[11px] font-mono font-bold text-[#00f5d4]">
                    {concept === 'context' && `${contextTokensK.toLocaleString()}K TOKENS`}
                    {concept === 'mcp' && (mcpEnabled ? 'MCP 4 NODES SYNCED' : 'MCP STANDBY')}
                    {concept === 'thinking' &&
                      `THINKING: ${thinkingLevel.toUpperCase()} (${THINKING_CONFIG[thinkingLevel].rays} RAYS)`}
                    {concept === 'multimodal' &&
                      `${Object.values(modalities).filter(Boolean).length}/4 CHANNELS ACTIVE`}
                    {concept === 'turbine' &&
                      `${selectedTurbineModel.shortName} · ${selectedTurbineModel.speedTokPerSec} TOK/S`}
                  </div>
                </div>

                {/* RIGHT COLUMN: Interactive Real-time Controls */}
                <div className="lg:col-span-4 rounded-2xl bg-white/[0.03] border border-white/10 p-5 sm:p-6 flex flex-col justify-between gap-6">
                  {concept === 'context' && (
                    <div className="space-y-5">
                      <div>
                        <span className="font-figma-mono text-[11px] text-[#00f5d4] tracking-wider block mb-1">
                          01 · CONTEXT WINDOW 3D ORBIT
                        </span>
                        <h3 className="text-xl font-bold text-white">
                          슬라이더로 3D 기억 궤도 확장하기
                        </h3>
                        <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                          컨텍스트 토큰이 늘어날수록 중앙 3D 코어 주위를 공전하는 입자 궤도 링 개수와 3D 밀도가 실시간으로 확장됩니다.
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-black/45 border border-white/10 space-y-4">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-neutral-400">활성 컨텍스트 창</span>
                          <span className="font-mono font-bold text-lg text-[#00f5d4]">
                            {contextTokensK >= 1000
                              ? `${(contextTokensK / 1000).toFixed(1)}M 토큰`
                              : `${contextTokensK}K 토큰`}
                          </span>
                        </div>

                        <input
                          type="range"
                          min={32}
                          max={2000}
                          step={32}
                          value={contextTokensK}
                          onChange={(e) => setContextTokensK(Number(e.target.value))}
                          className="w-full accent-[#00f5d4] cursor-pointer h-2 bg-neutral-800 rounded-full"
                        />

                        <div className="flex flex-wrap gap-1.5">
                          {[32, 128, 500, 1000, 2000].map((val) => (
                            <button
                              key={val}
                              onClick={() => setContextTokensK(val)}
                              className={`px-3 py-1 rounded-full text-[11px] font-mono cursor-pointer transition-all ${
                                contextTokensK === val
                                  ? 'bg-[#00f5d4] text-black font-bold'
                                  : 'bg-white/5 text-neutral-300 hover:bg-white/15'
                              }`}
                            >
                              {val >= 1000 ? `${val / 1000}M` : `${val}K`}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                          <div className="text-neutral-400">전공 서적 / PDF</div>
                          <div className="text-base font-bold text-white font-mono mt-0.5">
                            약 {Math.max(1, Math.round((contextTokensK / 1000) * 30))}권 분량
                          </div>
                        </div>
                        <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                          <div className="text-neutral-400">고화질 영상 이해</div>
                          <div className="text-base font-bold text-white font-mono mt-0.5">
                            약 {Math.max(2, Math.round((contextTokensK / 1000) * 60))}분 통짜 분석
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {concept === 'mcp' && (
                    <div className="space-y-5">
                      <div>
                        <span className="font-figma-mono text-[11px] text-[#c084fc] tracking-wider block mb-1">
                          02 · MODEL CONTEXT PROTOCOL
                        </span>
                        <h3 className="text-xl font-bold text-white">
                          외부 3D 도구 노드 실시간 도킹
                        </h3>
                        <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                          스위치를 켜면 중앙 Gemini 4 허브와 터미널·파일·DB·웹 3D 포드 사이에 광선 레이저와 데이터 패킷 구슬이 실시간으로 왕복합니다.
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-black/45 border border-white/10 flex items-center justify-between gap-2">
                        <div>
                          <div className="text-sm font-bold text-white flex items-center gap-2">
                            <Radio
                              className={`w-4 h-4 ${
                                mcpEnabled ? 'text-[#00f5d4]' : 'text-neutral-500'
                              }`}
                            />
                            <span>MCP 에이전트 통신</span>
                          </div>
                          <div className="text-xs text-neutral-400 mt-0.5">
                            {mcpEnabled ? '4개 노드 레이저 도킹 활성' : '연결 대기 상태'}
                          </div>
                        </div>
                        <button
                          onClick={() => setMcpEnabled((prev) => !prev)}
                          className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer shrink-0 ${
                            mcpEnabled
                              ? 'bg-[#00f5d4] text-black shadow-lg shadow-[#00f5d4]/30'
                              : 'bg-neutral-800 text-neutral-300 border border-white/15'
                          }`}
                        >
                          {mcpEnabled ? 'ON (연결됨)' : 'OFF (정지)'}
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5 text-xs">
                        {[
                          { name: '터미널', desc: '셸 명령 & 테스트 실행', color: '#00f5d4' },
                          { name: '파일', desc: '코드 직접 읽기/쓰기', color: '#c084fc' },
                          { name: 'DB', desc: 'SQL 스키마 조회', color: '#4ade80' },
                          { name: '웹', desc: '실시간 문서 크롤링', color: '#fbbf24' },
                        ].map((node) => (
                          <div
                            key={node.name}
                            className={`p-3 rounded-xl border transition-opacity ${
                              mcpEnabled
                                ? 'bg-white/[0.04] border-white/15 opacity-100'
                                : 'bg-white/[0.01] border-white/5 opacity-45'
                            }`}
                          >
                            <div
                              className="font-bold flex items-center gap-1.5"
                              style={{ color: node.color }}
                            >
                              <span
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: node.color }}
                              />
                              <span>{node.name}</span>
                            </div>
                            <div className="text-[11px] text-neutral-400 mt-1">{node.desc}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {concept === 'thinking' && (
                    <div className="space-y-5">
                      <div>
                        <span className="font-figma-mono text-[11px] text-[#ff3d8b] tracking-wider block mb-1">
                          03 · ADAPTIVE THINKING EFFORT
                        </span>
                        <h3 className="text-xl font-bold text-white">
                          추론 깊이에 따른 3D 레이저 반사
                        </h3>
                        <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                          low에서 xhigh로 올릴수록 3D 유리 큐브 내부에서 반사되는 레이저 광선 수와 반사 속도가 기하급수적으로 빨라집니다.
                        </p>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {(['low', 'medium', 'high', 'xhigh'] as ThinkingLevel[]).map((lvl) => {
                          const active = thinkingLevel === lvl;
                          return (
                            <button
                              key={lvl}
                              onClick={() => setThinkingLevel(lvl)}
                              className={`relative py-2.5 rounded-full text-xs font-mono font-bold transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#ff3d8b] text-black'
                                  : 'bg-white/5 text-neutral-300 hover:bg-white/10'
                              }`}
                            >
                              {lvl}
                            </button>
                          );
                        })}
                      </div>

                      <div className="p-4 rounded-xl bg-black/45 border border-white/10 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-mono text-[#ff3d8b] font-bold uppercase">
                            {THINKING_CONFIG[thinkingLevel].tokens}
                          </span>
                          <span className="text-neutral-400 font-mono">
                            레이저 {THINKING_CONFIG[thinkingLevel].rays}개 반사
                          </span>
                        </div>
                        <p className="text-xs text-neutral-200 leading-relaxed">
                          {THINKING_CONFIG[thinkingLevel].desc}
                        </p>
                      </div>
                    </div>
                  )}

                  {concept === 'multimodal' && (
                    <div className="space-y-5">
                      <div>
                        <span className="font-figma-mono text-[11px] text-[#38bdf8] tracking-wider block mb-1">
                          04 · NATIVE MULTIMODAL FUSION
                        </span>
                        <h3 className="text-xl font-bold text-white">
                          4대 감각 스트림의 3D 프리즘 융합
                        </h3>
                        <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                          텍스트·이미지·오디오·비디오 3D 입자가 중앙 8면체 프리즘으로 나선 회전하며 융합됩니다.
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        {(
                          [
                            { key: 'text', label: '텍스트 스트림', color: '#38bdf8' },
                            { key: 'image', label: '이미지 스트림', color: '#ff3d8b' },
                            { key: 'audio', label: '오디오 스트림', color: '#a3e635' },
                            { key: 'video', label: '비디오 스트림', color: '#c084fc' },
                          ] as const
                        ).map((ch) => {
                          const on = modalities[ch.key];
                          return (
                            <button
                              key={ch.key}
                              onClick={() =>
                                setModalities((prev) => ({ ...prev, [ch.key]: !prev[ch.key] }))
                              }
                              className={`p-3 rounded-full border text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                                on
                                  ? 'bg-white/10 border-white/30 text-white'
                                  : 'bg-black/30 border-white/5 text-neutral-500'
                              }`}
                            >
                              <span className="flex items-center gap-2">
                                <span
                                  className="w-2.5 h-2.5 rounded-full"
                                  style={{ backgroundColor: on ? ch.color : '#475569' }}
                                />
                                <span>{ch.label}</span>
                              </span>
                              <span className="font-mono text-[10px]">{on ? 'ON' : 'OFF'}</span>
                            </button>
                          );
                        })}
                      </div>

                      <button
                        onClick={() => setFusionBurstTick((t) => t + 1)}
                        className="w-full py-3 rounded-full bg-white text-black font-bold text-xs hover:bg-[#dceeb1] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Zap className="w-4 h-4" />
                        <span>멀티모달 융합 파동 발사하기</span>
                      </button>
                    </div>
                  )}

                  {concept === 'turbine' && (
                    <div className="space-y-4">
                      <div>
                        <span className="font-figma-mono text-[11px] text-[#4ade80] tracking-wider block mb-1">
                          05 · SPEED TURBINE & COST EFFICIENCY
                        </span>
                        <h3 className="text-xl font-bold text-white">
                          모델별 출력 속도(tok/s) 3D 터빈
                        </h3>
                        <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                          모델을 바꿀 때마다 실제 출력 속도(tok/s)에 비례해 3D 터빈 블레이드 회전 RPM과 광선 색상이 즉시 바뀝니다.
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {GEMINI_MODELS.map((m) => {
                          const selected = turbineModelId === m.id;
                          return (
                            <button
                              key={m.id}
                              onClick={() => setTurbineModelId(m.id)}
                              className={`px-3 py-1.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                                selected
                                  ? 'bg-white text-black font-bold shadow'
                                  : 'bg-white/5 text-neutral-300 border border-white/10 hover:bg-white/10'
                              }`}
                            >
                              {m.shortName}
                            </button>
                          );
                        })}
                      </div>

                      <div className="p-4 rounded-xl bg-black/45 border border-white/10 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <div className="text-sm font-bold text-white">
                              {selectedTurbineModel.name}
                            </div>
                            <div className="text-[11px] text-neutral-400">
                              {selectedTurbineModel.roleTitle}
                            </div>
                          </div>
                          <span
                            className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold text-black shrink-0"
                            style={{ backgroundColor: selectedTurbineModel.color }}
                          >
                            {selectedTurbineModel.priceLabel}
                          </span>
                        </div>

                        <div>
                          <div className="flex justify-between text-[11px] font-mono text-neutral-400 mb-1">
                            <span>터빈 회전 출력 (tok/s)</span>
                            <span className="text-white font-bold">
                              {selectedTurbineModel.speedTokPerSec} tok/s
                            </span>
                          </div>
                          <div className="w-full h-2.5 rounded-full bg-neutral-800 overflow-hidden">
                            <motion.div
                              className="h-full rounded-full"
                              style={{ backgroundColor: selectedTurbineModel.color }}
                              animate={{
                                width: `${(selectedTurbineModel.speedTokPerSec / 170) * 100}%`,
                              }}
                              transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
                          <div className="p-2 rounded-lg bg-white/5">
                            <span className="text-neutral-400 block">AA 지능</span>
                            <strong className="text-white font-mono">
                              {selectedTurbineModel.aaIntelligence}점
                            </strong>
                          </div>
                          <div className="p-2 rounded-lg bg-white/5">
                            <span className="text-neutral-400 block">장문 맥락</span>
                            <strong className="text-white font-mono">
                              {selectedTurbineModel.longContext !== null
                                ? `${selectedTurbineModel.longContext}%`
                                : selectedTurbineModel.longContextNote}
                            </strong>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Footer Action inside Right Panel */}
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-figma-mono text-neutral-400">
                    <span>WEBGL THREE.JS ENGINE</span>
                    <button
                      onClick={() => {
                        setArenaTab('benchmark');
                        handleStartRace();
                      }}
                      className="text-[#dceeb1] hover:underline cursor-pointer"
                    >
                      벤치마크 운동회 보기 →
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            /* ================================================================= */
            /* TAB 2: ATHLETICS 5-LANE BENCHMARK TRACK (min-h-[680px] >= 650px) */
            /* ================================================================= */
            <motion.div
              key="benchmark-panel"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="rounded-[32px] bg-[#0c0e15] border border-neutral-800 p-5 sm:p-8 text-white shadow-2xl overflow-hidden min-h-[680px] flex flex-col justify-between"
            >
              {/* Discipline Pills + Prominent Top-Right [🏁 레이스 출발] Button */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex flex-wrap items-center gap-2">
                  {BENCHMARK_EVENTS.map((ev) => {
                    const active = ev.id === activeEventId;
                    return (
                      <button
                        key={ev.id}
                        onClick={() => {
                          setActiveEventId(ev.id);
                          handleStartRace();
                        }}
                        className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'text-black'
                            : 'text-neutral-300 hover:text-white bg-white/[0.04] border border-white/10'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="benchmark-event-pill"
                            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                            className="absolute inset-0 rounded-full bg-[#c5b0f4]"
                          />
                        )}
                        <span className="relative z-10">{ev.label}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={handleStartRace}
                  className="px-5 py-2.5 rounded-full bg-[#dceeb1] text-black hover:bg-white text-xs sm:text-sm font-extrabold flex items-center gap-2 shadow-lg transition-colors cursor-pointer"
                >
                  <Flag className="w-4 h-4" />
                  <span>🏁 {isRacing ? '레이스 다시 출발' : '레이스 출발'}</span>
                </button>
              </div>

              {/* Active Discipline Subtitle */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 px-1">
                <div className="text-xs sm:text-sm text-neutral-300 font-medium">
                  현재 종목: <strong className="text-white">{activeEvent.label}</strong> —{' '}
                  <span className="text-neutral-400">{activeEvent.subtitle}</span>
                </div>
                <div className="inline-flex items-center gap-2 text-[11px] font-mono text-rose-400">
                  <span className="w-2 h-2 rounded-full bg-rose-500" />
                  <span>붉은 점선 = Gemini 3.1 Pro 전 세대 한계선</span>
                </div>
              </div>

              {/* 5-Lane Athletics Stadium Race Canvas */}
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#080b13] h-[360px] sm:h-[395px] mb-6">
                <canvas ref={raceCanvasRef} className="w-full h-full block" />
              </div>

              {/* Live 5-Model Telemetry Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {GEMINI_MODELS.map((model, idx) => {
                  const val = activeEvent.getValue(model);
                  const note = activeEvent.getNote?.(model);
                  const liveVal = raceProgressMap[model.id];

                  return (
                    <motion.div
                      key={model.id}
                      whileHover={{ y: -3 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                      className={`p-4 rounded-2xl border transition-colors ${
                        model.isLegacy
                          ? 'bg-rose-950/20 border-rose-500/30'
                          : 'bg-white/[0.04] border-white/10 hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span
                          className="text-[10px] px-2 py-0.5 rounded-full font-bold text-black"
                          style={{ backgroundColor: model.color }}
                        >
                          LANE 0{idx + 1} · {model.badgeText}
                        </span>
                        <span className="font-mono text-[10px] text-neutral-400">
                          {model.priceLabel}
                        </span>
                      </div>

                      <div className="text-sm font-bold text-white">{model.name}</div>
                      <div className="text-[11px] text-neutral-400 mb-2.5">{model.roleTitle}</div>

                      <div className="pt-2 border-t border-white/10 flex items-baseline justify-between">
                        <span className="text-[11px] text-neutral-400">{activeEvent.label}</span>
                        {val === null ? (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300">
                            <Lock className="w-3 h-3" />
                            <span>{note || '상위권 비공개'}</span>
                          </span>
                        ) : (
                          <span className="text-base font-extrabold font-mono text-white">
                            {liveVal !== undefined
                              ? activeEvent.id === 'intelligence' || activeEvent.id === 'speed'
                                ? Math.round(liveVal)
                                : liveVal.toFixed(1)
                              : val}
                            <span className="text-xs font-normal text-neutral-400">
                              {activeEvent.unit}
                            </span>
                          </span>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
