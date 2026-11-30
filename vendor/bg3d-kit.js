/* ============================================================================
   BG3D-KIT.JS — Bộ máy mô phỏng 3D tương tác Toán Lớp 4 (Học từ nclamvn/bai-giang)
   ============================================================================ */
(function (global) {
  'use strict';

  const THREE = global.THREE;

  // --------------------------------------------------------------------------
  // 1. PROCEDURAL 3D MODELS LIBRARY (One Piece, Lego, Rocket, Soccer, Trucks)
  // --------------------------------------------------------------------------
  const Models = {
    mat(color, opts = {}) {
      return new THREE.MeshStandardMaterial({
        color,
        roughness: opts.roughness !== undefined ? opts.roughness : 0.38,
        metalness: opts.metalness !== undefined ? opts.metalness : 0.12,
        transparent: !!opts.transparent,
        opacity: opts.opacity !== undefined ? opts.opacity : 1,
        emissive: opts.emissive !== undefined ? opts.emissive : 0x000000,
        emissiveIntensity: opts.emissiveIntensity || 0
      });
    },

    enableShadows(root) {
      root.traverse((c) => {
        if (c.isMesh) {
          c.castShadow = true;
          c.receiveShadow = true;
        }
      });
      return root;
    },

    // Animated 3D Ocean
    createOcean(size = 180, segments = 48) {
      const geo = new THREE.PlaneGeometry(size, size, segments, segments);
      geo.rotateX(-Math.PI / 2);
      const pos = geo.attributes.position;
      const baseY = new Float32Array(pos.count);
      for (let i = 0; i < pos.count; i++) {
        baseY[i] = pos.getY(i);
      }
      geo.userData.baseY = baseY;
      const mat = new THREE.MeshStandardMaterial({
        color: 0x0E4D7B,
        roughness: 0.22,
        metalness: 0.15,
        flatShading: true
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.receiveShadow = true;
      return mesh;
    },

    updateOcean(mesh, time) {
      if (!mesh || !mesh.geometry) return;
      const pos = mesh.geometry.attributes.position;
      const baseY = mesh.geometry.userData.baseY;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const z = pos.getZ(i);
        const wave =
          Math.sin(x * 0.18 + time * 1.8) * 0.22 +
          Math.cos(z * 0.22 + time * 1.4) * 0.18;
        pos.setY(i, baseY[i] + wave);
      }
      pos.needsUpdate = true;
    },

    // 3D Lego Brick with real cylindrical studs on top
    createLegoBrick(studsX = 4, studsZ = 2, height = 1.2, color = 0xD9531E) {
      const group = new THREE.Group();
      const unit = 1.0;
      const w = studsX * unit;
      const d = studsZ * unit;
      const mat = this.mat(color, { roughness: 0.25, metalness: 0.08 });

      const body = new THREE.Mesh(new THREE.BoxGeometry(w - 0.06, height, d - 0.06), mat);
      body.position.y = height / 2;
      group.add(body);

      const studGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.22, 16);
      const startX = -w / 2 + unit / 2;
      const startZ = -d / 2 + unit / 2;
      for (let ix = 0; ix < studsX; ix++) {
        for (let iz = 0; iz < studsZ; iz++) {
          const stud = new THREE.Mesh(studGeo, mat);
          stud.position.set(startX + ix * unit, height + 0.11, startZ + iz * unit);
          group.add(stud);
        }
      }
      return this.enableShadows(group);
    },

    // 3D Chibi Character (Luffy, Zoro, Sanji, Nami, Usopp, Franky, Soccer Player)
    createCharacter(type = 'luffy', jerseyNum = '') {
      const g = new THREE.Group();
      const skinMat = this.mat(0xFFDBAC, { roughness: 0.55 });

      // Legs
      const legGeo = new THREE.CylinderGeometry(0.22, 0.2, 0.9, 12);
      const pantColor =
        type === 'luffy' ? 0x1D5B9B :
        type === 'zoro' ? 0x1B3B2B :
        type === 'sanji' ? 0x1A1A1E :
        type === 'nami' ? 0x2B72B8 :
        type === 'franky' ? 0x1D5B9B :
        type === 'soccer-blue' ? 0x1D5B9B : 0xD9531E;
      const legMat = this.mat(pantColor);
      const legL = new THREE.Mesh(legGeo, legMat);
      legL.position.set(-0.28, 0.45, 0);
      const legR = new THREE.Mesh(legGeo, legMat);
      legR.position.set(0.28, 0.45, 0);
      g.add(legL, legR);

      // Torso
      const shirtColor =
        type === 'luffy' ? 0xD92B2B :
        type === 'zoro' ? 0x2D7A4C :
        type === 'sanji' ? 0x22252A :
        type === 'nami' ? 0x2A9D8F :
        type === 'usopp' ? 0x8D6E4C :
        type === 'franky' ? 0xE63946 :
        type === 'soccer-blue' ? 0x1D5B9B : 0xE63946;
      const torso = new THREE.Mesh(
        new THREE.CylinderGeometry(0.52, 0.46, 1.25, 16),
        this.mat(shirtColor)
      );
      torso.position.y = 1.45;
      g.add(torso);

      // Arms
      const armGeo = new THREE.CylinderGeometry(0.18, 0.16, 0.95, 12);
      const armL = new THREE.Mesh(armGeo, skinMat);
      armL.position.set(-0.68, 1.5, 0);
      armL.rotation.z = 0.25;
      const armR = new THREE.Mesh(armGeo, skinMat);
      armR.position.set(0.68, 1.5, 0);
      armR.rotation.z = -0.25;
      g.add(armL, armR);

      // Head
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.55, 20, 20), skinMat);
      head.position.y = 2.55;
      g.add(head);

      // Eyes
      const eyeMat = this.mat(0x111111);
      const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), eyeMat);
      eyeL.position.set(-0.18, 2.6, 0.48);
      const eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), eyeMat);
      eyeR.position.set(0.18, 2.6, 0.48);
      g.add(eyeL, eyeR);

      // Character specific accessories
      if (type === 'luffy') {
        // Straw Hat
        const brim = new THREE.Mesh(
          new THREE.CylinderGeometry(0.95, 0.95, 0.08, 24),
          this.mat(0xF4C430)
        );
        brim.position.y = 2.95;
        const dome = new THREE.Mesh(
          new THREE.SphereGeometry(0.58, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2),
          this.mat(0xF4C430)
        );
        dome.position.y = 2.95;
        const ribbon = new THREE.Mesh(
          new THREE.CylinderGeometry(0.59, 0.59, 0.14, 24),
          this.mat(0xD92B2B)
        );
        ribbon.position.y = 3.04;
        g.add(brim, dome, ribbon);
      } else if (type === 'zoro') {
        // Green spiky hair + 3 katanas
        const hair = new THREE.Mesh(
          new THREE.SphereGeometry(0.58, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
          this.mat(0x38B000)
        );
        hair.position.y = 2.58;
        g.add(hair);
        // 3 Katanas at waist/hands
        for (let i = 0; i < 3; i++) {
          const sword = new THREE.Group();
          const blade = new THREE.Mesh(
            new THREE.BoxGeometry(0.06, 0.08, 1.9),
            this.mat(0xE2E8F0, { metalness: 0.8, roughness: 0.15 })
          );
          blade.position.z = 0.95;
          const hilt = new THREE.Mesh(
            new THREE.CylinderGeometry(0.07, 0.07, 0.45, 8),
            this.mat(i === 0 ? 0xFFFFFF : i === 1 ? 0x7209B7 : 0xD92B2B)
          );
          hilt.rotation.x = Math.PI / 2;
          sword.add(blade, hilt);
          sword.position.set(0.55, 1.15 + i * 0.14, 0.1);
          sword.rotation.y = 0.25;
          g.add(sword);
        }
      } else if (type === 'sanji') {
        // Blonde hair + tall white chef hat
        const hair = new THREE.Mesh(
          new THREE.SphereGeometry(0.57, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
          this.mat(0xFFD166)
        );
        hair.position.y = 2.58;
        const chefHat = new THREE.Mesh(
          new THREE.CylinderGeometry(0.45, 0.4, 0.75, 16),
          this.mat(0xFFFFFF)
        );
        chefHat.position.y = 3.35;
        g.add(hair, chefHat);
      } else if (type === 'nami') {
        const hair = new THREE.Mesh(
          new THREE.SphereGeometry(0.58, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
          this.mat(0xFF7A00)
        );
        hair.position.y = 2.58;
        // Clima-Tact blue staff
        const staff = new THREE.Mesh(
          new THREE.CylinderGeometry(0.06, 0.06, 2.4, 12),
          this.mat(0x0096C7)
        );
        staff.position.set(0.85, 1.4, 0.2);
        g.add(hair, staff);
      } else if (type === 'franky') {
        // Blue pompadour hair + giant boxy cyborg arms
        const hair = new THREE.Mesh(
          new THREE.BoxGeometry(0.7, 0.55, 0.85),
          this.mat(0x00B4D8)
        );
        hair.position.set(0, 3.1, 0.1);
        const cyborgL = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.75, 0.55), this.mat(0x0077B6));
        cyborgL.position.set(-0.9, 1.35, 0.2);
        const cyborgR = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.75, 0.55), this.mat(0x0077B6));
        cyborgR.position.set(0.9, 1.35, 0.2);
        g.add(hair, cyborgL, cyborgR);
      }

      return this.enableShadows(g);
    },

    // 3D Meat on the Bone (Đùi thịt hải tặc của Luffy & Sanji)
    createMeatBone(scale = 1) {
      const g = new THREE.Group();
      const boneMat = this.mat(0xFAF7F0, { roughness: 0.4 });
      const meatMat = this.mat(0xB84A27, { roughness: 0.45 });
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 1.5, 10), boneMat);
      shaft.rotation.z = Math.PI / 2;
      const meat = new THREE.Mesh(new THREE.SphereGeometry(0.45, 16, 12), meatMat);
      meat.scale.set(1.25, 0.85, 0.85);
      const knob1 = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), boneMat);
      knob1.position.set(-0.75, 0.1, 0);
      const knob2 = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), boneMat);
      knob2.position.set(0.75, 0.1, 0);
      g.add(shaft, meat, knob1, knob2);
      g.scale.setScalar(scale);
      return this.enableShadows(g);
    },

    // 3D Thousand Sunny Ship
    createThousandSunny() {
      const ship = new THREE.Group();

      // Main hull
      const hullGeo = new THREE.CylinderGeometry(4.2, 2.8, 3.2, 24);
      hullGeo.scale(1.8, 1, 0.95);
      const hull = new THREE.Mesh(hullGeo, this.mat(0x8B4513));
      hull.position.y = 1.6;
      ship.add(hull);

      // White & Red Stripe Deck Railing
      const deckGeo = new THREE.CylinderGeometry(4.35, 4.2, 0.65, 24);
      deckGeo.scale(1.82, 1, 0.96);
      const deck = new THREE.Mesh(deckGeo, this.mat(0xFAF0E6));
      deck.position.y = 3.35;
      ship.add(deck);

      // Green Grass Lawn Deck on top
      const lawnGeo = new THREE.CylinderGeometry(4.1, 4.1, 0.15, 24);
      lawnGeo.scale(1.78, 1, 0.92);
      const lawn = new THREE.Mesh(lawnGeo, this.mat(0x2B9348));
      lawn.position.y = 3.65;
      ship.add(lawn);

      // Lion Figurehead at Bow (+X direction)
      const lion = new THREE.Group();
      lion.position.set(7.8, 3.6, 0);
      // Mane petals
      const maneMat = this.mat(0xFFB703);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const petal = new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.1, 8), maneMat);
        petal.position.set(0, Math.sin(a) * 1.35, Math.cos(a) * 1.35);
        petal.rotation.x = a + Math.PI / 2;
        lion.add(petal);
      }
      const face = new THREE.Mesh(new THREE.SphereGeometry(1.15, 20, 20), this.mat(0xFFD166));
      lion.add(face);
      // Gaon Cannon Mouth
      const mouth = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.32, 0.9, 16),
        this.mat(0x2B2D42, { metalness: 0.7 })
      );
      mouth.rotation.z = Math.PI / 2;
      mouth.position.set(0.95, -0.1, 0);
      lion.add(mouth);
      ship.add(lion);

      // Main Mast & Sail
      const mast = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.32, 11, 16),
        this.mat(0x6C462F)
      );
      mast.position.set(0, 9.0, 0);
      ship.add(mast);

      const sail = new THREE.Mesh(
        new THREE.BoxGeometry(0.2, 5.2, 6.8),
        this.mat(0xFAF7F0)
      );
      sail.position.set(0.3, 9.6, 0);
      ship.add(sail);

      // Crow's nest (Đài quan sát tập tạ của Zoro)
      const nest = new THREE.Mesh(
        new THREE.CylinderGeometry(0.95, 0.75, 1.1, 16),
        this.mat(0xD9531E)
      );
      nest.position.set(0, 14.6, 0);
      ship.add(nest);

      return this.enableShadows(ship);
    },

    // 3D Cargo Truck (Xe tải chở kiện hàng Lego)
    createTruck(cabColor = 0xD9531E) {
      const truck = new THREE.Group();
      // Chassis
      const chassis = new THREE.Mesh(
        new THREE.BoxGeometry(8.6, 0.5, 3.0),
        this.mat(0x2B2D42, { metalness: 0.5 })
      );
      chassis.position.y = 0.85;
      truck.add(chassis);

      // Cab (Đầu xe)
      const cab = new THREE.Mesh(
        new THREE.BoxGeometry(2.2, 2.2, 2.85),
        this.mat(cabColor, { roughness: 0.25 })
      );
      cab.position.set(3.1, 2.1, 0);
      truck.add(cab);

      // Windshield
      const glass = new THREE.Mesh(
        new THREE.BoxGeometry(0.15, 0.95, 2.4),
        this.mat(0x90E0EF, { roughness: 0.1, metalness: 0.8 })
      );
      glass.position.set(4.18, 2.45, 0);
      truck.add(glass);

      // Cargo Bed Sides
      const bedFloor = new THREE.Mesh(
        new THREE.BoxGeometry(6.0, 0.2, 2.9),
        this.mat(0x4A5568)
      );
      bedFloor.position.set(-1.2, 1.2, 0);
      truck.add(bedFloor);

      // 6 Wheels
      const wheelGeo = new THREE.CylinderGeometry(0.65, 0.65, 0.45, 18);
      wheelGeo.rotateX(Math.PI / 2);
      const wheelMat = this.mat(0x1A1A1D, { roughness: 0.7 });
      const wheelPositions = [
        [-3.2, 0.65, 1.45], [-3.2, 0.65, -1.45],
        [-0.6, 0.65, 1.45], [-0.6, 0.65, -1.45],
        [3.0, 0.65, 1.45],  [3.0, 0.65, -1.45]
      ];
      wheelPositions.forEach(([wx, wy, wz]) => {
        const w = new THREE.Mesh(wheelGeo, wheelMat);
        w.position.set(wx, wy, wz);
        truck.add(w);
      });

      return this.enableShadows(truck);
    }
  };

  // --------------------------------------------------------------------------
  // 2. CORE 3D APPLICATION ENGINE (Camera Fly-To, Raycaster, 3D Labels, Steps)
  // --------------------------------------------------------------------------
  function createApp(config) {
    const container = document.getElementById('bg3d-stage');
    const labelsLayer = document.getElementById('bg3d-labels');

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(config.skyColor || 0x132238);
    if (config.fog !== false) {
      scene.fog = new THREE.FogExp2(config.skyColor || 0x132238, config.fogDensity || 0.008);
    }

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      500
    );

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Studio & Sun Lighting
    const hemi = new THREE.HemisphereLight(0xFFFDF8, 0x283845, 0.75);
    hemi.position.set(0, 50, 0);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xFFF6E5, 1.15);
    sun.position.set(24, 38, 22);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 120;
    const d = 28;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    scene.add(sun);

    const rim = new THREE.DirectionalLight(0x7CC6FE, 0.4);
    rim.position.set(-20, 15, -18);
    scene.add(rim);

    // Smooth Orbit + Target Controller
    const camState = {
      theta: config.initialTheta !== undefined ? config.initialTheta : 0.55,
      phi: config.initialPhi !== undefined ? config.initialPhi : 1.08,
      radius: config.initialRadius !== undefined ? config.initialRadius : 26,
      target: new THREE.Vector3().copy(config.initialTarget || new THREE.Vector3(0, 2, 0)),
      goalTheta: config.initialTheta !== undefined ? config.initialTheta : 0.55,
      goalPhi: config.initialPhi !== undefined ? config.initialPhi : 1.08,
      goalRadius: config.initialRadius !== undefined ? config.initialRadius : 26,
      goalTarget: new THREE.Vector3().copy(config.initialTarget || new THREE.Vector3(0, 2, 0)),
      dragging: false,
      panning: false,
      lastX: 0,
      lastY: 0,
      downX: 0,
      downY: 0
    };

    function flyTo(opts = {}) {
      if (opts.theta !== undefined) camState.goalTheta = opts.theta;
      if (opts.phi !== undefined) camState.goalPhi = Math.max(0.2, Math.min(1.48, opts.phi));
      if (opts.radius !== undefined) camState.goalRadius = Math.max(6, Math.min(85, opts.radius));
      if (opts.target) camState.goalTarget.set(opts.target[0], opts.target[1], opts.target[2]);
    }

    function resetCamera() {
      flyTo({
        theta: config.initialTheta !== undefined ? config.initialTheta : 0.55,
        phi: config.initialPhi !== undefined ? config.initialPhi : 1.08,
        radius: config.initialRadius !== undefined ? config.initialRadius : 26,
        target: config.initialTarget
          ? [config.initialTarget.x, config.initialTarget.y, config.initialTarget.z]
          : [0, 2, 0]
      });
      closeInspect();
    }

    // Pointer Events for Orbit + Raycast Click
    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', (e) => {
      camState.dragging = true;
      camState.panning = e.button === 2 || e.shiftKey;
      camState.lastX = e.clientX;
      camState.lastY = e.clientY;
      camState.downX = e.clientX;
      camState.downY = e.clientY;
    });

    window.addEventListener('pointermove', (e) => {
      if (!camState.dragging) return;
      const dx = e.clientX - camState.lastX;
      const dy = e.clientY - camState.lastY;
      camState.lastX = e.clientX;
      camState.lastY = e.clientY;

      if (camState.panning) {
        const panSpeed = camState.radius * 0.0015;
        camState.goalTarget.x -= dx * panSpeed;
        camState.goalTarget.y += dy * panSpeed;
      } else {
        camState.goalTheta -= dx * 0.0065;
        camState.goalPhi = Math.max(0.22, Math.min(1.48, camState.goalPhi - dy * 0.0055));
      }
    });

    window.addEventListener('pointerup', (e) => {
      if (!camState.dragging) return;
      camState.dragging = false;
      const moved = Math.hypot(e.clientX - camState.downX, e.clientY - camState.downY);
      if (moved < 5) {
        handleSceneClick(e);
      }
    });

    dom.addEventListener('contextmenu', (e) => e.preventDefault());
    dom.addEventListener('wheel', (e) => {
      e.preventDefault();
      camState.goalRadius = Math.max(7, Math.min(85, camState.goalRadius + e.deltaY * 0.025));
    }, { passive: false });

    // Raycasting ("Soi chi tiết 3D")
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const pickables = [];
    let inspectedMeta = null;

    function tagPickable(object3D, meta) {
      object3D.userData.pickMeta = meta;
      pickables.push(object3D);
    }

    function clearPickables() {
      pickables.length = 0;
    }

    function openInspect(meta) {
      inspectedMeta = meta;
      const card = document.getElementById('bg3d-inspect-card');
      if (!card) return;
      document.getElementById('inspect-tag').textContent = meta.tag || 'SOI CHI TIẾT 3D';
      document.getElementById('inspect-name').textContent = meta.name || '';
      document.getElementById('inspect-body').innerHTML = meta.desc || '';
      const mathEl = document.getElementById('inspect-math');
      const mathTxt = typeof meta.getMath === 'function' ? meta.getMath() : (meta.math || '');
      mathEl.innerHTML = mathTxt;
      card.classList.add('visible');

      if (meta.focusTarget) {
        flyTo({
          target: meta.focusTarget,
          radius: meta.focusRadius || 16,
          theta: meta.focusTheta,
          phi: meta.focusPhi || 1.05
        });
      }
    }

    function closeInspect() {
      inspectedMeta = null;
      const card = document.getElementById('bg3d-inspect-card');
      if (card) card.classList.remove('visible');
    }

    function handleSceneClick(e) {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(pickables, true);
      if (hits.length > 0) {
        let cur = hits[0].object;
        while (cur && !cur.userData.pickMeta) {
          cur = cur.parent;
        }
        if (cur && cur.userData.pickMeta) {
          openInspect(cur.userData.pickMeta);
          return;
        }
      }
    }

    // 3D Projected Callout Labels
    const labels = [];
    function addLabel(opts) {
      const el = document.createElement('div');
      el.className = 'label-3d ' + (opts.styleClass || '');
      el.innerHTML = opts.html || '';
      if (opts.onClick) {
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          opts.onClick();
        });
      }
      labelsLayer.appendChild(el);
      const item = {
        el,
        getPos: opts.getPos,
        visible: true,
        setHtml(h) {
          if (el.innerHTML !== h) el.innerHTML = h;
        },
        setStyleClass(cls) {
          el.className = 'label-3d ' + cls;
        }
      };
      labels.push(item);
      return item;
    }

    function clearLabels() {
      labelsLayer.innerHTML = '';
      labels.length = 0;
    }

    const tmpProj = new THREE.Vector3();
    function updateLabels() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      labels.forEach((lb) => {
        if (!lb.visible) {
          lb.el.style.display = 'none';
          return;
        }
        const p = lb.getPos();
        if (!p) {
          lb.el.style.display = 'none';
          return;
        }
        tmpProj.set(p[0], p[1], p[2]);
        tmpProj.project(camera);
        if (tmpProj.z > 1) {
          lb.el.style.display = 'none';
          return;
        }
        const sx = (tmpProj.x * 0.5 + 0.5) * w;
        const sy = (-tmpProj.y * 0.5 + 0.5) * h;
        lb.el.style.display = 'block';
        lb.el.style.left = `${sx}px`;
        lb.el.style.top = `${sy}px`;
      });

      if (inspectedMeta && typeof inspectedMeta.getMath === 'function') {
        const mathEl = document.getElementById('inspect-math');
        if (mathEl) mathEl.innerHTML = inspectedMeta.getMath();
      }
    }

    // Speed control (`0×`, `0.5×`, `1×`, `2×`, `5×`)
    let speedMultiplier = 1.0;
    function setSpeed(mult) {
      speedMultiplier = mult;
      document.querySelectorAll('.speed-btn').forEach((b) => {
        b.classList.toggle('active', parseFloat(b.dataset.speed) === mult);
      });
    }

    // Guided Steps Controller
    const steps = config.steps || [];
    let currentStepIdx = 0;

    function goToStep(idx) {
      if (idx < 0 || idx >= steps.length) return;
      currentStepIdx = idx;
      const st = steps[idx];
      const dotsHolder = document.getElementById('hud-step-dots');
      if (dotsHolder) {
        dotsHolder.innerHTML = steps.map((s, i) => `
          <button class="step-dot ${i === idx ? 'active' : ''}" onclick="window._bg3dApp.goToStep(${i})">
            Bước ${i + 1}
          </button>
        `).join('');
      }
      const titleEl = document.getElementById('hud-step-title');
      const descEl = document.getElementById('hud-step-desc');
      const qEl = document.getElementById('hud-step-question');
      if (titleEl) titleEl.innerHTML = st.title || '';
      if (descEl) descEl.innerHTML = st.desc || '';
      if (qEl) {
        if (st.question) {
          qEl.style.display = 'block';
          qEl.innerHTML = '❓ ' + st.question;
        } else {
          qEl.style.display = 'none';
        }
      }
      if (st.camera) flyTo(st.camera);
      if (typeof st.onEnter === 'function') st.onEnter();
    }

    function nextStep() {
      goToStep((currentStepIdx + 1) % steps.length);
    }
    function prevStep() {
      goToStep((currentStepIdx - 1 + steps.length) % steps.length);
    }

    // Resize handler
    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Main 60fps Animation Loop
    let simTime = 0;
    let lastClock = performance.now();

    function animate(now) {
      requestAnimationFrame(animate);
      const rawDt = Math.min(0.05, (now - lastClock) / 1000);
      lastClock = now;
      const dt = rawDt * speedMultiplier;
      simTime += dt;

      // Smoothly interpolate camera spherical coordinates & target
      camState.theta += (camState.goalTheta - camState.theta) * 0.1;
      camState.phi += (camState.goalPhi - camState.phi) * 0.1;
      camState.radius += (camState.goalRadius - camState.radius) * 0.1;
      camState.target.lerp(camState.goalTarget, 0.1);

      const sinPhi = Math.sin(camState.phi);
      camera.position.x = camState.target.x + camState.radius * sinPhi * Math.sin(camState.theta);
      camera.position.y = camState.target.y + camState.radius * Math.cos(camState.phi);
      camera.position.z = camState.target.z + camState.radius * sinPhi * Math.cos(camState.theta);
      camera.lookAt(camState.target);

      if (typeof config.onAnimate === 'function') {
        config.onAnimate(dt, simTime, rawDt);
      }

      renderer.render(scene, camera);
      updateLabels();
    }

    const appApi = {
      scene,
      camera,
      renderer,
      flyTo,
      resetCamera,
      tagPickable,
      clearPickables,
      openInspect,
      closeInspect,
      addLabel,
      clearLabels,
      setSpeed,
      goToStep,
      nextStep,
      prevStep
    };

    global._bg3dApp = appApi;

    setTimeout(() => {
      if (steps.length > 0) goToStep(0);
      requestAnimationFrame(animate);
    }, 0);

    return appApi;
  }

  global.BG3D = {
    models: Models,
    createApp
  };
})(window);
