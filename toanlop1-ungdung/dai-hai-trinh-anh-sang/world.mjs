import {
  animateCharacter,
  createCharacter,
  createMeatBone,
  createPokeball,
  createSkillVfx,
  createThousandSunny,
  createVillager,
  createWarpPipe,
  enableShadows,
  stdMat,
  updateSkillVfx,
} from './characters3d.mjs';
import { bridgeX, position, quests, recruitedAt } from './quests.mjs';

const T = globalThis.THREE;

const PALETTE = {
  gold: 0xfacc15,
  sky: 0x38bdf8,
  peach: 0xfb923c,
  violet: 0xa78bfa,
  emerald: 0x34d399,
  wood: 0x9a5b32,
  lightWood: 0xd99b52,
  steel: 0x475569,
  ivory: 0xfef3c7,
  coal: 0x1e293b,
  crimson: 0xef4444,
};

const ISLAND_THEMES = [
  { grass: 0x2f9e44, sand: 0xe6c786, accent: 0xdc2626, roof: 0xdc2626 }, // 0: Đảo Nấm
  { grass: 0x65a30d, sand: 0xf1cc85, accent: 0xf97316, roof: 0xea580c }, // 1: Vịnh Bếp Lửa
  { grass: 0x3f8f4f, sand: 0xd8c3a5, accent: 0xe11d48, roof: 0xbe123c }, // 2: Wano
  { grass: 0x3b8278, sand: 0xcbd5e1, accent: 0x0284c7, roof: 0x0369a1 }, // 3: Xưởng Sấm Sét
  { grass: 0x4d9b6b, sand: 0xfde68a, accent: 0xfacc15, roof: 0xb91c1c }, // 4: Hải Đăng
];

const PIP_LAYOUTS = {
  1: [[0, 0]],
  2: [[-1, -1], [1, 1]],
  3: [[-1, -1], [0, 0], [1, 1]],
  4: [[-1, -1], [-1, 1], [1, -1], [1, 1]],
  5: [[-1, -1], [-1, 1], [0, 0], [1, -1], [1, 1]],
  6: [[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 0], [1, 1]],
};

function makeNumberCubeMat(num, tintHex) {
  const c = document.createElement('canvas');
  c.width = c.height = 192;
  const ctx = c.getContext('2d');
  ctx.fillStyle = tintHex;
  ctx.fillRect(0, 0, 192, 192);
  ctx.strokeStyle = '#fde047';
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, 178, 178);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(96, 96, 62, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0f172a';
  ctx.font = '900 96px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(num), 96, 102);
  const tex = new T.CanvasTexture(c);
  tex.encoding = T.sRGBEncoding;
  return new T.MeshStandardMaterial({ map: tex, roughness: 0.25, metalness: 0.08 });
}

function makeDiceMaterials() {
  // Three.js BoxGeometry material order: [+x (Right), -x (Left), +y (Top), -y (Bottom), +z (Front), -z (Back)]
  // Workbook p.71: Right = 4, Top = 5, Front = 6; opposite faces sum to 7 (Left=3, Bottom=2, Back=1)
  const order = [4, 3, 5, 2, 6, 1];
  return order.map(n => {
    const c = document.createElement('canvas');
    c.width = c.height = 192;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fef9c3';
    ctx.fillRect(0, 0, 192, 192);
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 12;
    ctx.strokeRect(6, 6, 180, 180);
    ctx.fillStyle = n === 6 || n === 5 ? '#dc2626' : '#0f172a';
    for (const [px, py] of PIP_LAYOUTS[n]) {
      ctx.beginPath();
      ctx.arc(96 + px * 46, 96 + py * 46, 17, 0, Math.PI * 2);
      ctx.fill();
    }
    const tex = new T.CanvasTexture(c);
    tex.encoding = T.sRGBEncoding;
    return new T.MeshStandardMaterial({ map: tex, roughness: 0.28 });
  });
}

function makeQuestionBlockMesh(size = 0.72, hex = PALETTE.gold) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#' + hex.toString(16).padStart(6, '0');
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = '#92400e';
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, 118, 118);
  ctx.fillStyle = '#fffbeb';
  ctx.font = '900 76px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('?', 64, 70);
  const tex = new T.CanvasTexture(c);
  tex.encoding = T.sRGBEncoding;
  const mesh = new T.Mesh(
    new T.BoxGeometry(size, size, size),
    new T.MeshStandardMaterial({ map: tex, roughness: 0.26, metalness: 0.1 }),
  );
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function makeShapeMesh(kind, hex) {
  const shape = new T.Shape();
  if (kind === 'rect') {
    shape.moveTo(-0.82, -0.52);
    shape.lineTo(0.82, -0.52);
    shape.lineTo(0.82, 0.52);
    shape.lineTo(-0.82, 0.52);
  } else if (kind === 'para') {
    shape.moveTo(-0.98, -0.52);
    shape.lineTo(0.56, -0.52);
    shape.lineTo(0.98, 0.52);
    shape.lineTo(-0.56, 0.52);
  } else if (kind === 'trap') {
    shape.moveTo(-0.95, -0.52);
    shape.lineTo(0.95, -0.52);
    shape.lineTo(0.52, 0.52);
    shape.lineTo(-0.52, 0.52);
  } else {
    // square45
    const s = 0.62;
    shape.moveTo(-s, -s);
    shape.lineTo(s, -s);
    shape.lineTo(s, s);
    shape.lineTo(-s, s);
  }
  shape.closePath();
  const extrude = new T.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2 });
  extrude.center();
  const mesh = new T.Mesh(extrude, stdMat(hex, { roughness: 0.25, metalness: 0.15 }));
  if (kind === 'square45') mesh.rotation.z = Math.PI / 4;
  mesh.rotation.x = -Math.PI / 2;
  mesh.castShadow = true;
  return mesh;
}

export function createWorld(canvas, onFrame, onContext) {
  const context = canvas.getContext('webgl2', {
    alpha: false,
    antialias: true,
    stencil: false,
    powerPreference: 'high-performance',
  });
  if (!context) throw new Error('WebGL 2 unavailable');

  const renderer = new T.WebGLRenderer({ canvas, context, antialias: true });
  renderer.outputEncoding = T.sRGBEncoding;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;

  const scene = new T.Scene();
  const stormBg = new T.Color(0x162d47);
  const sunnyBg = new T.Color(0x3898d4);
  scene.background = stormBg.clone();
  scene.fog = new T.Fog(scene.background.getHex(), 28, 86);

  const camera = new T.PerspectiveCamera(36, 16 / 9, 0.2, 180);
  const raycaster = new T.Raycaster();
  const groundPlane = new T.Plane(new T.Vector3(0, 1, 0), 0);
  const rayHit = new T.Vector3();
  const tempVec = new T.Vector3();
  const clock = new T.Clock();
  const diceMaterials = makeDiceMaterials();

  const hemi = new T.HemisphereLight(0xfff5dc, 0x26415c, 0.92);
  scene.add(hemi);
  const sun = new T.DirectionalLight(0xfff1cc, 1.15);
  sun.position.set(-8, 18, 12);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 2;
  sun.shadow.camera.far = 55;
  const sd = 17;
  sun.shadow.camera.left = -sd;
  sun.shadow.camera.right = sd;
  sun.shadow.camera.top = sd;
  sun.shadow.camera.bottom = -sd;
  scene.add(sun);
  scene.add(sun.target);

  const rim = new T.DirectionalLight(0x7dd3fc, 0.42);
  rim.position.set(10, 8, -10);
  scene.add(rim);

  // Animated 3D Wave Ocean
  const oceanGeo = new T.PlaneGeometry(360, 140, 64, 24);
  oceanGeo.rotateX(-Math.PI / 2);
  const oceanPos = oceanGeo.attributes.position;
  const oceanBaseY = new Float32Array(oceanPos.count);
  for (let i = 0; i < oceanPos.count; i += 1) oceanBaseY[i] = oceanPos.getY(i);
  const ocean = new T.Mesh(
    oceanGeo,
    new T.MeshStandardMaterial({ color: 0x0e6b99, roughness: 0.24, metalness: 0.16, flatShading: true }),
  );
  ocean.position.set(110, -0.58, 0);
  ocean.receiveShadow = true;
  scene.add(ocean);

  const envGroup = new T.Group();
  const bridgeGroup = new T.Group();
  const bridgeRepairs = new T.Group();
  bridgeGroup.add(bridgeRepairs);
  const activeGroup = new T.Group();
  const propsGroup = new T.Group();
  const actorsGroup = new T.Group();
  const vfxGroup = new T.Group();
  scene.add(envGroup, bridgeGroup, activeGroup, propsGroup, actorsGroup, vfxGroup);

  // Main player hero (Luffy -> transforms to Nika Gear 5 at climax)
  let playerModel = createCharacter('luffy', 0.78);
  let playerForm = 'luffy';
  const guideModel = createCharacter('robot', 0.62);
  const bossModel = createCharacter('imu', 0.92);
  bossModel.visible = false;
  const guideRing = new T.Mesh(
    new T.RingGeometry(0.68, 0.92, 24),
    stdMat(PALETTE.gold, { emissive: PALETTE.gold, emissiveIntensity: 0.75 }),
  );
  guideRing.rotation.x = -Math.PI / 2;
  guideRing.position.y = 0.08;
  actorsGroup.add(playerModel, guideModel, bossModel, guideRing);

  // Recruited companions following Luffy
  const partyGroup = new T.Group();
  actorsGroup.add(partyGroup);
  const partyMembers = new Map();
  let sideHeroModel = null;

  const heroPos = new T.Vector3(-6.2, 0, 1.5);
  const trailHistory = [];
  const lookAtPos = new T.Vector3(-3, 0.6, 0);
  const camPos = new T.Vector3(-3, 12, 16);

  let width = 1;
  let height = 1;
  let path = [];
  let onArrival = null;
  let cameraFocus = null;
  let storyFocus = null;
  let paintIndex = -1;
  let gearView = false;
  let completed = 0;
  let currentGear = null;
  let hasBonus = false;
  let ended = false;
  let arrivalAnchor = -3.4;
  let markerMode = 'next';
  let newBridgeBuilt = false;
  let celebrationTimer = 0;
  let shakeTimer = 0;
  let festivalStart = -1;
  let elapsed = 0;
  let animId = 0;
  let sunnyShip = null;
  const activeVfx = [];
  const markers = [];
  const islandGroups = [];
  const lanternLights = [];
  const fireworks = [];
  const propAnchors = new Map();
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 3D Rain drops (InstancedMesh)
  const rainGeo = new T.BoxGeometry(0.035, 0.34, 0.035);
  const rainMat = new T.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.62 });
  const rainMesh = new T.InstancedMesh(rainGeo, rainMat, 56);
  rainMesh.frustumCulled = false;
  const rainDummy = new T.Object3D();
  scene.add(rainMesh);

  function addBox(parent, x, y, z, w, h, d, hex, opts = {}) {
    const m = new T.Mesh(new T.BoxGeometry(w, h, d), stdMat(hex, opts));
    m.position.set(x, y, z);
    m.castShadow = !opts.noShadow;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  function addPlank(parent, x, y, z) {
    addBox(parent, x, y, z, 0.98, 0.16, 1.65, PALETTE.wood);
    addBox(parent, x, y + 0.09, z, 0.92, 0.04, 1.5, PALETTE.lightWood);
    for (const dz of [-0.55, 0.55]) {
      addBox(parent, x + 0.32, y + 0.12, z + dz, 0.08, 0.04, 0.08, PALETTE.coal);
    }
  }

  function addTree(parent, x, z, scale = 1, leafHex = 0x22c55e) {
    const g = new T.Group();
    g.position.set(x, 0, z);
    const trunk = new T.Mesh(new T.CylinderGeometry(0.18 * scale, 0.28 * scale, 1.5 * scale, 8), stdMat(0x7c4a26));
    trunk.position.y = 0.75 * scale;
    const c1 = new T.Mesh(new T.DodecahedronGeometry(0.95 * scale, 0), stdMat(leafHex, { roughness: 0.55 }));
    c1.position.set(0, 1.85 * scale, 0);
    const c2 = new T.Mesh(new T.DodecahedronGeometry(0.68 * scale, 0), stdMat(leafHex, { roughness: 0.55 }));
    c2.position.set(0.45 * scale, 2.25 * scale, -0.2 * scale);
    g.add(trunk, c1, c2);
    parent.add(enableShadows(g));
  }

  function addMushroom(parent, x, z, s = 1) {
    const g = new T.Group();
    g.position.set(x, 0, z);
    const stem = new T.Mesh(new T.CylinderGeometry(0.24 * s, 0.3 * s, 0.72 * s, 10), stdMat(0xfef3c7));
    stem.position.y = 0.36 * s;
    const cap = new T.Mesh(new T.SphereGeometry(0.62 * s, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56), stdMat(0xdc2626));
    cap.position.y = 0.68 * s;
    for (const [dx, dy, dz] of [[0, 0.52, 0.3], [0.34, 0.3, 0.32], [-0.34, 0.3, 0.32]]) {
      const dot = new T.Mesh(new T.SphereGeometry(0.13 * s, 8, 8), stdMat(0xffffff));
      dot.position.set(dx * s, (0.68 + dy) * s, dz * s);
      g.add(dot);
    }
    g.add(stem, cap);
    parent.add(enableShadows(g));
  }

  function addToriiGate(parent, x, z) {
    const g = new T.Group();
    g.position.set(x, 0, z);
    addBox(g, -1.3, 1.5, 0, 0.28, 3.0, 0.28, 0xdc2626);
    addBox(g, 1.3, 1.5, 0, 0.28, 3.0, 0.28, 0xdc2626);
    addBox(g, 0, 2.85, 0, 3.7, 0.26, 0.38, 0xb91c1c);
    addBox(g, 0, 2.35, 0, 2.9, 0.18, 0.26, 0xdc2626);
    addBox(g, 0, 2.6, 0, 0.45, 0.4, 0.22, 0x0f172a);
    parent.add(g);
  }

  function addHouse(parent, x, z, roofHex) {
    const g = new T.Group();
    g.position.set(x, 0, z);
    addBox(g, 0, 1.0, 0, 2.6, 2.0, 2.0, 0xfef3c7);
    const roof = new T.Mesh(new T.ConeGeometry(2.15, 1.35, 4), stdMat(roofHex));
    roof.rotation.y = Math.PI / 4;
    roof.position.y = 2.65;
    roof.castShadow = true;
    g.add(roof);
    const win = addBox(g, -0.65, 1.15, 1.03, 0.46, 0.46, 0.06, PALETTE.gold, { emissive: PALETTE.gold, emissiveIntensity: 0.65 });
    const win2 = addBox(g, 0.65, 1.15, 1.03, 0.46, 0.46, 0.06, PALETTE.gold, { emissive: PALETTE.gold, emissiveIntensity: 0.65 });
    lanternLights.push(win, win2);
    addBox(g, 0, 0.5, 1.03, 0.62, 1.0, 0.08, PALETTE.wood);
    parent.add(g);
  }

  function addLighthouse(parent, x, z) {
    const g = new T.Group();
    g.position.set(x, 0, z);
    const base = new T.Mesh(new T.CylinderGeometry(1.45, 1.8, 0.6, 16), stdMat(0x475569));
    base.position.y = 0.3;
    g.add(base);
    for (let i = 0; i < 5; i += 1) {
      const seg = new T.Mesh(
        new T.CylinderGeometry(1.18 - i * 0.08, 1.26 - i * 0.08, 0.85, 16),
        stdMat(i % 2 ? 0xdc2626 : 0xfef9c3),
      );
      seg.position.y = 0.98 + i * 0.85;
      seg.castShadow = true;
      g.add(seg);
    }
    const deck = new T.Mesh(new T.CylinderGeometry(1.15, 1.1, 0.22, 16), stdMat(0x334155));
    deck.position.y = 4.95;
    const beacon = new T.Mesh(
      new T.CylinderGeometry(0.68, 0.68, 0.85, 16),
      stdMat(PALETTE.gold, { emissive: PALETTE.gold, emissiveIntensity: 0.95 }),
    );
    beacon.position.y = 5.45;
    lanternLights.push(beacon);
    const cap = new T.Mesh(new T.ConeGeometry(1.05, 0.78, 16), stdMat(0xdc2626));
    cap.position.y = 6.2;
    g.add(deck, beacon, cap);
    parent.add(enableShadows(g));
  }

  function buildEnvironment() {
    // West starter peninsula (x from -11.5 to -1.5) + bridge gap (-1.5 to 5.6) + 16 themed island decks
    const startBank = new T.Mesh(new T.BoxGeometry(11.0, 1.0, 11.4), stdMat(ISLAND_THEMES[0].grass, { roughness: 0.7 }));
    startBank.position.set(-7.1, -0.5, 0);
    startBank.receiveShadow = true;
    envGroup.add(startBank);
    const startBeach = new T.Mesh(new T.BoxGeometry(11.7, 0.55, 12.1), stdMat(ISLAND_THEMES[0].sand, { roughness: 0.85 }));
    startBeach.position.set(-7.1, -0.68, 0);
    envGroup.add(startBeach);

    // Bridge starter planks (0..3 always fixed, 4 depends on normal vs king, so default base has 4 planks, bridge quest renders live)
    for (let i = 0; i < 4; i += 1) addPlank(bridgeGroup, bridgeX(i, 8), 0.06, 0);
    // Bridge side posts
    for (const s of [-1.05, 1.05]) {
      for (const px of [-2.4, 6.2]) addBox(bridgeGroup, px, 0.35, s, 0.22, 0.9, 0.22, PALETTE.wood);
    }

    for (let i = 0; i < quests.length; i += 1) {
      const cx = position(i);
      const area = quests[i].area;
      const theme = ISLAND_THEMES[area];
      const g = new T.Group();
      g.position.x = cx;
      envGroup.add(g);
      islandGroups.push(g);

      if (i === 0) {
        addMushroom(g, -9.2, -3.5, 1.25);
        addMushroom(g, -4.6, -3.9, 0.9);
        const pipe = createWarpPipe(1.5, 0x16a34a);
        pipe.position.set(-7.6, 0, -3.7);
        g.add(pipe);
        addTree(g, -9.6, 3.6, 0.95, 0x22c55e);
        // East bridge landing platform (x from 6.1 to 10.6 -> connects to quest 1 at x=16)
        const eastDeck = new T.Mesh(new T.BoxGeometry(7.6, 1.0, 11.4), stdMat(theme.grass, { roughness: 0.7 }));
        eastDeck.position.set(9.8, -0.5, 0);
        eastDeck.receiveShadow = true;
        g.add(eastDeck);
        const eastSand = new T.Mesh(new T.BoxGeometry(8.2, 0.55, 12.1), stdMat(theme.sand, { roughness: 0.85 }));
        eastSand.position.set(9.8, -0.68, 0);
        g.add(eastSand);
      } else {
        // Main island strip segment seamlessly connecting quests
        const segW = 16.05;
        const grass = new T.Mesh(new T.BoxGeometry(segW, 1.0, 11.4), stdMat(theme.grass, { roughness: 0.72 }));
        grass.position.set(0, -0.5, 0);
        grass.receiveShadow = true;
        g.add(grass);
        const sand = new T.Mesh(new T.BoxGeometry(segW + 0.1, 0.55, 12.2), stdMat(theme.sand, { roughness: 0.85 }));
        sand.position.set(0, -0.68, 0);
        g.add(sand);
        // Path road
        const road = new T.Mesh(new T.BoxGeometry(segW, 0.08, 2.7), stdMat(0xd6b88d, { roughness: 0.85 }));
        road.position.set(0, 0.01, 0.2);
        road.receiveShadow = true;
        g.add(road);

        // Biome landmarks
        if (area === 0) {
          const pipe = createWarpPipe(1.65, 0x16a34a);
          pipe.position.set(-4.6, 0, -4.1);
          g.add(pipe);
          addMushroom(g, 4.4, -3.8, 1.15);
          const qb = makeQuestionBlockMesh(0.95);
          qb.position.set(0, 3.2, -4.3);
          g.add(qb);
        } else if (area === 1) {
          addHouse(g, i % 2 ? -3.2 : 3.2, -4.2, theme.roof);
          addTree(g, i % 2 ? 4.4 : -4.4, -3.7, 1.05, 0x4d7c0f);
        } else if (area === 2) {
          addToriiGate(g, 0, -4.3);
          addTree(g, -4.6, -3.6, 1.1, 0xf472b6); // Wano Sakura
          addTree(g, 4.6, -3.6, 1.05, 0xf9a8d4);
        } else if (area === 3) {
          addHouse(g, -3.6, -4.2, theme.roof);
          addBox(g, 4.2, 1.35, -4.0, 0.5, 2.7, 0.5, 0x334155, { metalness: 0.5 });
          const coil = new T.Mesh(
            new T.TorusGeometry(0.55, 0.12, 8, 18),
            stdMat(0x38bdf8, { emissive: 0x38bdf8, emissiveIntensity: 0.85 }),
          );
          coil.rotation.x = Math.PI / 2;
          coil.position.set(4.2, 2.6, -4.0);
          g.add(coil);
        } else if (area === 4) {
          addLighthouse(g, 2.6, -4.2);
          sunnyShip = createThousandSunny(0.45);
          sunnyShip.position.set(7.5, -0.35, 11.2);
          sunnyShip.rotation.y = Math.PI * 0.72;
          g.add(sunnyShip);
          for (let f = 0; f < 36; f += 1) {
            const spark = new T.Mesh(
              new T.SphereGeometry(0.12, 6, 6),
              stdMat([PALETTE.gold, PALETTE.peach, PALETTE.sky, 0xf472b6][f % 4], { emissive: PALETTE.gold, emissiveIntensity: 0.9 }),
            );
            spark.visible = false;
            g.add(spark);
            fireworks.push(spark);
          }
        }
        // Decorative foreground lantern post
        addBox(g, -5.2, 0.55, 4.2, 0.14, 1.1, 0.14, PALETTE.wood);
        const lamp = addBox(g, -5.2, 1.25, 4.2, 0.34, 0.34, 0.34, PALETTE.gold, { emissive: PALETTE.gold, emissiveIntensity: 0.75 });
        lanternLights.push(lamp);
      }

      // Quest beacon marker
      const marker = new T.Group();
      marker.position.set(i === 0 ? -3.4 : 0, 0.04, 0.35);
      addBox(marker, 0, 0.38, 0, 0.14, 0.76, 0.14, PALETTE.wood);
      addBox(marker, 0, 0.84, 0, 0.78, 0.36, 0.14, 0x1e293b);
      addBox(marker, 0, 0.86, 0.09, 0.52, 0.12, 0.04, PALETTE.gold, { emissive: PALETTE.gold, emissiveIntensity: 0.9 });
      g.add(marker);
      markers.push(marker);
    }

    // Starter Thousand Sunny anchored cleanly in the bay BEHIND the bridge (never blocks planks!)
    const startShip = createThousandSunny(0.36);
    startShip.position.set(2.0, -0.35, -6.8);
    startShip.rotation.y = 0.25;
    envGroup.add(startShip);
  }

  function syncPlayerForm(shouldBeNika) {
    const want = shouldBeNika ? 'nika' : 'luffy';
    if (want === playerForm) return;
    playerForm = want;
    actorsGroup.remove(playerModel);
    playerModel = createCharacter(want, 0.82);
    playerModel.position.copy(heroPos);
    actorsGroup.add(playerModel);
  }

  function syncParty(completedCount) {
    const recruited = recruitedAt(completedCount).filter(id => id !== 'nika');
    for (const id of recruited) {
      if (!partyMembers.has(id)) {
        const ch = createCharacter(id, 0.68);
        ch.position.set(heroPos.x - 1.5, 0, heroPos.z + 1.2);
        partyGroup.add(ch);
        partyMembers.set(id, ch);
      }
    }
    for (const [id, ch] of partyMembers) {
      if (!recruited.includes(id)) {
        partyGroup.remove(ch);
        partyMembers.delete(id);
      }
    }
    syncPlayerForm(completedCount >= quests.length);
  }

  function updateProgress(next, gear, bonus) {
    if (next > 0 && !newBridgeBuilt) {
      newBridgeBuilt = true;
      for (let i = 4; i < 8; i += 1) addPlank(bridgeRepairs, bridgeX(i, 8), 0.06, 0);
    }
    if (next > completed && next === quests.length) festivalStart = elapsed;
    completed = next;
    currentGear = gear;
    hasBonus = bonus;
    ended = next >= quests.length;
    syncParty(completed);
    markers.forEach((m, idx) => { m.visible = idx >= completed && paintIndex !== idx; });
    guideRing.visible = !ended && paintIndex < 0 && !storyFocus;

    // Atmosphere progression: storm lifts as islands are rescued
    const ratio = Math.min(1, completed / quests.length);
    scene.background.lerpColors(stormBg, sunnyBg, storyFocus ? 0.05 : ratio);
    scene.fog.color.copy(scene.background);
    sun.intensity = 0.72 + ratio * 0.75;
    hemi.intensity = 0.72 + ratio * 0.35;
  }

  function makeQuestProp(item) {
    const g = new T.Group();
    const { kind, id, x, z, y = 0.08 } = item;
    g.position.set(x, y, z);
    const tint = PALETTE[item.color] || PALETTE.gold;
    let h = 0.55;
    let w = 0.85;
    let bh = 0.78;

    switch (kind) {
      case 'plank':
        addPlank(g, 0, 0, 0);
        h = 0.2; w = 1.05; bh = 1.2;
        break;
      case 'empty-plank':
        addBox(g, 0, -0.22, 0, 0.98, 0.06, 1.56, 0x0ea5e9, { opacity: 0.45 });
        for (const dx of [-0.44, 0.44]) addBox(g, dx, 0.06, 0, 0.08, 0.06, 1.56, PALETTE.gold, { emissive: PALETTE.gold, emissiveIntensity: 0.8 });
        for (const dz of [-0.74, 0.74]) addBox(g, 0, 0.06, dz, 0.96, 0.06, 0.08, PALETTE.gold, { emissive: PALETTE.gold, emissiveIntensity: 0.8 });
        h = 0.1; w = 1.02; bh = 1.15;
        break;
      case 'qblock': {
        const qb = makeQuestionBlockMesh(0.76, tint);
        qb.position.y = 0.4;
        if (item.bounced) qb.rotation.z = 0.32;
        g.add(qb);
        h = 0.55; w = 0.9; bh = 0.9;
        break;
      }
      case 'tray-slot':
        addBox(g, 0, 0.06, 0, 0.82, 0.1, 0.82, 0x1e293b);
        addBox(g, 0, 0.13, 0, 0.72, 0.05, 0.72, PALETTE.emerald, { emissive: PALETTE.emerald, emissiveIntensity: 0.65 });
        h = 0.18; w = 0.9; bh = 0.9;
        break;
      case 'lego': {
        addBox(g, 0, 0.36, 0, 0.66, 0.7, 0.66, tint);
        for (const sx of [-0.17, 0.17]) {
          for (const sz of [-0.17, 0.17]) {
            const stud = new T.Mesh(new T.CylinderGeometry(0.11, 0.11, 0.12, 10), stdMat(tint));
            stud.position.set(sx, 0.75, sz);
            g.add(stud);
          }
        }
        h = 0.52; w = 0.82; bh = 0.82;
        break;
      }
      case 'turntable': {
        const base = new T.Mesh(new T.CylinderGeometry(0.95, 1.05, 0.32, 22), stdMat(PALETTE.steel));
        base.position.y = 0.16;
        const top = new T.Mesh(new T.CylinderGeometry(0.82, 0.82, 0.12, 22), stdMat(PALETTE.gold, { emissive: PALETTE.gold, emissiveIntensity: 0.3 }));
        top.position.y = 0.36;
        g.add(base, top);
        h = 0.45; w = 1.75; bh = 1.1;
        break;
      }
      case 'basket': {
        const m = new T.Group();
        if (item.tilt) m.rotation.z = -0.36;
        addBox(m, 0, 0.24, 0, 2.35, 0.32, 0.82, PALETTE.wood);
        addBox(m, 0, 0.45, -0.38, 2.42, 0.14, 0.12, PALETTE.lightWood);
        addBox(m, 0, 0.45, 0.38, 2.42, 0.14, 0.12, PALETTE.lightWood);
        g.add(m);
        h = 0.5; w = 2.45; bh = 1.05;
        break;
      }
      case 'pokeball': {
        const pb = createPokeball(0.55);
        g.add(pb);
        h = 0.35; w = 0.55; bh = 0.55;
        break;
      }
      case 'plus-badge':
        addBox(g, 0, 0.4, 0, 0.7, 0.7, 0.25, 0x0f172a);
        h = 0.55; w = 0.85; bh = 0.85;
        break;
      case 'villager': {
        const isGirl = item.group === 'girl';
        const isViet = item.name === 'Việt';
        const v = createVillager(item.variant || 0, isViet, isGirl);
        g.add(v);
        h = 0.95; w = 1.15; bh = 1.55;
        break;
      }
      case 'plate': {
        const p = new T.Mesh(new T.CylinderGeometry(0.42, 0.36, 0.1, 16), stdMat(0xf8fafc));
        p.position.y = 0.08;
        g.add(p);
        if (item.filled) {
          const mt = createMeatBone(0.45);
          mt.position.y = 0.34;
          g.add(mt);
        }
        h = 0.22; w = 0.9; bh = 0.82;
        break;
      }
      case 'meat': {
        const mt = createMeatBone(0.55);
        mt.position.y = 0.26;
        g.add(mt);
        h = 0.28; w = 0.85; bh = 0.75;
        break;
      }
      case 'canopy': {
        // Wide lush 3D apple orchard crown so all 7-9 red apples sit cleanly on foliage
        const trunk = new T.Mesh(new T.CylinderGeometry(0.42, 0.54, 0.9, 10), stdMat(0x7c4a26));
        trunk.position.set(0, 0.35, -0.5);
        const foliageMat = stdMat(0x15803d, { roughness: 0.6 });
        const leafBright = stdMat(0x22c55e, { roughness: 0.55 });
        const puffs = [
          [0, 0.45, -0.2, 3.1, 0.55, 1.55, foliageMat],
          [-1.5, 0.55, -0.35, 1.65, 0.48, 1.25, leafBright],
          [1.5, 0.55, -0.35, 1.65, 0.48, 1.25, leafBright],
          [0, 0.62, 0.25, 2.2, 0.42, 1.05, leafBright],
        ];
        g.add(trunk);
        for (const [px, py, pz, sx, sy, sz, m] of puffs) {
          const s = new T.Mesh(new T.SphereGeometry(1, 14, 10), m);
          s.position.set(px, py, pz);
          s.scale.set(sx, sy, sz);
          s.castShadow = true;
          s.receiveShadow = true;
          g.add(s);
        }
        h = 0.4; w = 1; bh = 1;
        break;
      }
      case 'apple': {
        const a = new T.Mesh(new T.SphereGeometry(0.26, 12, 10), stdMat(0xdc2626, { emissive: 0x991b1b, emissiveIntensity: 0.25, roughness: 0.2 }));
        a.position.y = 0.18;
        const leaf = new T.Mesh(new T.BoxGeometry(0.14, 0.08, 0.14), stdMat(0x4ade80));
        leaf.position.set(0.06, 0.44, 0);
        g.add(a, leaf);
        h = 0.24; w = 0.72; bh = 0.72;
        break;
      }
      case 'cake': {
        const pl = new T.Mesh(new T.CylinderGeometry(3.8, 3.6, 0.16, 26), stdMat(0xe2e8f0));
        pl.position.y = 0.08;
        const tier = new T.Mesh(new T.CylinderGeometry(3.45, 3.45, 0.82, 26), stdMat(0xffe4e6));
        tier.position.y = 0.56;
        const ice = new T.Mesh(new T.CylinderGeometry(3.52, 3.52, 0.2, 26), stdMat(0xf43f5e));
        ice.position.y = 0.92;
        g.add(pl, tier, ice);
        h = 0.5; w = 1; bh = 1;
        break;
      }
      case 'candle': {
        const body = new T.Mesh(new T.CylinderGeometry(0.12, 0.12, 0.52, 10), stdMat(0xfef3c7));
        body.position.y = 0.26;
        g.add(body);
        if (item.lit) {
          const fl = new T.Mesh(new T.ConeGeometry(0.12, 0.34, 8), stdMat(0xfacc15, { emissive: 0xff6b00, emissiveIntensity: 0.95 }));
          fl.position.y = 0.68;
          g.add(fl);
        } else {
          const smoke = new T.Mesh(new T.SphereGeometry(0.1, 8, 8), stdMat(0x94a3b8, { opacity: 0.55 }));
          smoke.position.y = 0.68;
          g.add(smoke);
        }
        h = 0.58; w = 0.82; bh = 0.95;
        break;
      }
      case 'gem': {
        const gem = new T.Mesh(
          new T.OctahedronGeometry(0.32, 0),
          stdMat(tint, { emissive: tint, emissiveIntensity: 0.6, roughness: 0.15, metalness: 0.3 }),
        );
        gem.position.y = 0.36;
        g.add(gem);
        h = 0.38; w = 0.72; bh = 0.78;
        break;
      }
      case 'shape-frame': {
        const fw = item.frameShape === 'square' ? 1.48 : 1.9;
        const fd = item.frameShape === 'square' ? 1.48 : 1.3;
        addBox(g, 0, 0.1, -fd / 2, fw + 0.22, 0.26, 0.18, PALETTE.gold, { emissive: PALETTE.gold, emissiveIntensity: 0.45 });
        addBox(g, 0, 0.1, fd / 2, fw + 0.22, 0.26, 0.18, PALETTE.gold, { emissive: PALETTE.gold, emissiveIntensity: 0.45 });
        addBox(g, -fw / 2, 0.1, 0, 0.18, 0.26, fd, PALETTE.gold, { emissive: PALETTE.gold, emissiveIntensity: 0.45 });
        addBox(g, fw / 2, 0.1, 0, 0.18, 0.26, fd, PALETTE.gold, { emissive: PALETTE.gold, emissiveIntensity: 0.45 });
        addBox(g, 0, 0.02, 0, fw - 0.1, 0.04, fd - 0.1, 0x0f172a);
        h = 0.3; w = 2.2; bh = 1.4;
        break;
      }
      case 'shape-panel': {
        const mesh = makeShapeMesh(item.shapeKind, tint);
        mesh.position.y = item.broken ? 0.45 : 0.22;
        if (item.broken) mesh.rotation.z += 0.35;
        g.add(mesh);
        h = 0.35; w = 1.85; bh = 1.25;
        break;
      }
      case 'stick': {
        const len = item.length || 0.9;
        const stickHex = item.removed ? 0x64748b : PALETTE.gold;
        const emissive = item.removed ? 0x000000 : PALETTE.gold;
        addBox(g, 0, 0.14, 0, item.tall ? 0.15 : len, 0.13, item.tall ? len : 0.15, stickHex, {
          emissive, emissiveIntensity: item.removed ? 0 : 0.5, opacity: item.removed ? 0.32 : 1,
        });
        addBox(g, item.tall ? 0 : len / 2 - 0.08, 0.16, item.tall ? -len / 2 + 0.08 : 0, 0.18, 0.18, 0.18,
          item.removed ? 0x64748b : 0xef4444, { opacity: item.removed ? 0.3 : 1 });
        h = 0.18; w = item.tall ? 0.56 : len; bh = item.tall ? len * 0.8 : 0.42;
        break;
      }
      case 'tile':
        addBox(g, 0, 0.02, 0, 1.56, 0.06, 1.56, PALETTE.emerald, { emissive: PALETTE.emerald, emissiveIntensity: 0.45 });
        break;
      case 'cube': {
        const cMat = item.stamped
          ? makeNumberCubeMat(item.stamped, item.color === 'violet' ? '#7c3aed' : '#ea580c')
          : stdMat(tint, { roughness: 0.28 });
        const box = new T.Mesh(new T.BoxGeometry(0.68, 0.68, 0.68), cMat);
        box.position.y = 0.36;
        box.castShadow = true;
        box.receiveShadow = true;
        g.add(box);
        h = 0.48; w = 0.78; bh = 0.78;
        break;
      }
      case 'dice': {
        const die = new T.Mesh(new T.BoxGeometry(2.05, 2.05, 2.05), diceMaterials);
        // Rotations showcase Top=5, Front=6, Right=4 clearly in isometric 3/4 perspective
        const rotMap = {
          top: [0.42, -0.52, 0],
          front: [-0.08, -0.32, 0],
          right: [0.18, -1.08, 0],
        };
        const r = rotMap[item.focusFace] || rotMap.top;
        die.rotation.set(r[0] + (item.inspected ? 0.14 : 0), r[1] + (item.inspected ? 0.22 : 0), r[2]);
        die.position.y = 1.25;
        die.castShadow = true;
        g.add(die);
        // Highlight ring pointing to the asked face
        const ring = new T.Mesh(
          new T.RingGeometry(0.62, 0.82, 20),
          stdMat(PALETTE.gold, { emissive: PALETTE.gold, emissiveIntensity: 0.9 }),
        );
        if (item.focusFace === 'top') {
          ring.rotation.x = -Math.PI / 2;
          ring.position.set(0, 2.55, 0);
        } else if (item.focusFace === 'front') {
          ring.position.set(0, 1.25, 1.48);
        } else {
          ring.rotation.y = Math.PI / 2;
          ring.position.set(1.48, 1.25, 0);
        }
        g.add(ring);
        h = 1.45; w = 2.4; bh = 2.4;
        break;
      }
      case 'scale-side': {
        addBox(g, 0, 0.16, 0, 2.35, 0.24, 1.55, PALETTE.steel);
        const cnt = item.count || 0;
        for (let k = 0; k < cnt; k += 1) {
          const orb = new T.Mesh(
            new T.SphereGeometry(0.21, 12, 10),
            stdMat(tint, { emissive: tint, emissiveIntensity: 0.45 }),
          );
          const col = k % 4;
          const rowIdx = Math.floor(k / 4);
          orb.position.set((col - 1.5) * 0.52, 0.44, rowIdx === 0 ? 0.36 : -0.36);
          g.add(orb);
        }
        // Place badge cleanly above the orbs so every single orb is individually countable
        h = 1.48; w = 2.1; bh = 0.8;
        break;
      }
      case 'scale-mid': {
        addBox(g, 0, 0.42, 0, 0.9, 0.84, 0.9, 0x0f172a, { emissive: 0x7c3aed, emissiveIntensity: 0.45 });
        addBox(g, 0, 0.14, 0, 5.4, 0.14, 0.26, PALETTE.gold, { metalness: 0.55, roughness: 0.25 });
        h = 0.65; w = 1.0; bh = 1.0;
        break;
      }
      case 'shape-orb': {
        const mesh = item.orbKind === 'triangle'
          ? new T.Mesh(new T.ConeGeometry(0.68, 1.1, 3), stdMat(0x34d399, { emissive: 0x10b981, emissiveIntensity: 0.55 }))
          : new T.Mesh(new T.SphereGeometry(0.58, 16, 14), stdMat(0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.55 }));
        mesh.position.y = 0.68;
        g.add(mesh);
        h = 0.85; w = 1.3; bh = 1.3;
        break;
      }
      case 'socket': {
        addBox(g, 0, 0.25, 0, 2.25, 0.46, 1.85, PALETTE.steel);
        addBox(g, 0, 0.5, 0, 1.98, 0.12, 1.58, tint);
        addBox(g, 0, 0.57, 0, 1.66, 0.06, 1.26, 0x0f172a);
        for (let n = 0; n < (item.charge || 0); n += 1) {
          const gem = new T.Mesh(
            new T.OctahedronGeometry(0.23, 0),
            stdMat(tint, { emissive: tint, emissiveIntensity: 0.9, roughness: 0.12, metalness: 0.25 }),
          );
          gem.position.set(((n % 3) - 1) * 0.48, 0.82, Math.floor(n / 3) * 0.56 - 0.28);
          g.add(gem);
        }
        h = 1.22; w = 2.1; bh = 1.25;
        break;
      }
      case 'gear-compass': {
        const body = new T.Mesh(new T.CylinderGeometry(0.62, 0.62, 0.22, 18), stdMat(PALETTE.gold, { metalness: 0.7, roughness: 0.2 }));
        body.position.y = 0.32;
        const glass = new T.Mesh(new T.CylinderGeometry(0.48, 0.48, 0.26, 16), stdMat(0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.75 }));
        glass.position.y = 0.34;
        g.add(body, glass);
        h = 0.55; w = 1.55; bh = 1.2;
        break;
      }
      case 'gear-glove': {
        addBox(g, 0, 0.32, 0, 0.92, 0.52, 0.78, 0xdc2626, { emissive: 0xef4444, emissiveIntensity: 0.35 });
        addBox(g, 0, 0.58, 0, 0.78, 0.24, 0.62, PALETTE.gold);
        h = 0.55; w = 1.55; bh = 1.2;
        break;
      }
      case 'chest': {
        addBox(g, 0, 0.35, 0, 1.15, 0.65, 0.82, PALETTE.wood);
        addBox(g, 0, 0.68, 0, 1.2, 0.16, 0.86, PALETTE.gold, { emissive: PALETTE.gold, emissiveIntensity: 0.55 });
        h = 0.65; w = 1.4; bh = 1.2;
        break;
      }
    }

    g.name = id;
    activeGroup.add(g);
    propAnchors.set(id, { x, y: y + h, z, w, h: bh });
  }

  function paint(view, index) {
    const displaying = Boolean(view);
    paintIndex = displaying ? index : -1;
    gearView = Boolean(view?.gearView);
    activeGroup.clear();
    propsGroup.clear();
    propAnchors.clear();
    if (sideHeroModel) {
      actorsGroup.remove(sideHeroModel);
      sideHeroModel = null;
    }
    bossModel.visible = false;

    if (!displaying) {
      bridgeGroup.visible = true;
      cameraFocus = null;
      updateProgress(completed, currentGear, hasBonus);
      return;
    }

    const ox = view.origin ?? position(index);
    activeGroup.position.set(ox, 0, 0);
    propsGroup.position.set(ox, 0, 0);
    cameraFocus = view.focus || [ox + (index === 0 ? 1.0 : 0), 0.55, index === 0 ? 0.45 : 0.2];
    bridgeGroup.visible = index !== 0;

    // Quest arena deck for all non-bridge quests
    if (index > 0 || view.gearView) {
      addBox(propsGroup, 0, 0.03, 0.1, 9.4, 0.08, 6.2, 0x1e3a52, { noShadow: true });
      addBox(propsGroup, 0, 0.08, 0.1, 9.0, 0.05, 5.8, 0x2a4f66, { noShadow: true });
      for (const dz of [-2.85, 3.05]) addBox(propsGroup, 0, 0.12, dz, 9.1, 0.08, 0.12, PALETTE.gold, { noShadow: true });
      for (const dx of [-4.5, 4.5]) addBox(propsGroup, dx, 0.12, 0.1, 0.12, 0.08, 5.9, PALETTE.gold, { noShadow: true });
    }

    // Featured guest hero standing beside the arena
    const qInfo = index >= 0 ? quests[index] : null;
    if (qInfo && !view.gearView) {
      const heroKey = qInfo.hero;
      if (heroKey && heroKey !== 'nika' && !partyMembers.has(heroKey)) {
        sideHeroModel = createCharacter(heroKey, 0.78);
        sideHeroModel.position.set(ox + (index === 0 ? 7.2 : 5.45), 0, index === 0 ? 0.8 : -0.6);
        sideHeroModel.rotation.y = -0.5;
        actorsGroup.add(sideHeroModel);
      }
      if (qInfo.boss && !ended) {
        bossModel.visible = true;
        // Position Imu clearly to the left of the top math tally so his red eyes & 5-spire crown are 100% unobstructed
        bossModel.position.set(ox - 3.65, 0.15, -3.45);
        bossModel.rotation.y = 0.42;
      }
    }

    if (view.bonusPath === 'compass') {
      addTree(propsGroup, -2.4, -0.8, 0.9, 0x22c55e);
      addTree(propsGroup, -3.1, -1.6, 0.75, 0x4ade80);
    } else if (view.bonusPath === 'glove') {
      for (const dz of [-1.2, 0.2, 1.6]) addBox(propsGroup, 0.4, 0.42, dz, 0.14, 0.82, 0.14, PALETTE.wood);
      addBox(propsGroup, 0.4, 0.55, 0.2, 0.1, 0.16, 3.0, PALETTE.lightWood);
    }

    for (const item of view.items) makeQuestProp(item);
    markers.forEach((m, j) => { m.visible = j >= completed && index !== j; });
    guideRing.visible = false;
  }

  function focusMarker(index, mode = 'next') {
    arrivalAnchor = mode === 'gear' ? 9.2 : index === 0 ? -3.4 : position(index);
    markerMode = mode;
    if (!cameraFocus && !storyFocus) guideRing.visible = mode !== 'end';
  }

  function travel(x, z, callback = null) {
    onArrival = callback;
    const crossRiver = completed > 0 && Math.min(heroPos.x, x) < 6.4 && Math.max(heroPos.x, x) > -2.1;
    path = crossRiver
      ? [new T.Vector3(heroPos.x, 0, 0), new T.Vector3(x, 0, 0), new T.Vector3(x, 0, z)]
      : [new T.Vector3(x, 0, z)];
  }

  function approachBoard(marker, { bridge, gear }, callback) {
    if (bridge) travel(marker - 1.9, 1.45, callback);
    else if (gear) travel(marker - 1.1, 3.65, callback);
    else travel(marker - 5.15, 2.2, callback);
  }

  function resetHero(x, z = 1.5) {
    heroPos.set(x, 0, z);
    lookAtPos.set(x + 1.1, 0.55, 0.5);
    path = [];
    onArrival = null;
    trailHistory.length = 0;
    let idx = 1;
    for (const ch of partyMembers.values()) {
      ch.position.set(x - idx * 1.35, 0, z + (idx % 2 ? 0.55 : -0.55));
      idx += 1;
    }
  }

  function triggerSkill(heroId) {
    celebrationTimer = 2.0;
    const vfx = createSkillVfx(heroId);
    const anchor = (sideHeroModel && sideHeroModel.userData.heroType === heroId)
      ? sideHeroModel.position
      : partyMembers.get(heroId)?.position || heroPos;
    vfx.position.set(anchor.x, 0.1, anchor.z);
    vfxGroup.add(vfx);
    activeVfx.push(vfx);
  }

  function triggerBreakShake() {
    shakeTimer = 0.45;
  }

  function showStory(index) {
    const views = [
      [position(quests.length - 1), 1.4, -1.2],
      [-5.5, 0.8, 0.6],
      [1.2, 0.6, 0.2],
    ];
    storyFocus = index === null ? null : views[index];
    bossModel.visible = index === 0;
    if (index === 0) bossModel.position.set(position(quests.length - 1) - 1.2, 0.6, -2.5);
    bridgeRepairs.visible = !storyFocus;
    updateProgress(completed, currentGear, hasBonus);
    frameCamera(0);
  }

  function project(x, y, z) {
    tempVec.set(x, y, z).project(camera);
    return [(tempVec.x + 1) * width / 2, (1 - tempVec.y) * height / 2];
  }

  function worldPoint(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    raycaster.setFromCamera({
      x: ((clientX - rect.left) / width) * 2 - 1,
      y: 1 - ((clientY - rect.top) / height) * 2,
    }, camera);
    const hit = raycaster.ray.intersectPlane(groundPlane, rayHit);
    return hit ? { x: hit.x, z: hit.z } : null;
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.65));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    frameCamera(0);
  }

  function frameCamera(dt) {
    const target = storyFocus || cameraFocus || [heroPos.x + 2.3, 0.55, 0.25];
    const w = dt ? 1 - Math.exp(-dt * 5.8) : 1;
    lookAtPos.x += (target[0] - lookAtPos.x) * w;
    lookAtPos.y += (target[1] - lookAtPos.y) * w;
    lookAtPos.z += (target[2] - lookAtPos.z) * w;

    // Adaptive distance based on viewport aspect so board fits cleanly on iPad Pro M4 (1194x834) & MacBook (1376x1032)
    const aspect = width / height;
    const zoomScale = aspect < 1.35 ? 1.18 : 1.0;
    const distY = (storyFocus ? 11.2 : cameraFocus ? 10.6 : 11.8) * zoomScale;
    const distZ = (storyFocus ? 14.5 : cameraFocus ? 11.8 : 14.2) * zoomScale;
    const shakeX = shakeTimer > 0 ? Math.sin(elapsed * 55) * 0.22 * shakeTimer : 0;

    camPos.set(lookAtPos.x + 0.6 + shakeX, lookAtPos.y + distY, lookAtPos.z + distZ);
    camera.position.copy(camPos);
    camera.lookAt(lookAtPos);
    camera.updateMatrixWorld();

    sun.position.set(lookAtPos.x - 8, 18, 12);
    sun.target.position.set(lookAtPos.x, 0, 0);
    sun.target.updateMatrixWorld();

    return !cameraFocus || (
      Math.abs(lookAtPos.x - target[0]) < 0.08 &&
      Math.abs(lookAtPos.z - target[2]) < 0.08
    );
  }

  function updateActors(t, dt) {
    if (celebrationTimer > 0) celebrationTimer = Math.max(0, celebrationTimer - dt);
    if (shakeTimer > 0) shakeTimer = Math.max(0, shakeTimer - dt);

    const nextWp = path[0];
    let moving = false;
    if (nextWp) {
      moving = true;
      const dist = heroPos.distanceTo(nextWp);
      const step = dt * 8.6;
      if (dist <= step + 0.05) {
        heroPos.copy(nextWp);
        path.shift();
        if (!path.length && onArrival) {
          const cb = onArrival;
          onArrival = null;
          cb();
        }
      } else {
        const dx = nextWp.x - heroPos.x;
        const dz = nextWp.z - heroPos.z;
        playerModel.rotation.y = Math.atan2(dx, dz);
        heroPos.lerp(nextWp, step / dist);
      }
      if (!trailHistory.length || trailHistory[0].distanceTo(heroPos) > 0.25) {
        trailHistory.unshift(heroPos.clone());
        if (trailHistory.length > 60) trailHistory.pop();
      }
    } else if (cameraFocus) {
      playerModel.rotation.y = 0.55;
    }

    playerModel.position.set(heroPos.x, 0, heroPos.z);
    animateCharacter(playerModel, t, moving, celebrationTimer > 0);

    // Recruited companions follow Luffy in formation or cheer visibly beside quest board without overlapping Robot
    let idx = 0;
    const cheerSpots = [
      [-5.55, -0.35],
      [-5.65, -2.0],
      [5.35, 1.85],
      [5.45, 0.1],
      [5.35, -1.65],
    ];
    for (const ch of partyMembers.values()) {
      const spot = cheerSpots[idx % cheerSpots.length];
      idx += 1;
      if (cameraFocus) {
        const boardX = activeGroup.position.x;
        const standX = boardX + spot[0];
        const standZ = spot[1];
        ch.position.x += (standX - ch.position.x) * Math.min(1, dt * 6);
        ch.position.z += (standZ - ch.position.z) * Math.min(1, dt * 6);
        ch.rotation.y = spot[0] < 0 ? 0.65 : -0.65;
        animateCharacter(ch, t + idx * 0.6, false, celebrationTimer > 0);
      } else {
        const targetPt = trailHistory[Math.min(trailHistory.length - 1, idx * 5)]
          || new T.Vector3(heroPos.x - idx * 1.3, 0, heroPos.z + (idx % 2 ? 0.55 : -0.55));
        const dx = targetPt.x - ch.position.x;
        const dz = targetPt.z - ch.position.z;
        const d = Math.hypot(dx, dz);
        if (d > 0.25) {
          ch.position.x += dx * Math.min(1, dt * 5.2);
          ch.position.z += dz * Math.min(1, dt * 5.2);
          ch.rotation.y = Math.atan2(dx, dz);
        }
        animateCharacter(ch, t + idx * 0.7, d > 0.35, celebrationTimer > 0);
      }
    }

    if (sideHeroModel) animateCharacter(sideHeroModel, t + 1.2, false, celebrationTimer > 0);
    if (ended) bossModel.visible = false;
    if (bossModel.visible) animateCharacter(bossModel, t, false, false);

    // Floating Robot Toán 1 guide cleanly visible in-frame beside Luffy (never overlaps Mario or clips edge)
    const gx = cameraFocus ? heroPos.x + 0.35 : arrivalAnchor;
    const gz = cameraFocus ? heroPos.z + 1.05 : 0.25;
    guideModel.position.set(gx, 0.55, gz);
    guideModel.rotation.y = Math.sin(t * 1.4) * 0.3;
    animateCharacter(guideModel, t, false, false);
    guideModel.visible = !ended || Boolean(cameraFocus || storyFocus);

    guideRing.position.set(arrivalAnchor, 0.08, 0.35);
    guideRing.scale.setScalar(reducedMotion ? 0.92 : 0.92 + 0.12 * Math.sin(t * 4));
    guideRing.visible = !storyFocus && !cameraFocus && markerMode !== 'end';

    // Update ocean waves (only nearby vertices or lightweight global wave)
    if (!reducedMotion) {
      for (let i = 0; i < oceanPos.count; i += 1) {
        const vx = oceanPos.getX(i);
        const vz = oceanPos.getZ(i);
        oceanPos.setY(i, oceanBaseY[i] + Math.sin(vx * 0.22 + t * 1.9) * 0.18 + Math.cos(vz * 0.28 + t * 1.5) * 0.14);
      }
      oceanPos.needsUpdate = true;
    }

    // Rain only on unliberated stormy islands
    const stormy = !reducedMotion && (completed < 4 || Boolean(storyFocus));
    rainMesh.visible = stormy;
    if (stormy) {
      for (let i = 0; i < rainMesh.count; i += 1) {
        const drop = (t * 6.5 + i * 0.27) % 5.5;
        rainDummy.position.set(lookAtPos.x - 10 + ((i * 2.13) % 20) + drop * 0.3, 5.5 - drop, -6 + ((i * 1.71) % 12));
        rainDummy.rotation.z = 0.22;
        rainDummy.updateMatrix();
        rainMesh.setMatrixAt(i, rainDummy.matrix);
      }
      rainMesh.instanceMatrix.needsUpdate = true;
    }

    // Cull far islands for locked 60fps
    for (const ig of islandGroups) ig.visible = Math.abs(ig.position.x - lookAtPos.x) < 42;

    // Update active 3D Skill VFX
    for (let i = activeVfx.length - 1; i >= 0; i -= 1) {
      if (!updateSkillVfx(activeVfx[i], dt)) {
        vfxGroup.remove(activeVfx[i]);
        activeVfx.splice(i, 1);
      }
    }

    // Festival Thousand Sunny arrival + 3D fireworks
    if (ended && sunnyShip) {
      const sec = Math.max(0, t - festivalStart);
      const landed = reducedMotion ? 1 : Math.min(1, sec / 5.5);
      sunnyShip.position.set(7.5 - landed * 2.6, -0.3 + Math.sin(t * 2.2) * 0.14, 11.2 - landed * 4.4);
      for (let i = 0; i < fireworks.length; i += 1) {
        const age = (sec * 0.85 + i * 0.19) % 1;
        const spread = 1.2 + (i % 6) * 0.55;
        fireworks[i].visible = !storyFocus && !reducedMotion && age > 0.08 && age < 0.88;
        fireworks[i].position.set(
          2.2 + Math.cos(i * 1.7) * age * spread,
          3.4 + age * (2.2 + (i % 3)),
          -3.6 + Math.sin(i * 1.3) * age * spread,
        );
      }
    } else {
      for (const fw of fireworks) fw.visible = false;
    }
  }

  function frame() {
    animId = document.hidden ? 0 : requestAnimationFrame(frame);
    const dt = Math.min(0.05, clock.getDelta());
    elapsed += dt;
    updateActors(elapsed, dt);
    const boardReady = frameCamera(dt);
    renderer.render(scene, camera);

    // Estimate projected screen pixels per world unit at board center
    const p0 = project(lookAtPos.x, 0.5, lookAtPos.z);
    const p1 = project(lookAtPos.x + 1, 0.5, lookAtPos.z);
    const unit = Math.max(36, Math.hypot(p1[0] - p0[0], p1[1] - p0[1]));

    onFrame({
      unit,
      hero: [heroPos.x, heroPos.z],
      guide: project(guideModel.position.x, guideModel.position.y + 1.5, guideModel.position.z),
      props: propAnchors,
      point: (x, y, z) => project(x + activeGroup.position.x, y, z),
      motion: path.length > 0,
      boardReady,
    });
  }

  function onVisibility() {
    if (document.hidden) {
      cancelAnimationFrame(animId);
      animId = 0;
    } else if (!animId) {
      clock.getDelta();
      frame();
    }
  }

  canvas.addEventListener('webglcontextlost', e => {
    e.preventDefault();
    cancelAnimationFrame(animId);
    animId = 0;
    onContext(false);
  });
  canvas.addEventListener('webglcontextrestored', () => {
    onContext(true);
    onVisibility();
  });
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', onVisibility);

  buildEnvironment();
  resetHero(heroPos.x);
  resize();
  frame();

  return {
    paint,
    travel,
    approachBoard,
    resetHero,
    focusMarker,
    updateProgress,
    worldPoint,
    showStory,
    triggerSkill,
    triggerBreakShake,
    showBridge() { bridgeGroup.visible = true; },
  };
}
