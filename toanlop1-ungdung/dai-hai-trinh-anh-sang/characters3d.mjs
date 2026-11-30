const T = globalThis.THREE;

const matCache = new Map();
export function stdMat(hex, opts = {}) {
  const key = `${hex}:${opts.roughness ?? 0.38}:${opts.metalness ?? 0.1}:${opts.emissive ?? 0}:${opts.emissiveIntensity ?? 0}:${opts.opacity ?? 1}`;
  if (!matCache.has(key)) {
    matCache.set(key, new T.MeshStandardMaterial({
      color: hex,
      roughness: opts.roughness ?? 0.38,
      metalness: opts.metalness ?? 0.1,
      emissive: opts.emissive ?? 0x000000,
      emissiveIntensity: opts.emissiveIntensity ?? 0,
      transparent: opts.opacity !== undefined && opts.opacity < 1,
      opacity: opts.opacity ?? 1,
    }));
  }
  return matCache.get(key);
}

export function enableShadows(obj) {
  obj.traverse(c => {
    if (c.isMesh) {
      c.castShadow = true;
      c.receiveShadow = true;
    }
  });
  return obj;
}

const geo = {
  leg: new T.CylinderGeometry(0.16, 0.14, 0.62, 10),
  arm: new T.CylinderGeometry(0.12, 0.11, 0.66, 10),
  torso: new T.CylinderGeometry(0.38, 0.34, 0.86, 14),
  head: new T.SphereGeometry(0.4, 16, 14),
  eye: new T.SphereGeometry(0.06, 8, 8),
  fist: new T.SphereGeometry(0.15, 10, 10),
  shoe: new T.BoxGeometry(0.22, 0.14, 0.32),
};

function makeKatana(hiltHex, glowHex) {
  const sw = new T.Group();
  const blade = new T.Mesh(
    new T.BoxGeometry(0.06, 0.08, 1.5),
    stdMat(0xf1f5f9, { metalness: 0.85, roughness: 0.18, emissive: glowHex, emissiveIntensity: 0.45 }),
  );
  blade.position.z = 0.82;
  const guard = new T.Mesh(
    new T.CylinderGeometry(0.13, 0.13, 0.05, 10),
    stdMat(0xffd166, { metalness: 0.65, roughness: 0.25 }),
  );
  guard.rotation.x = Math.PI / 2;
  guard.position.z = 0.06;
  const hilt = new T.Mesh(new T.CylinderGeometry(0.06, 0.06, 0.36, 8), stdMat(hiltHex));
  hilt.rotation.x = Math.PI / 2;
  hilt.position.z = -0.14;
  sw.add(blade, guard, hilt);
  return sw;
}

export function createCharacter(type = 'luffy', scale = 0.72) {
  let root;
  if (type === 'robot') root = createRobot();
  else if (type === 'pikachu') root = createPikachu();
  else if (type === 'dino') root = createDino();
  else if (type === 'imu') root = createImu();
  else root = createHumanoid(type);

  root.scale.setScalar(scale);
  root.userData.heroType = type;
  root.userData.baseScale = scale;
  return enableShadows(root);
}

function createHumanoid(type) {
  const g = new T.Group();
  const skinMat = stdMat(0xffdbac, { roughness: 0.55 });
  const palettes = {
    luffy: { shirt: 0xe11d48, pants: 0x1d4ed8, shoe: 0x92400e },
    nika: { shirt: 0xfefce8, pants: 0xf8fafc, shoe: 0xfde68a },
    mario: { shirt: 0xdc2626, pants: 0x1d4ed8, shoe: 0x78350f },
    sanji: { shirt: 0x1e293b, pants: 0x0f172a, shoe: 0x111827 },
    zoro: { shirt: 0x166534, pants: 0x14532d, shoe: 0x1f2937 },
    franky: { shirt: 0xe11d48, pants: 0x0284c7, shoe: 0x334155 },
  };
  const pal = palettes[type] || palettes.luffy;

  const legL = new T.Mesh(geo.leg, stdMat(pal.pants));
  legL.position.set(-0.2, 0.36, 0);
  const legR = new T.Mesh(geo.leg, stdMat(pal.pants));
  legR.position.set(0.2, 0.36, 0);
  const shoeL = new T.Mesh(geo.shoe, stdMat(pal.shoe));
  shoeL.position.set(0, -0.32, 0.05);
  legL.add(shoeL);
  const shoeR = new T.Mesh(geo.shoe, stdMat(pal.shoe));
  shoeR.position.set(0, -0.32, 0.05);
  legR.add(shoeR);

  const torso = new T.Mesh(
    geo.torso,
    stdMat(pal.shirt, type === 'nika' ? { emissive: 0xffffff, emissiveIntensity: 0.22 } : {}),
  );
  torso.position.y = 1.06;

  const armMat = type === 'mario' || type === 'sanji' ? stdMat(pal.shirt) : skinMat;
  const armL = new T.Mesh(geo.arm, armMat);
  armL.position.set(-0.5, 1.1, 0);
  armL.rotation.z = 0.26;
  const armR = new T.Mesh(geo.arm, armMat);
  armR.position.set(0.5, 1.1, 0);
  armR.rotation.z = -0.26;

  const fistMat = type === 'mario' ? stdMat(0xffffff) : skinMat;
  const fistL = new T.Mesh(geo.fist, fistMat);
  fistL.position.set(0, -0.35, 0);
  armL.add(fistL);
  const fistR = new T.Mesh(geo.fist, fistMat);
  fistR.position.set(0, -0.35, 0);
  armR.add(fistR);

  const head = new T.Mesh(geo.head, skinMat);
  head.position.y = 1.84;

  const eyeMat = type === 'nika'
    ? stdMat(0xff1e42, { emissive: 0xff1e42, emissiveIntensity: 0.85 })
    : stdMat(0x111827);
  const eyeL = new T.Mesh(geo.eye, eyeMat);
  eyeL.position.set(-0.14, 1.88, 0.35);
  const eyeR = new T.Mesh(geo.eye, eyeMat);
  eyeR.position.set(0.14, 1.88, 0.35);

  g.add(legL, legR, torso, armL, armR, head, eyeL, eyeR);
  const parts = { legL, legR, torso, armL, armR, head, fistL, fistR };

  if (type === 'luffy') {
    const hair = new T.Mesh(new T.SphereGeometry(0.42, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56), stdMat(0x111827));
    hair.position.y = 1.86;
    const brim = new T.Mesh(new T.CylinderGeometry(0.76, 0.76, 0.07, 22), stdMat(0xf4c430));
    brim.position.y = 2.13;
    const dome = new T.Mesh(new T.SphereGeometry(0.45, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), stdMat(0xf4c430));
    dome.position.y = 2.13;
    const ribbon = new T.Mesh(new T.CylinderGeometry(0.46, 0.46, 0.11, 20), stdMat(0xdc2626));
    ribbon.position.y = 2.2;
    const sash = new T.Mesh(new T.CylinderGeometry(0.39, 0.37, 0.15, 14), stdMat(0xfacc15));
    sash.position.y = 0.72;
    g.add(hair, brim, dome, ribbon, sash);
  } else if (type === 'nika') {
    const cloudMat = stdMat(0xffffff, { emissive: 0xe0f2fe, emissiveIntensity: 0.45, roughness: 0.2 });
    const sash = new T.Mesh(new T.CylinderGeometry(0.39, 0.37, 0.18, 14), stdMat(0x7c3aed));
    sash.position.y = 0.74;
    g.add(sash);
    const puffs = [
      [0, 2.26, 0, 0.34], [-0.28, 2.15, 0.08, 0.25], [0.28, 2.15, 0.08, 0.25],
      [0, 2.43, -0.06, 0.26], [-0.18, 2.34, 0.17, 0.22], [0.18, 2.34, 0.17, 0.22],
    ];
    puffs.forEach(([x, y, z, r]) => {
      const p = new T.Mesh(new T.SphereGeometry(r, 12, 10), cloudMat);
      p.position.set(x, y, z);
      g.add(p);
    });
    const scarf = new T.Mesh(new T.TorusGeometry(0.68, 0.12, 10, 24), cloudMat);
    scarf.position.set(0, 1.5, -0.08);
    scarf.rotation.x = 0.28;
    g.add(scarf);
    parts.scarf = scarf;
  } else if (type === 'mario') {
    const capMat = stdMat(0xdc2626);
    const capDome = new T.Mesh(new T.SphereGeometry(0.44, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.56), capMat);
    capDome.position.y = 1.98;
    const visor = new T.Mesh(new T.BoxGeometry(0.62, 0.08, 0.42), capMat);
    visor.position.set(0, 2.02, 0.34);
    const badge = new T.Mesh(new T.CylinderGeometry(0.13, 0.13, 0.04, 12), stdMat(0xffffff));
    badge.rotation.x = Math.PI / 2;
    badge.position.set(0, 2.18, 0.39);
    const nose = new T.Mesh(new T.SphereGeometry(0.11, 10, 10), skinMat);
    nose.position.set(0, 1.82, 0.42);
    const stache = new T.Mesh(new T.BoxGeometry(0.38, 0.09, 0.12), stdMat(0x451a03));
    stache.position.set(0, 1.74, 0.38);
    const overall = new T.Mesh(new T.CylinderGeometry(0.39, 0.37, 0.46, 14), stdMat(0x1d4ed8));
    overall.position.y = 0.85;
    [-0.14, 0.14].forEach(bx => {
      const btn = new T.Mesh(new T.SphereGeometry(0.06, 8, 8), stdMat(0xfacc15));
      btn.position.set(bx, 1.05, 0.36);
      g.add(btn);
    });
    g.add(capDome, visor, badge, nose, stache, overall);
  } else if (type === 'sanji') {
    const hair = new T.Mesh(new T.SphereGeometry(0.42, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56), stdMat(0xfacc15));
    hair.position.y = 1.88;
    const bang = new T.Mesh(new T.BoxGeometry(0.24, 0.24, 0.14), stdMat(0xfacc15));
    bang.position.set(-0.14, 1.88, 0.35);
    const hatBase = new T.Mesh(new T.CylinderGeometry(0.33, 0.3, 0.52, 14), stdMat(0xffffff));
    hatBase.position.y = 2.42;
    const hatTop = new T.Mesh(new T.SphereGeometry(0.36, 14, 10), stdMat(0xffffff));
    hatTop.position.y = 2.66;
    const tie = new T.Mesh(new T.BoxGeometry(0.1, 0.44, 0.06), stdMat(0x38bdf8));
    tie.position.set(0, 1.12, 0.37);
    const fireFoot = new T.Mesh(
      new T.TorusGeometry(0.24, 0.07, 8, 18),
      stdMat(0xff6b00, { emissive: 0xff4500, emissiveIntensity: 0.9 }),
    );
    fireFoot.rotation.x = Math.PI / 2;
    fireFoot.position.set(0, -0.22, 0);
    legR.add(fireFoot);
    g.add(hair, bang, hatBase, hatTop, tie);
    parts.fireFoot = fireFoot;
  } else if (type === 'zoro') {
    const hair = new T.Mesh(new T.SphereGeometry(0.43, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.58), stdMat(0x22c55e));
    hair.position.y = 1.88;
    const bellyBand = new T.Mesh(new T.CylinderGeometry(0.4, 0.38, 0.24, 14), stdMat(0x4ade80));
    bellyBand.position.y = 0.78;
    const swordMouth = makeKatana(0xffffff, 0x22c55e);
    swordMouth.position.set(-0.18, 1.72, 0.42);
    swordMouth.rotation.y = Math.PI / 2;
    const swordR = makeKatana(0x7c3aed, 0x22c55e);
    swordR.position.set(0, -0.34, 0.1);
    armR.add(swordR);
    const swordL = makeKatana(0xdc2626, 0x22c55e);
    swordL.position.set(0, -0.34, 0.1);
    armL.add(swordL);
    g.add(hair, bellyBand, swordMouth);
    parts.swordMouth = swordMouth;
    parts.swordR = swordR;
    parts.swordL = swordL;
  } else if (type === 'franky') {
    const hair = new T.Mesh(new T.BoxGeometry(0.52, 0.44, 0.62), stdMat(0x06b6d4));
    hair.position.set(0, 2.26, 0.08);
    const shades = new T.Mesh(new T.BoxGeometry(0.54, 0.15, 0.14), stdMat(0x0f172a));
    shades.position.set(0, 1.88, 0.37);
    const cybL = new T.Mesh(new T.BoxGeometry(0.42, 0.58, 0.42), stdMat(0x0284c7, { metalness: 0.45, roughness: 0.25 }));
    cybL.position.set(-0.12, -0.18, 0.1);
    armL.add(cybL);
    const cybR = new T.Mesh(new T.BoxGeometry(0.42, 0.58, 0.42), stdMat(0x0284c7, { metalness: 0.45, roughness: 0.25 }));
    cybR.position.set(0.12, -0.18, 0.1);
    armR.add(cybR);
    g.add(hair, shades);
    parts.cybL = cybL;
    parts.cybR = cybR;
  }

  g.userData.parts = parts;
  return g;
}

function createRobot() {
  const g = new T.Group();
  const whiteMat = stdMat(0xf8fafc, { roughness: 0.22, metalness: 0.16 });
  const navyMat = stdMat(0x334155, { roughness: 0.3, metalness: 0.3 });
  const orangeMat = stdMat(0xf97316, { roughness: 0.25 });
  const eyeMat = stdMat(0x7dd3fc, { emissive: 0x38bdf8, emissiveIntensity: 0.85 });

  const body = new T.Mesh(new T.SphereGeometry(0.42, 16, 14), navyMat);
  body.scale.set(0.9, 1.1, 0.85);
  body.position.y = 0.95;
  const belly = new T.Mesh(new T.SphereGeometry(0.28, 12, 12), whiteMat);
  belly.position.set(0, 0.95, 0.18);
  const head = new T.Mesh(new T.SphereGeometry(0.52, 18, 16), whiteMat);
  head.scale.set(1.12, 0.92, 0.92);
  head.position.y = 1.78;
  const visor = new T.Mesh(new T.SphereGeometry(0.45, 16, 14), stdMat(0x0f172a));
  visor.scale.set(1.08, 0.78, 0.62);
  visor.position.set(0, 1.78, 0.24);
  const eyeL = new T.Mesh(new T.SphereGeometry(0.13, 10, 10), eyeMat);
  eyeL.position.set(-0.18, 1.8, 0.47);
  const eyeR = new T.Mesh(new T.SphereGeometry(0.13, 10, 10), eyeMat);
  eyeR.position.set(0.18, 1.8, 0.47);
  const earGeo = new T.CylinderGeometry(0.18, 0.18, 0.14, 12);
  earGeo.rotateZ(Math.PI / 2);
  const earL = new T.Mesh(earGeo, orangeMat);
  earL.position.set(-0.62, 1.78, 0);
  const earR = new T.Mesh(earGeo, orangeMat);
  earR.position.set(0.62, 1.78, 0);
  const ring = new T.Mesh(
    new T.TorusGeometry(0.35, 0.05, 8, 20),
    stdMat(0xfacc15, { emissive: 0xfacc15, emissiveIntensity: 0.75 }),
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.35;
  const armL = new T.Mesh(new T.CylinderGeometry(0.09, 0.08, 0.52, 8), whiteMat);
  armL.position.set(-0.46, 0.98, 0);
  armL.rotation.z = 0.35;
  const armR = new T.Mesh(new T.CylinderGeometry(0.09, 0.08, 0.52, 8), whiteMat);
  armR.position.set(0.46, 0.98, 0);
  armR.rotation.z = -0.35;
  g.add(body, belly, head, visor, eyeL, eyeR, earL, earR, ring, armL, armR);
  g.userData.parts = { body, head, armL, armR, ring };
  return g;
}

function createPikachu() {
  const g = new T.Group();
  const yMat = stdMat(0xfacc15, { roughness: 0.3 });
  const bMat = stdMat(0x111827);
  const rMat = stdMat(0xff2a54, { emissive: 0xff2a54, emissiveIntensity: 0.6 });

  const body = new T.Mesh(new T.SphereGeometry(0.46, 16, 14), yMat);
  body.scale.set(0.95, 1.15, 0.9);
  body.position.y = 0.6;
  const head = new T.Mesh(new T.SphereGeometry(0.44, 16, 14), yMat);
  head.position.y = 1.34;
  g.add(body, head);
  [-1, 1].forEach(side => {
    const ear = new T.Group();
    const base = new T.Mesh(new T.CylinderGeometry(0.07, 0.11, 0.52, 10), yMat);
    base.position.y = 0.25;
    const tip = new T.Mesh(new T.ConeGeometry(0.07, 0.26, 10), bMat);
    tip.position.y = 0.64;
    ear.add(base, tip);
    ear.position.set(side * 0.26, 1.64, 0);
    ear.rotation.z = -side * 0.34;
    g.add(ear);
  });
  const eyeL = new T.Mesh(new T.SphereGeometry(0.065, 8, 8), bMat);
  eyeL.position.set(-0.16, 1.4, 0.38);
  const eyeR = new T.Mesh(new T.SphereGeometry(0.065, 8, 8), bMat);
  eyeR.position.set(0.16, 1.4, 0.38);
  const cheekL = new T.Mesh(new T.SphereGeometry(0.1, 10, 10), rMat);
  cheekL.position.set(-0.29, 1.25, 0.34);
  const cheekR = new T.Mesh(new T.SphereGeometry(0.1, 10, 10), rMat);
  cheekR.position.set(0.29, 1.25, 0.34);
  const tail = new T.Mesh(new T.BoxGeometry(0.12, 0.78, 0.32), yMat);
  tail.position.set(0, 0.85, -0.48);
  tail.rotation.x = -0.45;
  g.add(eyeL, eyeR, cheekL, cheekR, tail);
  g.userData.parts = { body, head, tail };
  return g;
}

function createDino() {
  const g = new T.Group();
  const dMat = stdMat(0x16a34a, { roughness: 0.4 });
  const spMat = stdMat(0xfacc15);
  const legL = new T.Mesh(new T.CylinderGeometry(0.2, 0.17, 0.72, 10), dMat);
  legL.position.set(-0.26, 0.36, 0);
  const legR = new T.Mesh(new T.CylinderGeometry(0.2, 0.17, 0.72, 10), dMat);
  legR.position.set(0.26, 0.36, 0);
  const body = new T.Mesh(new T.SphereGeometry(0.58, 16, 14), dMat);
  body.scale.set(0.95, 1.12, 1.2);
  body.position.set(0, 1.08, 0);
  const tail = new T.Mesh(new T.ConeGeometry(0.28, 1.1, 10), dMat);
  tail.rotation.x = -Math.PI / 2.3;
  tail.position.set(0, 0.92, -0.88);
  const head = new T.Mesh(new T.BoxGeometry(0.68, 0.46, 0.92), dMat);
  head.position.set(0, 1.95, 0.28);
  const jaw = new T.Mesh(new T.BoxGeometry(0.6, 0.19, 0.84), dMat);
  jaw.position.set(0, 1.66, 0.28);
  const eyeL = new T.Mesh(new T.SphereGeometry(0.08, 8, 8), stdMat(0x111827));
  eyeL.position.set(-0.35, 2.04, 0.28);
  const eyeR = new T.Mesh(new T.SphereGeometry(0.08, 8, 8), stdMat(0x111827));
  eyeR.position.set(0.35, 2.04, 0.28);
  for (let i = 0; i < 4; i += 1) {
    const sp = new T.Mesh(new T.ConeGeometry(0.12, 0.3, 6), spMat);
    sp.position.set(0, 1.68 - i * 0.25, -0.28 - i * 0.18);
    sp.rotation.x = -0.5;
    g.add(sp);
  }
  g.add(legL, legR, body, tail, head, jaw, eyeL, eyeR);
  g.userData.parts = { legL, legR, body, head, jaw, tail };
  return g;
}

function createImu() {
  const g = new T.Group();
  const darkMat = stdMat(0x11131f, { roughness: 0.4, metalness: 0.25 });
  const goldMat = stdMat(0xfacc15, { metalness: 0.65, roughness: 0.22, emissive: 0xb45309, emissiveIntensity: 0.25 });
  const redMat = stdMat(0xff1e42, { emissive: 0xff1e42, emissiveIntensity: 0.95 });
  const cloak = new T.Mesh(new T.ConeGeometry(0.82, 2.4, 18), darkMat);
  cloak.position.y = 1.2;
  const head = new T.Mesh(new T.SphereGeometry(0.42, 16, 14), darkMat);
  head.position.y = 2.38;
  const eyeL = new T.Mesh(new T.SphereGeometry(0.075, 8, 8), redMat);
  eyeL.position.set(-0.14, 2.4, 0.37);
  const eyeR = new T.Mesh(new T.SphereGeometry(0.075, 8, 8), redMat);
  eyeR.position.set(0.14, 2.4, 0.37);
  for (let i = -2; i <= 2; i += 1) {
    const spire = new T.Mesh(new T.ConeGeometry(0.075, 1.15, 7), goldMat);
    spire.position.set(i * 0.12, 3.12, 0);
    g.add(spire);
  }
  const aura = new T.Mesh(
    new T.TorusGeometry(0.95, 0.08, 8, 24),
    stdMat(0x7c3aed, { emissive: 0xff1e42, emissiveIntensity: 0.75, opacity: 0.85 }),
  );
  aura.rotation.x = Math.PI / 2;
  aura.position.y = 0.45;
  g.add(cloak, head, eyeL, eyeR, aura);
  g.userData.parts = { cloak, head, aura };
  return g;
}

export function createVillager(variant = 0, isViet = false, isGirl = false) {
  const g = new T.Group();
  const skins = [0xffdbac, 0xf1c27d, 0xffd1a9, 0xe0ac69, 0xffdbac, 0xd99b71];
  const shirts = [0x38bdf8, 0xf472b6, 0x34d399, 0xc084fc, 0x0284c7, 0xfb7185];
  const hairs = [0x1e293b, 0x581c87, 0x3b2f2f, 0x7c2d12, 0x1e293b, 0x4c1d95];
  const skinMat = stdMat(skins[variant % skins.length]);

  const legL = new T.Mesh(geo.leg, stdMat(0x334155));
  legL.position.set(-0.18, 0.32, 0);
  const legR = new T.Mesh(geo.leg, stdMat(0x334155));
  legR.position.set(0.18, 0.32, 0);
  const torso = new T.Mesh(
    isGirl ? new T.ConeGeometry(0.44, 0.92, 14) : geo.torso,
    stdMat(shirts[variant % shirts.length]),
  );
  torso.position.y = 1.02;
  const head = new T.Mesh(geo.head, skinMat);
  head.position.y = 1.78;
  const hair = new T.Mesh(
    new T.SphereGeometry(0.43, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56),
    stdMat(hairs[variant % hairs.length]),
  );
  hair.position.y = 1.82;
  const eyeL = new T.Mesh(geo.eye, stdMat(0x111827));
  eyeL.position.set(-0.13, 1.81, 0.35);
  const eyeR = new T.Mesh(geo.eye, stdMat(0x111827));
  eyeR.position.set(0.13, 1.81, 0.35);
  g.add(legL, legR, torso, head, hair, eyeL, eyeR);

  if (isGirl) {
    const bow = new T.Mesh(new T.BoxGeometry(0.36, 0.14, 0.14), stdMat(0xf472b6, { emissive: 0xec4899, emissiveIntensity: 0.25 }));
    bow.position.set(0, 2.24, 0.1);
    g.add(bow);
  } else {
    const cap = new T.Mesh(new T.CylinderGeometry(0.44, 0.44, 0.08, 14), stdMat(isViet ? 0xfacc15 : 0x38bdf8));
    cap.position.set(0, 2.08, 0.08);
    g.add(cap);
  }
  if (isViet) {
    const scarf = new T.Mesh(
      new T.TorusGeometry(0.36, 0.1, 8, 18),
      stdMat(0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.45 }),
    );
    scarf.rotation.x = Math.PI / 2;
    scarf.position.y = 1.44;
    const tail = new T.Mesh(new T.BoxGeometry(0.18, 0.42, 0.08), stdMat(0xfacc15));
    tail.position.set(0.24, 1.24, 0.3);
    g.add(scarf, tail);
  }
  g.scale.setScalar(0.62);
  return enableShadows(g);
}

export function createThousandSunny(scale = 0.44) {
  const ship = new T.Group();
  const hullGeo = new T.CylinderGeometry(4.1, 2.7, 3.0, 20);
  hullGeo.scale(1.7, 1, 0.9);
  const hull = new T.Mesh(hullGeo, stdMat(0x9a4d1c));
  hull.position.y = 1.5;
  const deckGeo = new T.CylinderGeometry(4.2, 4.1, 0.55, 20);
  deckGeo.scale(1.72, 1, 0.92);
  const deck = new T.Mesh(deckGeo, stdMat(0xfef3c7));
  deck.position.y = 3.15;
  const lawnGeo = new T.CylinderGeometry(3.9, 3.9, 0.15, 20);
  lawnGeo.scale(1.65, 1, 0.88);
  const lawn = new T.Mesh(lawnGeo, stdMat(0x22c55e));
  lawn.position.y = 3.45;

  const lion = new T.Group();
  lion.position.set(7.2, 3.3, 0);
  const maneMat = stdMat(0xf59e0b);
  for (let i = 0; i < 10; i += 1) {
    const a = (i / 10) * Math.PI * 2;
    const p = new T.Mesh(new T.ConeGeometry(0.4, 0.95, 6), maneMat);
    p.position.set(0, Math.sin(a) * 1.2, Math.cos(a) * 1.2);
    p.rotation.x = a + Math.PI / 2;
    lion.add(p);
  }
  lion.add(new T.Mesh(new T.SphereGeometry(1.05, 16, 14), stdMat(0xfde047)));

  const mast = new T.Mesh(new T.CylinderGeometry(0.22, 0.28, 9.2, 12), stdMat(0x78350f));
  mast.position.set(0, 7.6, 0);
  const sail = new T.Mesh(new T.BoxGeometry(0.18, 4.4, 5.8), stdMat(0xfffbeb));
  sail.position.set(0.3, 8.2, 0);
  const flag = new T.Mesh(new T.BoxGeometry(0.12, 1.0, 1.8), stdMat(0x0f172a));
  flag.position.set(0.2, 11.7, 0.8);

  ship.add(hull, deck, lawn, lion, mast, sail, flag);
  ship.scale.setScalar(scale);
  return enableShadows(ship);
}

export function createMeatBone(scale = 0.52) {
  const g = new T.Group();
  const boneMat = stdMat(0xfaf7f0);
  const meatMat = stdMat(0xc84b24);
  const shaft = new T.Mesh(new T.CylinderGeometry(0.1, 0.1, 1.35, 8), boneMat);
  shaft.rotation.z = Math.PI / 2;
  const meat = new T.Mesh(new T.SphereGeometry(0.42, 12, 10), meatMat);
  meat.scale.set(1.25, 0.86, 0.86);
  const k1 = new T.Mesh(new T.SphereGeometry(0.17, 8, 8), boneMat);
  k1.position.set(-0.66, 0.08, 0);
  const k2 = new T.Mesh(new T.SphereGeometry(0.17, 8, 8), boneMat);
  k2.position.set(0.66, 0.08, 0);
  g.add(shaft, meat, k1, k2);
  g.scale.setScalar(scale);
  return enableShadows(g);
}

export function createPokeball(scale = 0.55) {
  const g = new T.Group();
  const top = new T.Mesh(new T.SphereGeometry(0.42, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), stdMat(0xdc2626, { roughness: 0.2 }));
  const bot = new T.Mesh(new T.SphereGeometry(0.42, 14, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), stdMat(0xf8fafc, { roughness: 0.25 }));
  const band = new T.Mesh(new T.CylinderGeometry(0.43, 0.43, 0.08, 16), stdMat(0x111827));
  const btn = new T.Mesh(new T.CylinderGeometry(0.12, 0.12, 0.1, 12), stdMat(0xffffff, { emissive: 0xffffff, emissiveIntensity: 0.5 }));
  btn.rotation.x = Math.PI / 2;
  btn.position.z = 0.39;
  g.add(top, bot, band, btn);
  g.scale.setScalar(scale);
  return enableShadows(g);
}

export function createWarpPipe(height = 1.6, color = 0x16a34a) {
  const g = new T.Group();
  const pMat = stdMat(color, { roughness: 0.25, metalness: 0.2 });
  const body = new T.Mesh(new T.CylinderGeometry(0.62, 0.62, height, 18), pMat);
  body.position.y = height / 2;
  const rim = new T.Mesh(new T.CylinderGeometry(0.74, 0.74, 0.32, 18), pMat);
  rim.position.y = height - 0.12;
  const hole = new T.Mesh(new T.CylinderGeometry(0.52, 0.52, 0.34, 16), stdMat(0x0b1320));
  hole.position.y = height - 0.1;
  g.add(body, rim, hole);
  return enableShadows(g);
}

export function createSkillVfx(heroId) {
  const g = new T.Group();
  g.userData.heroId = heroId;
  g.userData.age = 0;
  g.userData.duration = 2.0;

  if (heroId === 'mario') {
    const coinMat = stdMat(0xfacc15, { metalness: 0.75, roughness: 0.18, emissive: 0xf59e0b, emissiveIntensity: 0.65 });
    for (let i = 0; i < 6; i += 1) {
      const coin = new T.Mesh(new T.CylinderGeometry(0.24, 0.24, 0.08, 14), coinMat);
      coin.rotation.x = Math.PI / 2;
      coin.userData.idx = i;
      g.add(coin);
    }
  } else if (heroId === 'sanji') {
    const fireMat = stdMat(0xff6b00, { emissive: 0xff2a00, emissiveIntensity: 0.95 });
    for (let i = 0; i < 8; i += 1) {
      const orb = new T.Mesh(new T.SphereGeometry(0.2, 10, 10), fireMat);
      orb.userData.idx = i;
      g.add(orb);
    }
  } else if (heroId === 'zoro') {
    const slashMat = stdMat(0x22c55e, { emissive: 0x4ade80, emissiveIntensity: 0.95 });
    for (let i = 0; i < 3; i += 1) {
      const arc = new T.Mesh(new T.TorusGeometry(0.95 + i * 0.28, 0.08, 8, 22, Math.PI * 1.15), slashMat);
      arc.rotation.z = (i - 1) * 0.5;
      arc.position.y = 1.1;
      arc.userData.idx = i;
      g.add(arc);
    }
  } else if (heroId === 'pikachu') {
    const boltMat = stdMat(0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.98 });
    for (let i = 0; i < 6; i += 1) {
      const b = new T.Mesh(new T.BoxGeometry(0.14, 1.5, 0.14), boltMat);
      b.userData.idx = i;
      g.add(b);
    }
  } else if (heroId === 'franky') {
    const beam = new T.Mesh(
      new T.CylinderGeometry(0.25, 0.42, 4.4, 14),
      stdMat(0x38bdf8, { emissive: 0x2dd4bf, emissiveIntensity: 0.95, opacity: 0.88 }),
    );
    beam.rotation.z = Math.PI / 2;
    beam.position.set(2.1, 1.15, 0);
    beam.userData.idx = 0;
    g.add(beam);
  } else {
    // Luffy Gear 5 Nika solar ring + Haki bolts
    const sunRing = new T.Mesh(
      new T.TorusGeometry(1.35, 0.12, 10, 28),
      stdMat(0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.95 }),
    );
    sunRing.position.y = 1.4;
    sunRing.userData.role = 'ring';
    g.add(sunRing);
    const hakiMat = stdMat(0xff1e42, { emissive: 0xff1e42, emissiveIntensity: 0.95 });
    for (let i = 0; i < 6; i += 1) {
      const bolt = new T.Mesh(new T.ConeGeometry(0.11, 1.35, 6), hakiMat);
      bolt.userData.idx = i;
      bolt.userData.role = 'bolt';
      g.add(bolt);
    }
  }
  return g;
}

export function updateSkillVfx(vfx, dt) {
  vfx.userData.age += dt;
  const p = Math.min(1, vfx.userData.age / vfx.userData.duration);
  const t = vfx.userData.age;
  const hero = vfx.userData.heroId;
  for (const child of vfx.children) {
    const i = child.userData.idx || 0;
    if (hero === 'mario') {
      const a = i * (Math.PI / 3) + t * 4;
      child.position.set(Math.cos(a) * (0.6 + p * 1.4), 1.4 + Math.sin(p * Math.PI) * 1.8, Math.sin(a) * (0.6 + p * 1.4));
      child.rotation.z = t * 12;
    } else if (hero === 'sanji') {
      const a = t * 9 + i * 0.8;
      child.position.set(Math.cos(a) * (0.7 + p * 0.8), 0.5 + i * 0.25 + p * 0.5, Math.sin(a) * (0.7 + p * 0.8));
    } else if (hero === 'zoro') {
      child.position.x = p * 3.8;
      child.rotation.y = t * 10 + i;
      child.scale.setScalar(1 + p * 0.7);
    } else if (hero === 'pikachu') {
      const a = i * 1.04 + t * 5;
      child.position.set(Math.cos(a) * 1.15, 1.1, Math.sin(a) * 1.15);
      child.rotation.z = (i % 2 ? 0.35 : -0.35);
      child.scale.y = 0.7 + Math.abs(Math.sin(t * 24 + i)) * 0.8;
    } else if (hero === 'franky') {
      child.scale.x = 0.7 + Math.sin(t * 28) * 0.3;
      child.scale.z = 0.7 + Math.cos(t * 28) * 0.3;
    } else if (child.userData.role === 'ring') {
      child.rotation.z = t * 4;
      child.scale.setScalar(1 + Math.sin(p * Math.PI) * 0.55);
    } else {
      const a = i * 1.05 + t * 6;
      child.position.set(Math.cos(a) * 1.25, 1.35 + (i % 2) * 0.45, Math.sin(a) * 1.25);
      child.rotation.z = a;
    }
  }
  return vfx.userData.age < vfx.userData.duration;
}

export function animateCharacter(char, t, moving = false, celebrating = false) {
  const p = char.userData.parts || {};
  const type = char.userData.heroType;
  if (type === 'robot') {
    char.position.y = 0.48 + Math.sin(t * 3.8) * 0.14;
    if (p.ring) p.ring.rotation.z = t * 3;
    return;
  }
  if (type === 'imu') {
    char.position.y = 0.35 + Math.sin(t * 2.4) * 0.16;
    if (p.aura) p.aura.rotation.z = t * 2.6;
    return;
  }
  if (celebrating) {
    char.position.y = Math.abs(Math.sin(t * 9)) * 0.48;
    if (p.armL) p.armL.rotation.z = 2.2 + Math.sin(t * 14) * 0.35;
    if (p.armR) p.armR.rotation.z = -2.2 - Math.sin(t * 14) * 0.35;
    if (type === 'nika' && p.fistR) p.fistR.scale.setScalar(1.9);
    return;
  }
  if (moving) {
    const stride = Math.sin(t * 14);
    char.position.y = Math.abs(stride) * 0.12;
    if (p.legL) p.legL.rotation.x = stride * 0.65;
    if (p.legR) p.legR.rotation.x = -stride * 0.65;
    if (p.armL) { p.armL.rotation.x = -stride * 0.55; p.armL.rotation.z = 0.26; }
    if (p.armR) { p.armR.rotation.x = stride * 0.55; p.armR.rotation.z = -0.26; }
  } else {
    char.position.y = Math.abs(Math.sin(t * 2.6)) * 0.05;
    if (p.legL) p.legL.rotation.x = 0;
    if (p.legR) p.legR.rotation.x = 0;
    if (p.armL) { p.armL.rotation.x = 0; p.armL.rotation.z = 0.26; }
    if (p.armR) { p.armR.rotation.x = 0; p.armR.rotation.z = -0.26; }
    if (p.fistR) p.fistR.scale.setScalar(1);
    if (p.jaw) p.jaw.rotation.x = Math.max(0, Math.sin(t * 2.2)) * 0.22;
  }
}
