import { bridgeX, position, quests } from './quests.mjs';

const T = globalThis.THREE;
const color = {
  night: 0x17263a, water: 0x28596d, foam: 0x69abac, sand: 0xd9b478,
  green: 0x608b67, moss: 0x8baa72, dark: 0x345b53, soil: 0x674d50,
  wood: 0xae724d, lightWood: 0xe5ae70, steel: 0x536c7d,
  gold: 0xffce66, sky: 0x69cecd, peach: 0xee9378, violet: 0xbca6e5,
  ivory: 0xffedc1, clay: 0xae665d, coal: 0x35364c, white: 0xfff2d4,
};
const people = [
  ['#a8644a', '#93d5bd', '#3a3144'], ['#d99b71', '#db8a88', '#512e39'],
  ['#bc815d', '#8db2d8', '#473442'], ['#e6b589', '#b5a0db', '#6d3b44'],
  ['#ce8b63', '#ffcd67', '#4d3545'], ['#8f574b', '#85b6ad', '#42364a'],
];
const layouts = [
  { edge: [0x78a879, 0x6e9b73, 0x95a871], center: 0xb4966b, roof: 0xc7736e },
  { edge: [0x6a926b, 0x7a9c6c, 0x9ba874], center: 0xc29c6e, roof: 0xb96d80 },
  { edge: [0x798a82, 0x899782, 0x9fa58a], center: 0xb6a18c, roof: 0xa17187 },
  { edge: [0x788e9c, 0x8c9d95, 0x68929a], center: 0xafad94, roof: 0x767ba9 },
  { edge: [0x71878d, 0x90a0a0, 0x98a1ac], center: 0xc4ad9a, roof: 0xa97789 },
];

function makeSprite(draw) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 24;
  const ctx = canvas.getContext('2d');
  draw((hex, x, y, w, h) => {
    ctx.fillStyle = hex;
    ctx.fillRect(x, y, w, h);
  });
  const texture = new T.CanvasTexture(canvas);
  texture.magFilter = texture.minFilter = T.NearestFilter;
  texture.generateMipmaps = false;
  texture.encoding = T.sRGBEncoding;
  return texture;
}

function robotTexture() {
  return makeSprite(r => {
    r('#273345', 7, 17, 10, 5); r('#324759', 4, 9, 16, 11);
    r('#517485', 6, 15, 12, 4); r('#76ccc0', 8, 16, 8, 2);
    r('#182b3e', 3, 5, 18, 10); r('#5c8c96', 5, 4, 14, 10);
    r('#a5e0d1', 7, 4, 10, 2); r('#26354b', 7, 7, 10, 6);
    r('#e8f6ca', 8, 8, 2, 3); r('#e8f6ca', 14, 8, 2, 3);
    r('#fed077', 5, 14, 14, 2); r('#f8a36b', 16, 15, 4, 3);
    r('#526c78', 11, 1, 2, 3); r('#ffe284', 10, 0, 4, 2);
    r('#93bdbc', 7, 20, 3, 2); r('#93bdbc', 14, 20, 3, 2);
  });
}

function personTexture([skin, shirt, hair], index) {
  return makeSprite(r => {
    r('#2f3347', 6, 15, 12, 5); r(shirt, 5, 11, 14, 6);
    r(skin, 5, 12, 2, 3); r(skin, 17, 12, 2, 3);
    r(hair, 6, 3, 12, 9); r(skin, 8, 6, 8, 6); r(hair, 8, 4, 8, 3);
    r('#513b46', 9, 8, 1, 2); r('#513b46', 14, 8, 1, 2);
    r('#fff2c5', 10, 12, 4, 2); r('#513b46', 6, 19, 5, 2); r('#513b46', 13, 19, 5, 2);
    if (index === 4) {
      r('#9b6131', 7, 11, 10, 4);
      r('#ffcf5b', 7, 11, 10, 3);
      r('#ffdf7e', 14, 13, 3, 4);
    }
  });
}

function fireflyTexture() {
  return makeSprite(r => {
    r('#708e7b', 3, 8, 6, 4); r('#708e7b', 15, 8, 6, 4);
    r('#90c8af', 4, 6, 5, 3); r('#90c8af', 15, 6, 5, 3);
    r('#957056', 8, 8, 8, 8); r('#f8bc64', 8, 11, 8, 5);
    r('#ffea9b', 10, 12, 4, 4); r('#3b3547', 10, 9, 1, 2); r('#3b3547', 13, 9, 1, 2);
  });
}

const facePips = {
  1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]],
  4: [[-1, -1], [-1, 1], [1, -1], [1, 1]],
  5: [[-1, -1], [-1, 1], [0, 0], [1, -1], [1, 1]],
  6: [[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 0], [1, 1]],
};

export function createWorld(canvas, onFrame, onContext) {
  const context = canvas.getContext('webgl2', {
    alpha: false, antialias: false, stencil: false, premultipliedAlpha: false, powerPreference: 'high-performance',
  });
  if (!context) throw new Error('WebGL 2 unavailable');
  const renderer = new T.WebGLRenderer({ canvas, context });
  renderer.outputEncoding = T.sRGBEncoding;
  const scene = new T.Scene();
  scene.background = new T.Color(color.water).convertSRGBToLinear();
  scene.fog = new T.Fog(scene.background, 23, 59);
  const camera = new T.OrthographicCamera(-8, 8, 5, -5, 0.1, 80);
  const geo = new T.BoxGeometry();
  const shadowGeo = new T.CircleGeometry(1, 12);
  const hoverGeo = new T.RingGeometry(0.73, 0.93, 4);
  const meshCache = new Map();
  const temporary = new T.Vector3();
  const raycaster = new T.Raycaster();
  const ground = new T.Plane(new T.Vector3(0, 1, 0), 0);
  const hit = new T.Vector3();
  const look = new T.Vector3(-4, 0.3, 0);
  const clock = new T.Clock();
  const spriteMaterials = [robotTexture(), fireflyTexture(), ...people.map(personTexture)]
    .map(map => new T.SpriteMaterial({ map, alphaTest: 0.5 }));
  const diceMaterials = [4, 3, 5, 2, 6, 1].map(n => {
    const map = makeSprite(r => {
      r('#b6c5b5', 0, 0, 24, 24); r('#fbebc4', 2, 2, 20, 20);
      r('#fff6d7', 2, 2, 20, 2);
      facePips[n].forEach(([x, y]) => r('#314354', 10 + x * 6, 10 + y * 6, 4, 4));
    });
    return new T.MeshBasicMaterial({ map });
  });
  const waterSurface = new T.Mesh(new T.PlaneGeometry(450, 240), mat(color.water, true));
  waterSurface.rotation.x = -Math.PI / 2;
  waterSurface.position.set(65, -0.49, 0);
  scene.add(waterSurface);
  const ambient = new T.HemisphereLight(0xffefd2, 0x7589a3, 0.97);
  const sun = new T.DirectionalLight(0xffe4b6, 0.63);
  sun.position.set(-5, 10, 7);
  scene.add(ambient, sun);

  const active = new T.Group();
  const environment = new T.Group();
  const props = new T.Group();
  const bridge = new T.Group();
  const bridgeRepairs = new T.Group();
  bridge.add(bridgeRepairs);
  const citizens = new T.Group();
  scene.add(environment, bridge, active, props, citizens);

  const walker = sprite(0, 1.65);
  const guide = sprite(1, 0.94);
  const crossing = sprite(5, 1.43);
  const guideRing = new T.Mesh(hoverGeo, mat(color.gold, true));
  guideRing.rotation.x = -Math.PI / 2;
  crossing.visible = false;
  guideRing.visible = false;
  citizens.add(walker, guide, crossing, guideRing);
  const hero = new T.Vector3(-6.5, 0, 1.45);
  let path = [];
  let onArrival = null;
  let cameraFocus = null;
  let storyFocus = null;
  let zoom = 10.8;
  let width = 1;
  let height = 1;
  let paintIndex = -1;
  let gearTable = false;
  let newBridge = false;
  let crossingStart = -1;
  let currentGear = null;
  let arrivalAnchor = 0;
  let completed = 0;
  let ended = false;
  let waveMeshes;
  let boat;
  let festivalAt = -1;
  let ripples;
  const townLights = [];
  const markers = [];
  const decorations = [];
  const embers = [];
  const rainTransform = new T.Object3D();
  let elapsed = 0;
  let animation = 0;
  let markerMode = 'next';
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const propAnchors = new Map();

  function mat(hex, glowing = false) {
    const key = hex + ':' + glowing;
    if (!meshCache.has(key)) {
      const shade = new T.Color(hex).convertSRGBToLinear();
      meshCache.set(key, glowing ? new T.MeshBasicMaterial({ color: shade }) : new T.MeshLambertMaterial({ color: shade }));
    }
    return meshCache.get(key);
  }

  function box(parent, x, y, z, w, h, d, hex, glow = false) {
    const mesh = new T.Mesh(geo, mat(hex, glow));
    mesh.position.set(x, y, z);
    mesh.scale.set(w, h, d);
    parent.add(mesh);
    return mesh;
  }

  function batchBoxes(layer, preserved = new Set(), deep = false) {
    const byMaterial = new Map();
    const collect = mesh => {
      if (mesh.geometry !== geo || mesh.isInstancedMesh || Array.isArray(mesh.material) || preserved.has(mesh)) return;
      if (!byMaterial.has(mesh.material)) byMaterial.set(mesh.material, []);
      byMaterial.get(mesh.material).push(mesh);
    };
    if (deep) layer.traverse(collect);
    else layer.children.forEach(collect);
    layer.updateMatrixWorld(true);
    const base = new T.Matrix4().copy(layer.matrixWorld).invert();
    const local = new T.Matrix4();
    for (const [material, meshes] of byMaterial) {
      if (meshes.length < 3) continue;
      const batch = new T.InstancedMesh(geo, material, meshes.length);
      batch.frustumCulled = false;
      meshes.forEach((mesh, index) => {
        batch.setMatrixAt(index, local.multiplyMatrices(base, mesh.matrixWorld));
        mesh.parent.remove(mesh);
      });
      layer.add(batch);
    }
  }

  function sprite(index, scale) {
    const model = new T.Sprite(spriteMaterials[index]);
    model.scale.set(scale, scale, 1);
    return model;
  }

  function shadow(parent, x, z, scale = 0.55) {
    const shape = new T.Mesh(shadowGeo, mat(0x39544e));
    shape.rotation.x = -Math.PI / 2;
    shape.position.set(x, 0.035, z);
    shape.scale.set(scale, scale * 0.7, 1);
    parent.add(shape);
  }

  function tree(parent, x, z, size, palette = color.green) {
    box(parent, x, 0.68 * size, z, 0.34 * size, 1.36 * size, 0.32 * size, color.wood);
    box(parent, x, 1.4 * size, z, 1.62 * size, 0.53 * size, 1.43 * size, color.dark);
    box(parent, x - 0.15 * size, 1.8 * size, z - 0.15 * size, 1.28 * size, 0.55 * size, 1.18 * size, palette);
    box(parent, x - 0.16 * size, 2.12 * size, z - 0.15 * size, 0.74 * size, 0.22 * size, 0.67 * size, color.moss);
  }

  function house(parent, x, z, roof, tall = false) {
    const h = tall ? 3.1 : 1.95;
    const w = tall ? 1.85 : 3.1;
    box(parent, x, h / 2, z, w, h, 2.1, color.ivory);
    box(parent, x, 0.13, z + 0.04, w + 0.13, 0.25, 2.25, color.soil);
    for (let j = 0; j < 4; j += 1) {
      box(parent, x, h + 0.12 + 0.19 * j, z - 0.04, w + 0.36 - j * 0.25, 0.19, 2.43 - 0.47 * j, roof);
    }
    for (const dx of [-w / 2 + 0.48, w / 2 - 0.48]) {
      box(parent, x + dx, h * 0.62, z + 1.067, 0.52, 0.59, 0.065, color.coal);
      const pane = box(parent, x + dx, h * 0.62, z + 1.11, 0.35, 0.38, 0.05, color.gold, true);
      townLights.push(pane);
      box(parent, x + dx, h * 0.62, z + 1.15, 0.05, 0.38, 0.035, color.wood);
    }
    box(parent, x, 0.47, z + 1.08, 0.68, 0.91, 0.09, color.wood);
    box(parent, x + 0.19, 0.44, z + 1.139, 0.07, 0.08, 0.027, color.gold, true);
  }

  function lighthouse(parent, x, z) {
    box(parent, x, 0.27, z, 2.35, 0.54, 2.35, color.soil);
    for (let i = 0; i < 5; i += 1) {
      box(parent, x, 0.92 + i * 0.66, z, 1.92 - i * 0.1, 0.66, 1.92 - i * 0.1, i % 2 ? color.clay : color.ivory);
    }
    box(parent, x, 3.92, z, 1.92, 0.18, 1.92, color.steel);
    const lamp = box(parent, x, 4.28, z, 1.15, 0.64, 1.15, color.gold, true);
    townLights.push(lamp);
    for (const dx of [-0.69, 0.69]) {
      for (const dz of [-0.69, 0.69]) box(parent, x + dx, 4.28, z + dz, 0.11, 0.68, 0.11, color.steel);
    }
    box(parent, x, 4.65, z, 1.54, 0.16, 1.54, color.clay);
    box(parent, x, 4.78, z, 1.18, 0.14, 1.18, color.clay);
    box(parent, x, 4.91, z, 0.65, 0.14, 0.65, color.gold);
    for (const [dx, dz] of [[-4, -3.8], [-4.7, 1.5], [3.9, -2], [4.3, 1.9]]) {
      box(parent, dx, 0.58, dz, 0.1, 1.16, 0.1, color.wood);
      townLights.push(box(parent, dx, 1.25, dz, 0.3, 0.3, 0.3, color.gold, true));
    }
  }

  function skiff(parent, x, z, hull = color.wood) {
    box(parent, x, 0.04, z, 2.28, 0.32, 0.92, hull);
    box(parent, x - 1.23, 0.01, z, 0.22, 0.22, 0.55, hull);
    box(parent, x + 1.23, 0.01, z, 0.22, 0.22, 0.55, hull);
    box(parent, x, 0.29, z, 1.85, 0.08, 0.59, color.lightWood);
    box(parent, x, 0.86, z, 0.085, 1.2, 0.085, color.soil);
    box(parent, x - 0.39, 1.13, z, 0.75, 0.48, 0.04, color.ivory);
  }

  function seeded(x, z) {
    return (Math.imul(x, 15731) ^ Math.imul(z + 53, 789221)) >>> 0;
  }

  function terrain() {
    const tile = 1.18;
    const entries = [];
    const waves = [];
    const patches = [];
    const limit = Math.ceil((position(quests.length - 1) + 15) / tile);
    for (let i = -12; i < limit; i += 1) {
      const x = i * tile;
      const quest = quests[Math.min(quests.length - 1, Math.max(0, Math.round(x / 13)))];
      const layout = layouts[quest.area];
      for (let j = -9; j <= 9; j += 1) {
        const z = j * tile;
        const random = seeded(i, j);
        const coast = 4 + (random % 4 === 0 ? 1 : 0);
        if (Math.abs(j) > coast || (x >= -1.6 && x <= 6.45)) {
          if (random % 6 === 0) waves.push([x, z, 0.28 + (random % 7) * 0.09]);
          continue;
        }
        const pathTile = Math.abs(j) <= 1 || (Math.abs(j) === 2 && random % 4 === 0);
        const hex = pathTile ? layout.center : Math.abs(j) === coast ? color.sand : layout.edge[random % layout.edge.length];
        entries.push({ x, z, hex, h: pathTile ? 0.33 : 0.36 + (random % 4) * 0.025 });
        if (random % 3 === 0) {
          const offsets = [((random >> 3) % 5) * 0.12 - 0.32, ((random >> 5) % 5) * 0.14 - 0.34];
          patches.push([x + offsets[0], z + offsets[1], pathTile ? 0x9b855f : layout.edge[(random + 1) % 3]]);
        }
      }
    }
    const terrainMesh = new T.InstancedMesh(geo, new T.MeshLambertMaterial({ color: 0xffffff }), entries.length);
    const dummy = new T.Object3D();
    const c = new T.Color();
    entries.forEach(({ x, z, hex, h }, i) => {
      dummy.position.set(x, -h / 2, z);
      dummy.scale.set(tile + 0.004, h, tile + 0.004);
      dummy.updateMatrix();
      terrainMesh.setMatrixAt(i, dummy.matrix);
      terrainMesh.setColorAt(i, c.setHex(hex).convertSRGBToLinear());
    });
    terrainMesh.frustumCulled = false;
    environment.add(terrainMesh);
    const patchMesh = new T.InstancedMesh(geo, terrainMesh.material, patches.length);
    patches.forEach(([x, z, hex], i) => {
      dummy.position.set(x, 0.005, z);
      dummy.scale.set(0.1 + (i % 4) * 0.048, 0.025, 0.08 + (i % 3) * 0.06);
      dummy.updateMatrix();
      patchMesh.setMatrixAt(i, dummy.matrix);
      patchMesh.setColorAt(i, c.setHex(hex).convertSRGBToLinear());
    });
    patchMesh.frustumCulled = false;
    environment.add(patchMesh);
    const stripes = new T.InstancedMesh(geo, mat(color.foam, true), waves.length);
    waves.forEach(([x, z, w], i) => {
      dummy.position.set(x, -0.465, z);
      dummy.scale.set(w, 0.025, 0.05);
      dummy.updateMatrix();
      stripes.setMatrixAt(i, dummy.matrix);
    });
    stripes.frustumCulled = false;
    environment.add(stripes);
    waveMeshes = stripes;
    ripples = new T.InstancedMesh(geo, mat(0x85b6ae, true), 32);
    ripples.frustumCulled = false;
    environment.add(ripples);
  }

  function buildEnvironment() {
    terrain();
    for (let i = 0; i < 5; i += 1) plank(bridge, bridgeX(i), 0.06, 0);
    batchBoxes(bridge);
    for (let i = 0; i < quests.length; i += 1) {
      const x = position(i);
      const area = quests[i].area;
      const layout = layouts[area];
      const g = new T.Group();
      g.position.x = x;
      decorations.push(g);
      environment.add(g);
      if (i === 0) {
        house(g, -7.5, -3.7, layout.roof);
        tree(g, -10.2, -2.7, 1.12);
        tree(g, -4.2, -4.3, 0.93);
        tree(g, -9.5, 3.9, 0.9);
        skiff(g, 1.2, -3.7, color.clay);
        for (const s of [-1.03, 1.03]) {
          for (const px of [-1.57, 6.69]) box(g, px, 0.28, s, 0.2, 0.78, 0.21, color.wood);
        }
      } else {
        if (i === quests.length - 1) {
          lighthouse(g, 1.8, -3.55);
          skiff(g, -0.7, 6.45, color.clay);
          boat = new T.Group();
          boat.position.set(5.3, 0, 10.9);
          skiff(boat, 0, 0, 0x77a8a0);
          g.add(boat);
          for (let j = 0; j < 34; j += 1) {
            const spark = box(g, 0, 0, 0, 0.08, 0.08, 0.08, [color.gold, color.peach, color.sky][j % 3], true);
            embers.push(spark);
          }
        } else if (i === 3) {
          skiff(g, 0.3, -6.8);
          skiff(g, -4.5, -6.1, color.clay);
          house(g, 2.2, -4.02, layout.roof);
        } else if (i === 5) {
          tree(g, -2.9, -4.06, 1.24);
          tree(g, 1.7, -4.12, 1.3);
          tree(g, 4.6, -3.4, 0.85);
        } else {
          house(g, i % 2 ? -1.8 : 1.5, -4.15, layout.roof, i === 7);
          tree(g, i % 2 ? 3.7 : -3.7, -3.64, 0.9 + (i % 4) * 0.1, layout.edge[0]);
        }
        tree(g, 5.1, 3.8, 0.8, layout.edge[1]);
        box(g, -3.35, 0.32, 4.5, 0.64, 0.63, 0.47, color.steel);
      }
      for (let j = 0; j < 9; j += 1) {
        const px = -5.1 + j * 1.2;
        if (i === 0 && px > -2) continue;
        const pz = j % 2 ? 4.06 + (j % 3) * 0.3 : -3.03;
        box(g, px, 0.105, pz, 0.3, 0.19, 0.28, layout.edge[j % 3]);
        if (j % 3 === 0) box(g, px, 0.234, pz, 0.16, 0.09, 0.16, j % 2 ? color.peach : color.gold);
      }
      const marker = new T.Group();
      marker.position.set(i === 0 ? -3.25 : 0, 0.03, 0.4);
      box(marker, 0, 0.3, 0, 0.14, 0.6, 0.14, color.wood);
      box(marker, 0, 0.68, 0, 0.63, 0.27, 0.13, color.soil);
      box(marker, 0, 0.71, 0.075, 0.39, 0.09, 0.03, color.gold, true);
      markers.push(marker);
      g.add(marker);
    }
    const moving = new Set([...townLights, ...embers]);
    decorations.forEach(group => batchBoxes(group, moving));
    updateProgress(0, null, false);
  }

  function updateProgress(next, gear, bonus) {
    if (next > 0 && !newBridge) {
      newBridge = true;
      for (let i = 5; i < 8; i += 1) {
        plank(bridgeRepairs, bridgeX(i), 0.06, 0);
      }
      batchBoxes(bridgeRepairs);
    }
    if (next > completed && next === 1) crossingStart = elapsed;
    if (next > completed && next === quests.length) festivalAt = elapsed;
    completed = next;
    currentGear = gear;
    ended = next >= quests.length;
    markers.forEach((marker, index) => { marker.visible = index >= next && paintIndex !== index; });
    updateTownLights();
    guideRing.visible = !ended && paintIndex < 0;
    if (bonus) {
      const existing = citizens.getObjectByName('badge-light');
      if (!existing) {
        const gem = box(citizens, hero.x, 1.3, hero.z, 0.12, 0.12, 0.12, color.gold, true);
        gem.name = 'badge-light';
      }
    }
  }

  function updateTownLights() {
    townLights.forEach((light, index) => {
      const lit = !storyFocus && (ended || index < Math.min(townLights.length - 5, completed * 2));
      light.material = mat(lit ? color.gold : 0x756f76, true);
    });
  }

  function plank(parent, x, y, z) {
    box(parent, x, y, z, 1.025, 0.17, 1.5, color.wood);
    box(parent, x, y + 0.095, z + 0.06, 0.97, 0.04, 1.33, color.lightWood);
    box(parent, x - 0.23, y + 0.119, z + 0.19, 0.048, 0.008, 0.69, 0xc98e60);
    box(parent, x + 0.05, y + 0.119, z - 0.26, 0.07, 0.008, 0.46, 0xf2be7b);
    for (const end of [-0.55, 0.57]) box(parent, x + 0.32, y + 0.124, z + end, 0.08, 0.023, 0.08, color.soil);
  }

  function basket(parent, tilt) {
    const model = new T.Group();
    if (tilt) model.rotation.z = -0.33;
    box(model, 0, 0.22, 0, 2.45, 0.29, 0.68, color.wood);
    box(model, 0, 0.41, -0.32, 2.53, 0.12, 0.14, color.lightWood);
    box(model, 0, 0.41, 0.32, 2.53, 0.12, 0.14, color.lightWood);
    for (const x of [-1.24, 1.24]) box(model, x, 0.41, 0, 0.14, 0.13, 0.7, color.lightWood);
    parent.add(model);
  }

  function questObject(item) {
    const group = new T.Group();
    const { kind, id, y = 0.11, x, z } = item;
    group.position.set(x, y, z);
    const tint = color[item.color] || color.gold;
    let height = 0.5;
    let w = 0.76;
    let h = 0.62;
    const b = (dx, dy, dz, sx, sy, sz, hex, glow = false) => box(group, dx, dy, dz, sx, sy, sz, hex, glow);
    switch (kind) {
      case 'plank':
        plank(group, 0, 0, 0);
        height = 0.18; w = 0.97; h = 1.08;
        break;
      case 'empty-plank':
        b(0, -0.31, 0, 0.96, 0.05, 1.48, 0x4f8990);
        for (const dx of [-0.42, 0.42]) b(dx, 0.024, 0, 0.075, 0.045, 1.48, color.gold, true);
        for (const dz of [-0.71, 0.71]) b(0, 0.024, dz, 0.91, 0.045, 0.075, color.gold, true);
        height = 0.05; w = 0.96; h = 1.02;
        break;
      case 'block':
        b(0, 0.36, 0, 0.69, 0.7, 0.69, tint);
        b(-0.19, 0.72, 0, 0.17, 0.065, 0.52, color.ivory);
        height = 0.53;
        break;
      case 'turntable':
        b(0, 0.24, 0, 1.64, 0.36, 1.02, color.soil);
        b(0, 0.44, 0, 1.48, 0.08, 0.93, color.steel);
        b(0, 0.51, 0, 0.59, 0.12, 0.56, color.sky);
        height = 0.55; w = 1.48; h = 0.84;
        break;
      case 'basket':
        basket(group, item.tilt);
        height = 0.49; w = 2.48; h = 0.92;
        break;
      case 'gem': {
        const gem = b(0, 0.22, 0, 0.39, 0.39, 0.31, tint, true);
        gem.rotation.z = Math.PI / 4;
        b(-0.07, 0.32, 0.162, 0.11, 0.095, 0.015, color.white, true);
        height = 0.3; w = 0.64; h = 0.7;
        break;
      }
      case 'apple':
        b(0, 0.08, 0, 0.39, 0.4, 0.37, 0xd76d68, true);
        b(-0.08, 0.17, 0.195, 0.08, 0.1, 0.015, 0xffb284, true);
        b(0.05, 0.314, 0, 0.16, 0.095, 0.16, color.moss, true);
        height = 0.14;
        break;
      case 'canopy':
        b(0, 0.4, -0.44, 0.54, 0.8, 0.4, color.wood);
        b(0, 0.32, 0, 6.1, 0.27, 2.45, color.dark);
        b(0, 0.46, -0.14, 5.67, 0.24, 2.08, color.green);
        b(-0.23, 0.6, -0.31, 4.73, 0.16, 1.68, color.moss);
        break;
      case 'villager': {
        const actor = sprite(2 + item.variant, 1.55);
        actor.position.y = 0.72;
        group.add(actor);
        shadow(group, 0, 0, 0.48);
        height = item.group ? 0.72 : 1.38;
        if (item.group) { w = 1.17; h = 1.44; }
        break;
      }
      case 'plate':
        b(0, 0.04, 0, 0.791, 0.07, 0.65, color.steel);
        b(0, 0.1, 0, 0.69, 0.07, 0.56, color.ivory);
        if (item.filled) b(0, 0.19, 0, 0.43, 0.15, 0.37, color.peach);
        height = 0.17;
        break;
      case 'meal':
        b(0, 0.15, 0, 0.48, 0.22, 0.42, color.peach);
        b(0, 0.27, 0, 0.36, 0.05, 0.32, color.lightWood);
        height = 0.23; w = 0.66;
        break;
      case 'candle':
        b(0, 0.24, 0, 0.28, 0.47, 0.27, color.ivory);
        b(0, 0.24, 0.145, 0.28, 0.08, 0.027, color.violet);
        b(0, 0.51, 0, 0.1, 0.09, 0.1, color.coal);
        if (item.lit) {
          b(0, 0.66, 0, 0.16, 0.23, 0.16, color.peach, true);
          b(0, 0.71, 0, 0.085, 0.115, 0.16, color.gold, true);
        }
        height = 0.56; w = 0.83; h = 0.91;
        break;
      case 'stick': {
        const len = item.length;
        const glow = item.removed ? 0x6d6671 : color.gold;
        b(0, 0.11, 0, item.tall ? 0.13 : len, 0.11, item.tall ? len : 0.13, glow, true);
        b(item.tall ? 0 : len / 2 - 0.07, 0.129, item.tall ? -len / 2 + 0.07 : 0, 0.14, 0.15, 0.14,
          item.removed ? 0x716977 : color.peach, true);
        height = 0.15; w = item.tall ? 0.54 : len; h = item.tall ? len * 0.74 : 0.38;
        break;
      }
      case 'tile':
        b(0, 0.01, 0, 1.62, 0.055, 1.62, 0x6b9993, true);
        break;
      case 'dice': {
        const die = new T.Mesh(geo, diceMaterials);
        die.scale.setScalar(1.92);
        const facing = [[0.04, -0.26, 0], [0.06, 0.95, 0.08], [-0.56, 0.19, 0.04], [0.07, -0.28, 0]][item.face];
        die.rotation.set(...facing);
        die.position.y = 1.1;
        group.add(die);
        height = 1.35; w = 2.2; h = 2.05;
        break;
      }
      case 'socket':
        b(0, 0.27, 0, 2.12, 0.47, 1.77, color.steel);
        b(0, 0.55, 0, 1.86, 0.15, 1.52, tint);
        b(0, 0.65, 0, 1.29, 0.065, 1.02, color.coal);
        for (let n = 0; n < item.charge; n += 1) {
          b((n % 3 - 1) * 0.31, 0.76, Math.floor(n / 3) * 0.53 - 0.3, 0.18, 0.18, 0.18, tint, true)
            .rotation.z = Math.PI / 4;
        }
        height = 0.78; w = 1.93; h = 1.48;
        break;
      case 'gear-lamp':
        b(0, 0.27, 0, 0.8, 0.48, 0.76, color.soil);
        b(0, 0.55, 0, 0.62, 0.41, 0.59, color.gold, true);
        b(0, 0.8, 0, 0.73, 0.12, 0.7, color.wood);
        height = 0.65; w = 1.6;
        break;
      case 'gear-glove':
        b(0, 0.25, 0, 0.9, 0.43, 0.72, color.steel);
        b(0, 0.53, 0, 0.87, 0.21, 0.61, color.sky);
        for (const dx of [-0.33, 0, 0.33]) b(dx, 0.65, -0.11, 0.18, 0.24, 0.41, color.violet);
        height = 0.65; w = 1.6;
        break;
    }
    group.name = id;
    active.add(group);
    propAnchors.set(id, { x, y: y + height, z, w, h });
  }

  function paint(view, index) {
    const displaying = Boolean(view);
    paintIndex = displaying ? index : -1;
    gearTable = Boolean(view?.gearView);
    for (const layer of [active, props]) {
      for (const part of layer.children) {
        if (part.isInstancedMesh) part.dispose?.();
      }
      layer.clear();
    }
    propAnchors.clear();
    if (!displaying) {
      bridge.visible = true;
      updateProgress(completed, currentGear, Boolean(citizens.getObjectByName('badge-light')));
      cameraFocus = null;
      return;
    }
    const x = view.origin ?? position(index);
    active.position.set(x, 0, 0);
    props.position.set(x, 0, 0);
    cameraFocus = view.focus || [x + (index === 0 ? 0.85 : 0), 0.26, index === 0 ? 0.62 : 0.3];
    bridge.visible = index !== 0;
    if (index > 0 || view.gearView) {
      box(props, 0, 0.025, 0.08, 8.72, 0.075, 5.62, 0x8f8a78);
      box(props, 0, 0.073, 0.08, 8.53, 0.035, 5.44, 0x677c74);
      for (const z of [-2.61, 2.75]) box(props, 0, 0.106, z, 8.52, 0.038, 0.1, 0xcaac83);
      for (const dx of [-4.2, 4.2]) box(props, dx, 0.106, 0.07, 0.1, 0.038, 5.44, 0xcaac83);
    }
    if (quests[index]?.id === 'merge' && !view.gearView) {
      skiff(props, 0, -1.44);
    }
    if (view.bonusPath === 'lamp') {
      tree(props, -2.2, -0.7, 0.64);
      tree(props, -2.9, -1.45, 0.51);
      if (view.items[0].id === 'bonus-gem') {
        box(props, -1.8, 0.04, 0.1, 2.8, 0.045, 1.28, color.gold, true);
      }
    } else if (view.bonusPath === 'glove') {
      for (const z of [-1.08, 0.7, 1.61]) box(props, 0.43, 0.36, z, 0.12, 0.69, 0.13, color.wood);
      box(props, 0.43, 0.46, 0.18, 0.08, 0.15, 2.83, color.lightWood);
      if (view.items[0].id === 'bonus-gem') basket(props, false);
    }
    for (const item of view.items) questObject(item);
    batchBoxes(active, undefined, true);
    batchBoxes(props);
    markers.forEach((marker, j) => { marker.visible = j >= completed && index !== j; });
    guideRing.visible = false;
  }

  function focusMarker(index, mode = 'next') {
    arrivalAnchor = mode === 'gear' ? 8.65 : index === 0 ? -3.21 : position(index);
    markerMode = mode;
    if (!cameraFocus) guideRing.visible = mode !== 'end';
  }

  function travel(x, z, callback = null) {
    onArrival = callback;
    const crossFromBank = completed > 0 && Math.min(hero.x, x) < 6.75 && Math.max(hero.x, x) > -1.6;
    path = crossFromBank
      ? [new T.Vector3(hero.x, 0, 0), new T.Vector3(x, 0, 0), new T.Vector3(x, 0, z)]
      : [new T.Vector3(x, 0, z)];
  }

  function approachBoard(marker, { bridge, gear }, callback) {
    // The bridge marker is already on the west bank. The gear table sits on the east bank.
    if (bridge) travel(marker - 2.03, 1.46, callback);
    else if (gear) travel(marker - 0.82, 3.65, callback);
    else travel(marker - 5.25, 2.42, callback);
  }

  function resetHero(x, z = 1.44) {
    hero.set(x, 0, z);
    look.set(x + 2.5, 0.3, 0.2);
    path = [];
    onArrival = null;
  }

  function project(x, y, z) {
    temporary.set(x, y, z).project(camera);
    return [(temporary.x + 1) * width / 2, (1 - temporary.y) * height / 2];
  }

  function worldPoint(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    raycaster.setFromCamera({
      x: (clientX - rect.left) / width * 2 - 1,
      y: 1 - (clientY - rect.top) / height * 2,
    }, camera);
    const projected = raycaster.ray.intersectPlane(ground, hit);
    return projected ? { x: projected.x, z: projected.z } : null;
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.55));
    renderer.setSize(width, height, false);
    frameCamera(0);
  }

  function frameCamera(dt) {
    const target = storyFocus || cameraFocus || [hero.x + 2.55, 0.26, 0.28];
    const weight = dt ? 1 - Math.exp(-dt * 5.6) : 1;
    const goal = storyFocus ? 11.85 : cameraFocus ? (paintIndex === 0 ? 9.55 : 9.15) : 11.3;
    zoom += (goal - zoom) * weight;
    look.x += (target[0] - look.x) * weight;
    look.y += (target[1] - look.y) * weight;
    look.z += (target[2] - look.z) * weight;
    const minWidth = cameraFocus ? (paintIndex === 0 ? 13.7 : 12.45) : 9.8;
    const viewH = Math.max(zoom, minWidth / (width / height));
    camera.left = -viewH * width / height / 2;
    camera.right = -camera.left;
    camera.top = viewH / 2;
    camera.bottom = -camera.top;
    camera.updateProjectionMatrix();
    camera.position.set(look.x + 0.95, look.y + 10.95, look.z + 10.9);
    camera.lookAt(look);
    camera.updateMatrixWorld();
    return !cameraFocus || (
      Math.abs(look.x - target[0]) < 0.035 &&
      Math.abs(look.z - target[2]) < 0.035 &&
      Math.abs(zoom - goal) < 0.035
    );
  }

  function showStory(index) {
    const views = [
      [-4.4, 0.48, -0.3],
      [position(quests.length - 1) - 0.4, 1.5, -0.8],
      [0.7, 0.56, 0.25],
    ];
    storyFocus = index === null ? null : views[index];
    bridgeRepairs.visible = !storyFocus;
    updateTownLights();
    frameCamera(0);
  }

  function actors(t, dt) {
    const next = path[0];
    if (next) {
      const distance = hero.distanceTo(next);
      if (distance < dt * 7.3 + 0.04) {
        hero.copy(next);
        path.shift();
        if (!path.length && onArrival) {
          const done = onArrival;
          onArrival = null;
          done();
        }
      } else {
        hero.lerp(next, dt * 7.3 / distance);
      }
    }
    const bob = !reducedMotion && path.length ? Math.abs(Math.sin(t * 16)) * 0.14 : 0;
    walker.position.set(hero.x, 0.8 + bob, hero.z);
    const fx = cameraFocus ? hero.x - (gearTable ? 1.15 : 0) : arrivalAnchor;
    const fz = cameraFocus ? hero.z - (gearTable ? 0.25 : 1.65) : 0.23;
    guide.position.set(fx, 1.13 + (reducedMotion ? 0 : Math.sin(t * 4.2) * 0.13), fz);
    guide.visible = !ended || Boolean(cameraFocus || storyFocus);
    guideRing.position.set(arrivalAnchor, 0.104, fz);
    guideRing.scale.setScalar(reducedMotion ? 0.86 : 0.86 + 0.09 * Math.sin(t * 3.8));
    guideRing.visible = !storyFocus && !cameraFocus && markerMode !== 'end';
    const light = citizens.getObjectByName('badge-light');
    if (light) light.position.set(hero.x + 0.54, 1.33 + bob, hero.z);
    if (crossingStart >= 0) {
      const step = Math.min(1, (t - crossingStart) / 4.2);
      crossing.visible = !storyFocus && paintIndex <= 0;
      crossing.position.set(-2.25 + step * 10.3, 0.78 + (step < 1 && !reducedMotion ? Math.abs(Math.sin(t * 13)) * 0.1 : 0), 0.14);
    }
    for (const g of decorations) g.visible = Math.abs(g.position.x - look.x) < 25;
    waveMeshes.position.x = reducedMotion ? 0 : Math.sin(t * 0.77) * 0.18;
    ripples.visible = !reducedMotion && (completed === 0 || Boolean(storyFocus));
    if (ripples.visible) {
      for (let i = 0; i < ripples.count; i += 1) {
        const drop = (t * 4 + i * 0.317) % 3.8;
        rainTransform.position.set(look.x - 7 + (i * 1.77) % 14 + drop * 0.28, 3.8 - drop, -5 + (i * 1.49) % 10);
        rainTransform.rotation.z = 0.27;
        rainTransform.scale.set(0.033, 0.18, 0.034);
        rainTransform.updateMatrix();
        ripples.setMatrixAt(i, rainTransform.matrix);
      }
      ripples.instanceMatrix.needsUpdate = true;
    }
    if (ended) {
      const seconds = Math.max(0, t - festivalAt);
      const landed = reducedMotion ? 1 : Math.min(1, seconds / 7);
      boat.position.set(5.3 - landed * 2.65, 0, 10.9 - landed * 4.63);
      for (let i = 0; i < embers.length; i += 1) {
        const age = (seconds * 0.8 + i * 0.247) % 1;
        const spread = (i % 9) * 0.51;
        embers[i].visible = !storyFocus && !reducedMotion && age > 0.09 && age < 0.84;
        embers[i].position.set(1.45 + Math.sin(i * 1.33) * age * spread, 3.0 + age * (1.5 + i % 4), -3.25 + Math.cos(i) * spread * age);
      }
    } else {
      embers.forEach(spark => { spark.visible = false; });
    }
  }

  function frame() {
    animation = document.hidden ? 0 : requestAnimationFrame(frame);
    const dt = Math.min(0.06, clock.getDelta());
    elapsed += dt;
    actors(elapsed, dt);
    const boardReady = frameCamera(dt);
    renderer.render(scene, camera);
    const unit = width / (camera.right - camera.left);
    onFrame({
      unit, hero: [hero.x, hero.z], guide: project(guide.position.x, guide.position.y, guide.position.z),
      props: propAnchors, point: (x, y, z) => project(x + active.position.x, y, z),
      motion: path.length > 0, boardReady,
    });
  }

  function visibility() {
    if (document.hidden) {
      cancelAnimationFrame(animation);
      animation = 0;
    } else if (!animation) {
      clock.getDelta();
      frame();
    }
  }

  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    cancelAnimationFrame(animation);
    animation = 0;
    onContext(false);
  });
  canvas.addEventListener('webglcontextrestored', () => {
    onContext(true);
    visibility();
  });
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', visibility);
  buildEnvironment();
  resetHero(hero.x);
  resize();
  frame();

  return {
    paint, travel, approachBoard, resetHero, focusMarker, updateProgress, worldPoint, showStory,
    showBridge() { bridge.visible = true; },
  };
}
