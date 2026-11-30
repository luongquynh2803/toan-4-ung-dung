/* ============================================================================
   BG3D-LOP1-KIT.JS — Bộ máy 3D WebGL + Âm thanh Gemini TTS + Chế độ Đọc + Touch iPad
   Thiết kế chuyên biệt cho Bé Trai Lớp 1 (iPad Pro M4 11-inch & MacBook Air M3)
   ============================================================================ */
(function (global) {
  'use strict';

  const THREE = global.THREE;

  // --------------------------------------------------------------------------
  // 0. HỆ THỐNG ĐỔI TÊN NHÂN VẬT (Ở NHÀ vs YOUTUBE/GITHUB SẠCH BẢN QUYỀN)
  // --------------------------------------------------------------------------
  const ALIAS_MAP = {
    'Luffy': 'Thuyền Trưởng Mũ Rơm',
    'Nika': 'Thần Mặt Trời Tóc Mây',
    'Imu': 'Vua Bóng Đêm Bí Ẩn',
    'Zoro': 'Kiếm Sĩ Ba Kiếm',
    'Sanji': 'Đầu Bếp Biển',
    'Nami': 'Hoa Tiêu',
    'Franky': 'Kỹ Sư Cyborg',
    'Thousand Sunny': 'Tàu Sư Tử Mặt Trời',
    'Mario': 'Thợ Sửa Ống Mũ Đỏ',
    'Luigi': 'Thợ Sửa Ống Mũ Xanh',
    'Pikachu': 'Thú Điện Vàng',
    'Pokéball': 'Quả Cầu Năng Lượng',
    'Lego': 'Gạch Lắp Ráp'
  };

  const AliasManager = {
    mode: localStorage.getItem('bg3d_alias_mode') || 'home', // 'home' | 'safe'
    toggle() {
      this.mode = this.mode === 'home' ? 'safe' : 'home';
      localStorage.setItem('bg3d_alias_mode', this.mode);
      this.applyToDOM();
      return this.mode;
    },
    format(text) {
      if (!text || this.mode === 'home') return text;
      let out = text;
      Object.keys(ALIAS_MAP).forEach((k) => {
        const reg = new RegExp(k, 'g');
        out = out.replace(reg, ALIAS_MAP[k]);
      });
      return out;
    },
    applyToDOM() {
      const btn = document.getElementById('alias-mode-btn');
      if (btn) {
        btn.innerHTML = this.mode === 'home'
          ? '🏠 Tên nhân vật: Ở Nhà'
          : '📹 Tên nhân vật: Quay YouTube';
      }
      if (typeof global._onAliasChange === 'function') {
        global._onAliasChange(this.mode);
      }
    }
  };

  // --------------------------------------------------------------------------
  // 1. HỆ THỐNG ÂM THANH VẬT LÝ (WEB AUDIO API) & GIỌNG ĐỌC TIẾNG VIỆT (GEMINI TTS + WEB SPEECH)
  // --------------------------------------------------------------------------
  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx) {
      const AC = global.AudioContext || global.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  // Thang âm Đô trưởng & Ngũ cung tươi vui cho bé đếm từ 0 đến 10
  const COUNT_FREQS = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25, 587.33, 659.25, 783.99];
  const VIET_NUM_WORDS = ['Không', 'Một', 'Hai', 'Ba', 'Bốn', 'Năm', 'Sáu', 'Bảy', 'Tám', 'Chín', 'Mười'];

  const SFX = {
    playTone(freq = 440, duration = 0.16, type = 'sine', gainVal = 0.22) {
      try {
        const ctx = getAudioCtx();
        if (!ctx) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(gainVal, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + duration);
      } catch (e) {}
    },
    playCountNote(num) {
      const idx = Math.max(0, Math.min(10, Math.round(num)));
      this.playTone(COUNT_FREQS[idx], 0.22, 'triangle', 0.28);
    },
    playSuccess() {
      // Nhạc hiệu chiến thắng rộn ràng kiểu Mario / One Piece
      const notes = [
        [523.25, 0, 0.14],
        [659.25, 90, 0.14],
        [783.99, 180, 0.14],
        [1046.50, 270, 0.28],
        [783.99, 430, 0.12],
        [1046.50, 530, 0.38]
      ];
      notes.forEach(([f, delay, dur]) => {
        setTimeout(() => this.playTone(f, dur, 'triangle', 0.30), delay);
      });
      if (global.BG3D && global.BG3D.reward) {
        global.BG3D.reward.celebrate();
      }
    },
    playBreakAlarm() {
      [310, 220, 310, 200].forEach((f, i) => {
        setTimeout(() => this.playTone(f, 0.18, 'sawtooth', 0.22), i * 130);
      });
    },
    playSlash() {
      this.playTone(680, 0.08, 'sawtooth', 0.2);
      setTimeout(() => this.playTone(340, 0.12, 'triangle', 0.24), 45);
    },
    playWhoosh() {
      this.playTone(420, 0.14, 'sine', 0.2);
      setTimeout(() => this.playTone(620, 0.18, 'sine', 0.18), 60);
    },
    // Hiệu ứng âm thanh đặc trưng cho từng tuyệt chiêu 3D của 9 Siêu Anh Hùng
    playHeroMove(heroId, moveIdx = 1) {
      if (heroId === 'nika' || heroId === 'luffy') {
        if (moveIdx === 1) {
          // Tiếng kéo giãn cao su Gear 5 + Cú đấm Haki Sấm Sét Khổng Lồ!
          [190, 260, 350, 480, 620].forEach((f, i) => {
            setTimeout(() => this.playTone(f, 0.09, 'sine', 0.25), i * 55);
          });
          setTimeout(() => {
            this.playTone(95, 0.35, 'sawtooth', 0.36);
            this.playTone(145, 0.28, 'square', 0.28);
          }, 310);
          setTimeout(() => this.playTone(520, 0.18, 'triangle', 0.25), 550);
        } else {
          // Nhịp Trống Giải Phóng Nika (Thump-Thump-Da-Dum!)
          const drums = [[95, 0], [95, 140], [160, 260], [220, 380], [95, 560], [190, 700], [523, 860]];
          drums.forEach(([f, d]) => {
            setTimeout(() => this.playTone(f, 0.15, f > 300 ? 'triangle' : 'sine', 0.34), d);
          });
        }
      } else if (heroId === 'zoro') {
        if (moveIdx === 1) {
          // Tiếng rút kiếm ánh kim + 3 nhát chém Tam Kiếm Phái Oni Giri!
          this.playTone(1480, 0.08, 'triangle', 0.25);
          [0, 140, 280].forEach((delay, idx) => {
            setTimeout(() => {
              this.playTone(980 + idx * 180, 0.07, 'sawtooth', 0.28);
              setTimeout(() => this.playTone(280 - idx * 30, 0.14, 'sawtooth', 0.32), 40);
            }, 120 + delay);
          });
        } else {
          // Bão Kiếm Lốc Xoáy Tatsumaki
          [340, 460, 590, 740, 920, 1180, 1420].forEach((f, i) => {
            setTimeout(() => this.playTone(f, 0.11, 'sawtooth', 0.24), i * 75);
          });
        }
      } else if (heroId === 'sanji') {
        // Tiếng bùng lửa Diable Jambe + Cú đá xoay vòng liên hoàn
        [220, 330, 490, 680].forEach((f, i) => {
          setTimeout(() => this.playTone(f, 0.1, 'sawtooth', 0.25), i * 55);
        });
        [300, 440, 600].forEach((d, i) => {
          setTimeout(() => this.playTone(540 + i * 140, 0.12, 'triangle', 0.32), d);
        });
      } else if (heroId === 'franky') {
        // Tiếng dập tay SUPER! bằng thép + Nạp năng lượng bắn Tia Laser Radical Beam
        this.playTone(440, 0.12, 'square', 0.28);
        setTimeout(() => this.playTone(880, 0.16, 'square', 0.3), 120);
        [350, 550, 850, 1250].forEach((f, i) => {
          setTimeout(() => this.playTone(f, 0.08, 'sine', 0.24), 300 + i * 60);
        });
        setTimeout(() => {
          this.playTone(1520, 0.28, 'sawtooth', 0.32);
          this.playTone(190, 0.32, 'square', 0.28);
        }, 560);
      } else if (heroId === 'pikachu') {
        // Tiếng phóng điện 100.000 Vôn (Thunderbolt!)
        [1320, 1760, 1480, 2093, 1567, 2349, 1046].forEach((f, i) => {
          setTimeout(() => this.playTone(f, 0.08, 'square', 0.26), i * 65);
        });
        setTimeout(() => this.playTone(120, 0.3, 'sawtooth', 0.34), 480);
      } else if (heroId === 'dino') {
        // Tiếng dậm chân rung đất + Tiếng gầm Khủng Long Bạo Chúa T-Rex & Phun Lửa
        this.playTone(75, 0.22, 'sine', 0.38);
        setTimeout(() => this.playTone(68, 0.24, 'sine', 0.38), 180);
        [175, 155, 195, 140, 115, 92].forEach((f, i) => {
          setTimeout(() => this.playTone(f, 0.16, 'sawtooth', 0.34), 320 + i * 90);
        });
      } else if (heroId === 'mario') {
        // Tiếng Nhảy Super Mario + Húc gạch + Tiếng ăn Xu Vàng (B5 -> E6)
        [180, 260, 380, 520, 660].forEach((f, i) => {
          setTimeout(() => this.playTone(f, 0.06, 'square', 0.24), i * 35);
        });
        setTimeout(() => this.playTone(987.77, 0.09, 'square', 0.3), 260);
        setTimeout(() => this.playTone(1318.51, 0.32, 'square', 0.3), 350);
      } else if (heroId === 'imu') {
        // Tiếng Sấm Bóng Tối Ngai Vàng Imu
        [110, 138.6, 164.8, 220].forEach((f) => {
          this.playTone(f, 0.45, 'sawtooth', 0.18);
        });
        [200, 340, 480, 620].forEach((d, i) => {
          setTimeout(() => this.playTone(620 - i * 110, 0.12, 'triangle', 0.26), d);
        });
      } else {
        // Rô-bốt Toán 1: Tiếng Beep-Boop thông minh & Tên lửa phản lực
        [880, 1174.66, 1396.91, 1760, 1046.5, 2093].forEach((f, i) => {
          setTimeout(() => this.playTone(f, 0.09, 'triangle', 0.28), i * 75);
        });
      }
    }
  };

  // Hệ thống Giọng Đọc Tiếng Việt (Ưu tiên file Gemini TTS .wav trong audio/, fallback Web Speech API)
  const Voice = {
    readingMode: localStorage.getItem('bg3d_reading_mode') !== 'off', // Mặc định BẬT cho bé Lớp 1
    slowMode: localStorage.getItem('bg3d_slow_mode') === 'true',
    currentAudio: null,
    activeHighlightEl: null,
    audioBasePath: '',

    init(basePath = '') {
      this.audioBasePath = basePath;
      this.updateButtons();
      // Mở khóa âm thanh iPad Pro M4 ngay cú chạm đầu tiên
      const unlock = () => {
        getAudioCtx();
        if (global.speechSynthesis) {
          global.speechSynthesis.getVoices();
        }
        window.removeEventListener('pointerdown', unlock);
        window.removeEventListener('touchend', unlock);
      };
      window.addEventListener('pointerdown', unlock, { passive: true });
      window.addEventListener('touchend', unlock, { passive: true });
    },

    toggleReadingMode() {
      this.readingMode = !this.readingMode;
      localStorage.setItem('bg3d_reading_mode', this.readingMode ? 'on' : 'off');
      this.updateButtons();
      if (this.readingMode) {
        this.speak('Đã bật chế độ tự đọc cho bé!', 'sys_read_on');
      } else {
        this.stop();
      }
      return this.readingMode;
    },

    toggleSlowMode() {
      this.slowMode = !this.slowMode;
      localStorage.setItem('bg3d_slow_mode', this.slowMode ? 'true' : 'false');
      this.updateButtons();
      const msg = this.slowMode ? 'Chế độ đọc chậm để bé tập đánh vần.' : 'Chế độ đọc tốc độ bình thường.';
      this.speak(msg, null, null, true);
      return this.slowMode;
    },

    updateButtons() {
      const readBtn = document.getElementById('reading-mode-btn');
      if (readBtn) {
        readBtn.classList.toggle('active', this.readingMode);
        readBtn.innerHTML = this.readingMode
          ? '📖 Chế độ Đọc: BẬT'
          : '🔇 Chế độ Đọc: TẮT';
      }
      const speedBtn = document.getElementById('reading-speed-btn');
      if (speedBtn) {
        speedBtn.classList.toggle('warn-btn', this.slowMode);
        speedBtn.innerHTML = this.slowMode ? '🐢 Đọc chậm' : '🐇 Đọc vừa';
      }
    },

    stop() {
      if (this.currentAudio) {
        try {
          this.currentAudio.pause();
          this.currentAudio.currentTime = 0;
        } catch (e) {}
        this.currentAudio = null;
      }
      if (global.speechSynthesis) {
        try { global.speechSynthesis.cancel(); } catch (e) {}
      }
      if (this.activeHighlightEl) {
        this.activeHighlightEl.classList.remove('reading-active');
        this.activeHighlightEl = null;
      }
    },

    highlightElement(el) {
      if (this.activeHighlightEl) {
        this.activeHighlightEl.classList.remove('reading-active');
      }
      if (el) {
        el.classList.add('reading-active');
        this.activeHighlightEl = el;
      }
    },

    speakNumber(n) {
      const idx = Math.max(0, Math.min(10, Math.round(n)));
      SFX.playCountNote(idx);
      const word = VIET_NUM_WORDS[idx] || String(n);
      this.speak(word, `num_${idx}`, null, true);
    },

    speak(text, clipId = null, highlightEl = null, force = false) {
      if (!this.readingMode && !force) return;
      this.stop();

      const cleanText = AliasManager.format(
        String(text || '')
          .replace(/<[^>]+>/g, ' ')
          .replace(/\+/g, ' cộng ')
          .replace(/−|-/g, ' trừ ')
          .replace(/=/g, ' bằng ')
          .replace(/>/g, ' lớn hơn ')
          .replace(/</g, ' bé hơn ')
          .replace(/\[ \]/g, ' ô trống ')
          .replace(/\?/g, ' mấy ')
          .replace(/\s+/g, ' ')
          .trim()
      );

      if (!cleanText) return;
      if (highlightEl) this.highlightElement(highlightEl);

      const rate = this.slowMode ? 0.84 : 1.0;

      // Ưu tiên phát file âm thanh Gemini TTS nếu có clipId và không đổi sang chế độ ẩn tên
      if (clipId && AliasManager.mode === 'home') {
        const audioUrl = `${this.audioBasePath}audio/${clipId}.wav?v=20261122`;
        const audio = new Audio(audioUrl);
        audio.playbackRate = rate;
        this.currentAudio = audio;
        audio.onended = () => {
          if (this.activeHighlightEl === highlightEl && highlightEl) {
            highlightEl.classList.remove('reading-active');
          }
        };
        audio.onerror = () => {
          this.speakWebSpeech(cleanText, rate, highlightEl);
        };
        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            this.speakWebSpeech(cleanText, rate, highlightEl);
          });
        }
        return;
      }

      this.speakWebSpeech(cleanText, rate, highlightEl);
    },

    speakWebSpeech(cleanText, rate, highlightEl) {
      if (!global.speechSynthesis) {
        if (highlightEl) setTimeout(() => highlightEl.classList.remove('reading-active'), 1500);
        return;
      }
      try {
        const utter = new SpeechSynthesisUtterance(cleanText);
        utter.lang = 'vi-VN';
        utter.rate = rate;
        utter.pitch = 1.08;
        const voices = global.speechSynthesis.getVoices() || [];
        const viVoice = voices.find((v) => v.lang && v.lang.toLowerCase().includes('vi'));
        if (viVoice) utter.voice = viVoice;
        utter.onend = () => {
          if (this.activeHighlightEl === highlightEl && highlightEl) {
            highlightEl.classList.remove('reading-active');
          }
        };
        utter.onerror = () => {
          if (highlightEl) highlightEl.classList.remove('reading-active');
        };
        global.speechSynthesis.speak(utter);
      } catch (e) {
        if (highlightEl) highlightEl.classList.remove('reading-active');
      }
    }
  };

  // --------------------------------------------------------------------------
  // 2. THƯ VIỆN MÔ HÌNH 3D PROCEDURAL (Luffy, Nika, Imu, Zoro, Sanji, Nami, Franky,
  //    Rô-bốt Toán 1, Mario, Luigi, Pikachu, Pokéball, Khủng Long, Lego, Bánh Sinh Nhật)
  // --------------------------------------------------------------------------
  const Models = {
    mat(color, opts = {}) {
      return new THREE.MeshStandardMaterial({
        color,
        roughness: opts.roughness !== undefined ? opts.roughness : 0.35,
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

    createOcean(size = 180, segments = 44) {
      const geo = new THREE.PlaneGeometry(size, size, segments, segments);
      geo.rotateX(-Math.PI / 2);
      const pos = geo.attributes.position;
      const baseY = new Float32Array(pos.count);
      for (let i = 0; i < pos.count; i++) baseY[i] = pos.getY(i);
      geo.userData.baseY = baseY;
      const mesh = new THREE.Mesh(
        geo,
        new THREE.MeshStandardMaterial({
          color: 0x0E5A8A,
          roughness: 0.22,
          metalness: 0.15,
          flatShading: true
        })
      );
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
        const wave = Math.sin(x * 0.18 + time * 1.8) * 0.2 + Math.cos(z * 0.22 + time * 1.4) * 0.16;
        pos.setY(i, baseY[i] + wave);
      }
      pos.needsUpdate = true;
    },

    // Khối gạch Lego 3D
    createLegoBrick(studsX = 2, studsZ = 2, height = 1.15, color = 0xE85D1A) {
      const group = new THREE.Group();
      const unit = 1.0;
      const w = studsX * unit;
      const d = studsZ * unit;
      const mat = this.mat(color, { roughness: 0.22, metalness: 0.08 });

      const body = new THREE.Mesh(new THREE.BoxGeometry(w - 0.06, height, d - 0.06), mat);
      body.position.y = height / 2;
      group.add(body);

      const studGeo = new THREE.CylinderGeometry(0.29, 0.29, 0.22, 16);
      const startX = -w / 2 + unit / 2;
      const startZ = -d / 2 + unit / 2;
      for (let ix = 0; ix < studsX; ix++) {
        for (let iz = 0; iz < studsZ; iz++) {
          const stud = new THREE.Mesh(studGeo, mat);
          stud.position.set(startX + ix * unit, height + 0.11, startZ + iz * unit);
          group.add(stud);
        }
      }
      // Invisible larger hitbox for easy touch on iPad Pro M4
      const hit = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.35, height + 0.5, d + 0.35),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hit.position.y = height / 2;
      group.add(hit);

      group.userData.mainBodyMesh = body;
      return this.enableShadows(group);
    },

    // Gán / In trực tiếp chữ số đếm (1, 2, 3...) lên các mặt của khối lập phương 3D khi bé chạm bút/ngón tay
    stampNumberOnCube(cubeGroup, number, bgHex = '#18864B') {
      if (!cubeGroup) return;
      const bodyMesh = cubeGroup.userData.mainBodyMesh || cubeGroup.children.find((c) => c.isMesh && c.material && c.material.visible !== false);
      if (!bodyMesh) return;

      const cvs = document.createElement('canvas');
      cvs.width = 256;
      cvs.height = 256;
      const ctx = cvs.getContext('2d');

      // Nền khối sáng nổi bật khi đã được đếm
      ctx.fillStyle = bgHex;
      ctx.fillRect(0, 0, 256, 256);

      // Viền vàng/trắng sắc nét quanh mặt khối
      ctx.strokeStyle = '#FFE066';
      ctx.lineWidth = 18;
      ctx.strokeRect(9, 9, 238, 238);

      // Vòng tròn trắng ở tâm
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(128, 128, 86, 0, Math.PI * 2);
      ctx.fill();

      // Chữ số cỡ đại in chính giữa mặt khối
      ctx.fillStyle = '#181612';
      ctx.font = '900 138px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(number), 128, 134);

      const tex = new THREE.CanvasTexture(cvs);
      tex.needsUpdate = true;

      bodyMesh.material = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.25,
        metalness: 0.08,
        emissive: 0x222222,
        emissiveIntensity: 0.2
      });
    },

    // Nhân vật 3D: Luffy, Nika (Gear 5), Imu, Zoro, Sanji, Nami, Franky, Rô-bốt Toán 1, Mario, Luigi, Pikachu
    createCharacter(type = 'luffy') {
      if (type === 'robot') return this.createRobotToan1();
      if (type === 'pikachu') return this.createPikachu();
      if (type === 'imu') return this.createImu();
      if (type === 'dino') return this.createDino();

      const g = new THREE.Group();
      const skinMat = this.mat(0xFFDBAC, { roughness: 0.5 });

      const pantColor =
        type === 'nika' ? 0xFFFFFF :
        type === 'luffy' ? 0x1D5B9B :
        type === 'zoro' ? 0x1B3B2B :
        type === 'sanji' ? 0x1A1A1E :
        type === 'nami' ? 0x2B72B8 :
        type === 'franky' ? 0x1D5B9B :
        type === 'mario' || type === 'luigi' ? 0x1864AB : 0xD9531E;

      const legGeo = new THREE.CylinderGeometry(0.23, 0.21, 0.9, 12);
      const legMat = this.mat(pantColor);
      const legL = new THREE.Mesh(legGeo, legMat);
      legL.position.set(-0.28, 0.45, 0);
      const legR = new THREE.Mesh(legGeo, legMat);
      legR.position.set(0.28, 0.45, 0);
      g.add(legL, legR);

      const shirtColor =
        type === 'nika' ? 0xFFFFFF :
        type === 'luffy' ? 0xE02424 :
        type === 'zoro' ? 0x2D7A4C :
        type === 'sanji' ? 0x22252A :
        type === 'nami' ? 0x2A9D8F :
        type === 'franky' ? 0xE63946 :
        type === 'mario' ? 0xE02424 :
        type === 'luigi' ? 0x2B9348 : 0xE63946;

      const torso = new THREE.Mesh(
        new THREE.CylinderGeometry(0.54, 0.48, 1.25, 16),
        this.mat(shirtColor, type === 'nika' ? { emissive: 0xFFFFFF, emissiveIntensity: 0.15 } : {})
      );
      torso.position.y = 1.45;
      g.add(torso);

      const armGeo = new THREE.CylinderGeometry(0.18, 0.16, 0.95, 12);
      const armL = new THREE.Mesh(armGeo, skinMat);
      armL.position.set(-0.7, 1.5, 0);
      armL.rotation.z = 0.28;
      const armR = new THREE.Mesh(armGeo, skinMat);
      armR.position.set(0.7, 1.5, 0);
      armR.rotation.z = -0.28;
      g.add(armL, armR);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.56, 20, 20), skinMat);
      head.position.y = 2.55;
      g.add(head);

      const eyeColor = type === 'nika' ? 0xFF1E42 : 0x111111;
      const eyeMat = this.mat(eyeColor, type === 'nika' ? { emissive: 0xFF1E42, emissiveIntensity: 0.6 } : {});
      const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), eyeMat);
      eyeL.position.set(-0.19, 2.6, 0.49);
      const eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), eyeMat);
      eyeR.position.set(0.19, 2.6, 0.49);
      g.add(eyeL, eyeR);

      // Gắn nắm đấm 3D ở đầu cánh tay để có thể phóng to Đấm Cao Su Gear 5 hoặc Húc Gạch Mario
      const fistMat = type === 'mario' || type === 'luigi'
        ? this.mat(0xFFFFFF)
        : skinMat;
      const fistL = new THREE.Mesh(new THREE.SphereGeometry(0.21, 14, 14), fistMat);
      fistL.position.set(0, -0.5, 0);
      armL.add(fistL);
      const fistR = new THREE.Mesh(new THREE.SphereGeometry(0.21, 14, 14), fistMat);
      fistR.position.set(0, -0.5, 0);
      armR.add(fistR);

      g.userData.parts = { legL, legR, torso, armL, armR, head, fistL, fistR };

      if (type === 'luffy') {
        const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.96, 0.96, 0.09, 24), this.mat(0xF4C430));
        brim.position.y = 2.95;
        const dome = new THREE.Mesh(
          new THREE.SphereGeometry(0.59, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2),
          this.mat(0xF4C430)
        );
        dome.position.y = 2.95;
        const ribbon = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.15, 24), this.mat(0xD92B2B));
        ribbon.position.y = 3.04;
        g.add(brim, dome, ribbon);
      } else if (type === 'nika') {
        // Thần Mặt Trời Luffy Gear 5 (Nika): Tóc mây trắng phát sáng + Dải khăn mây trắng quanh vai + Đai lưng tím
        const cloudMat = this.mat(0xFFFFFF, { emissive: 0xE6F4FF, emissiveIntensity: 0.35, roughness: 0.2 });
        const sash = new THREE.Mesh(new THREE.CylinderGeometry(0.53, 0.51, 0.25, 16), this.mat(0x7209B7));
        sash.position.y = 1.05;
        g.add(sash);
        const puffs = [
          [0, 3.12, 0, 0.48], [-0.38, 2.98, 0.1, 0.34], [0.38, 2.98, 0.1, 0.34],
          [0, 3.35, -0.1, 0.36], [-0.25, 3.25, 0.22, 0.3], [0.25, 3.25, 0.22, 0.3]
        ];
        puffs.forEach(([px, py, pz, pr]) => {
          const p = new THREE.Mesh(new THREE.SphereGeometry(pr, 14, 14), cloudMat);
          p.position.set(px, py, pz);
          g.add(p);
        });
        const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.16, 12, 28), cloudMat);
        scarf.position.set(0, 2.05, -0.1);
        scarf.rotation.x = 0.25;
        g.add(scarf);
        g.userData.parts.scarf = scarf;
      } else if (type === 'zoro') {
        const hair = new THREE.Mesh(
          new THREE.SphereGeometry(0.59, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
          this.mat(0x38B000)
        );
        hair.position.y = 2.58;
        g.add(hair);

        const makeKatana = (hiltColor, glowColor = 0x000000) => {
          const sw = new THREE.Group();
          const blade = new THREE.Mesh(
            new THREE.BoxGeometry(0.08, 0.1, 2.15),
            this.mat(0xF1F5F9, {
              metalness: 0.88,
              roughness: 0.14,
              emissive: glowColor,
              emissiveIntensity: glowColor ? 0.45 : 0
            })
          );
          blade.position.z = 1.15;
          const guard = new THREE.Mesh(
            new THREE.CylinderGeometry(0.18, 0.18, 0.06, 12),
            this.mat(0xFFD166, { metalness: 0.7 })
          );
          guard.rotation.x = Math.PI / 2;
          guard.position.z = 0.08;
          const hilt = new THREE.Mesh(
            new THREE.CylinderGeometry(0.08, 0.08, 0.48, 10),
            this.mat(hiltColor)
          );
          hilt.rotation.x = Math.PI / 2;
          hilt.position.z = -0.18;
          sw.add(blade, guard, hilt);
          return sw;
        };

        // Thanh kiếm thứ 1: Wado Ichimonji ngậm ngang miệng!
        const swordMouth = makeKatana(0xFFFFFF, 0x38B000);
        swordMouth.position.set(-0.25, 2.38, 0.56);
        swordMouth.rotation.y = Math.PI / 2;
        g.add(swordMouth);

        // Thanh kiếm thứ 2: Enma cầm ở tay phải (có Haki tím-xanh lá phát sáng!)
        const swordR = makeKatana(0x7209B7, 0x38B000);
        swordR.position.set(0, -0.48, 0.15);
        armR.add(swordR);

        // Thanh kiếm thứ 3: Sandai Kitetsu cầm ở tay trái!
        const swordL = makeKatana(0xD92B2B, 0x38B000);
        swordL.position.set(0, -0.48, 0.15);
        armL.add(swordL);

        g.userData.parts.swordMouth = swordMouth;
        g.userData.parts.swordR = swordR;
        g.userData.parts.swordL = swordL;
      } else if (type === 'sanji') {
        const hair = new THREE.Mesh(
          new THREE.SphereGeometry(0.58, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
          this.mat(0xFFD166)
        );
        hair.position.y = 2.58;
        const chefHat = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.4, 0.78, 16), this.mat(0xFFFFFF));
        chefHat.position.y = 3.36;
        g.add(hair, chefHat);

        // Hào quang Chân Lửa Diable Jambe quanh chân phải của Sanji
        const fireFoot = new THREE.Mesh(
          new THREE.TorusGeometry(0.32, 0.09, 10, 20),
          this.mat(0xFF6B00, { emissive: 0xFF4500, emissiveIntensity: 0.85 })
        );
        fireFoot.rotation.x = Math.PI / 2;
        fireFoot.position.set(0, -0.32, 0);
        legR.add(fireFoot);
        g.userData.parts.fireFoot = fireFoot;
      } else if (type === 'nami') {
        const hair = new THREE.Mesh(
          new THREE.SphereGeometry(0.59, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
          this.mat(0xFF7A00)
        );
        hair.position.y = 2.58;
        const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.4, 12), this.mat(0x0096C7));
        staff.position.set(0.85, 1.4, 0.2);
        g.add(hair, staff);
      } else if (type === 'franky') {
        const hair = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.58, 0.86), this.mat(0x00B4D8));
        hair.position.set(0, 3.1, 0.1);
        g.add(hair);
        // Gắn 2 cánh tay sắt Cyborg khổng lồ trực tiếp vào armL & armR để khi giơ tay SUPER! thì cả khối tay sắt cử động!
        const cyborgL = new THREE.Mesh(
          new THREE.BoxGeometry(0.58, 0.82, 0.58),
          this.mat(0x0077B6, { metalness: 0.4, roughness: 0.25 })
        );
        cyborgL.position.set(-0.18, -0.22, 0.16);
        armL.add(cyborgL);
        const cyborgR = new THREE.Mesh(
          new THREE.BoxGeometry(0.58, 0.82, 0.58),
          this.mat(0x0077B6, { metalness: 0.4, roughness: 0.25 })
        );
        cyborgR.position.set(0.18, -0.22, 0.16);
        armR.add(cyborgR);
        g.userData.parts.cyborgL = cyborgL;
        g.userData.parts.cyborgR = cyborgR;
      } else if (type === 'mario' || type === 'luigi') {
        const capColor = type === 'mario' ? 0xE02424 : 0x2B9348;
        const capMat = this.mat(capColor);
        const capDome = new THREE.Mesh(
          new THREE.SphereGeometry(0.6, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
          capMat
        );
        capDome.position.y = 2.75;
        const visor = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.1, 0.55), capMat);
        visor.position.set(0, 2.8, 0.48);
        const stache = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.12, 0.15), this.mat(0x4A2C11));
        stache.position.set(0, 2.42, 0.54);
        const nose = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), skinMat);
        nose.position.set(0, 2.52, 0.58);
        g.add(capDome, visor, stache, nose);
      }

      return this.enableShadows(g);
    },

    // Trùm Bí Ẩn Imu (Áo choàng đen cao vút + Vương miện 5 đỉnh nhọn + Mắt đỏ phát sáng)
    createImu() {
      const g = new THREE.Group();
      const darkMat = this.mat(0x12131A, { roughness: 0.4, metalness: 0.2 });
      const goldMat = this.mat(0xFFD166, { metalness: 0.6, roughness: 0.2 });
      const redEyeMat = this.mat(0xFF1E42, { emissive: 0xFF1E42, emissiveIntensity: 0.9 });

      const cloak = new THREE.Mesh(new THREE.ConeGeometry(0.95, 2.8, 20), darkMat);
      cloak.position.y = 1.4;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.48, 18, 18), darkMat);
      head.position.y = 2.75;
      g.add(cloak, head);

      const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), redEyeMat);
      eyeL.position.set(-0.16, 2.78, 0.43);
      const eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), redEyeMat);
      eyeR.position.set(0.16, 2.78, 0.43);
      g.add(eyeL, eyeR);

      const spires = [];
      for (let i = -2; i <= 2; i++) {
        const spire = new THREE.Mesh(new THREE.ConeGeometry(0.09, 1.35, 8), goldMat);
        spire.position.set(i * 0.14, 3.65, 0);
        g.add(spire);
        spires.push(spire);
      }
      g.userData.parts = { cloak, head, eyeL, eyeR, spires };
      return this.enableShadows(g);
    },

    // Rô-bốt Toán 1 (Nhân vật Rô-bốt trong SGK Kết nối tri thức với cuộc sống)
    createRobotToan1() {
      const g = new THREE.Group();
      const whiteMat = this.mat(0xF8FAFC, { roughness: 0.2, metalness: 0.15 });
      const darkBlueMat = this.mat(0x3B4254, { roughness: 0.3, metalness: 0.3 });
      const orangeMat = this.mat(0xF77F00, { roughness: 0.25 });
      const glowEyeMat = this.mat(0xFFFFFF, { emissive: 0x7CC6FE, emissiveIntensity: 0.5 });

      const legGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.85, 12);
      const legL = new THREE.Mesh(legGeo, darkBlueMat);
      legL.position.set(-0.26, 0.5, 0);
      const legR = new THREE.Mesh(legGeo, darkBlueMat);
      legR.position.set(0.26, 0.5, 0);
      const bootGeo = new THREE.BoxGeometry(0.32, 0.24, 0.48);
      const bootL = new THREE.Mesh(bootGeo, orangeMat);
      bootL.position.set(-0.26, 0.12, 0.06);
      const bootR = new THREE.Mesh(bootGeo, orangeMat);
      bootR.position.set(0.26, 0.12, 0.06);
      g.add(legL, legR, bootL, bootR);

      const body = new THREE.Mesh(new THREE.SphereGeometry(0.55, 20, 20), darkBlueMat);
      body.scale.set(0.9, 1.15, 0.85);
      body.position.y = 1.45;
      const belly = new THREE.Mesh(new THREE.SphereGeometry(0.38, 16, 16), whiteMat);
      belly.position.set(0, 1.45, 0.22);
      g.add(body, belly);

      // Tay Rô-bốt có khớp xoay
      const armGeo = new THREE.CylinderGeometry(0.13, 0.12, 0.85, 12);
      const armL = new THREE.Mesh(armGeo, whiteMat);
      armL.position.set(-0.66, 1.5, 0);
      armL.rotation.z = 0.28;
      const armR = new THREE.Mesh(armGeo, whiteMat);
      armR.position.set(0.66, 1.5, 0);
      armR.rotation.z = -0.28;
      g.add(armL, armR);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.75, 24, 24), whiteMat);
      head.scale.set(1.15, 0.95, 0.95);
      head.position.y = 2.65;
      const visor = new THREE.Mesh(new THREE.SphereGeometry(0.66, 20, 20), this.mat(0x1A1B26));
      visor.scale.set(1.12, 0.82, 0.65);
      visor.position.set(0, 2.65, 0.34);
      const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 16), glowEyeMat);
      eyeL.position.set(-0.28, 2.68, 0.66);
      const eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 16), glowEyeMat);
      eyeR.position.set(0.28, 2.68, 0.66);
      const pupilMat = this.mat(0x111111);
      const pupL = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 12), pupilMat);
      pupL.position.set(-0.26, 2.68, 0.83);
      const pupR = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 12), pupilMat);
      pupR.position.set(0.26, 2.68, 0.83);
      const earGeo = new THREE.CylinderGeometry(0.25, 0.25, 0.2, 16);
      earGeo.rotateZ(Math.PI / 2);
      const earL = new THREE.Mesh(earGeo, orangeMat);
      earL.position.set(-0.88, 2.65, 0);
      const earR = new THREE.Mesh(earGeo, orangeMat);
      earR.position.set(0.88, 2.65, 0);
      g.add(head, visor, eyeL, eyeR, pupL, pupR, earL, earR);

      g.userData.parts = { legL, legR, bootL, bootR, body, armL, armR, head, eyeL, eyeR };
      return this.enableShadows(g);
    },

    // Pikachu 3D
    createPikachu(scale = 1) {
      const g = new THREE.Group();
      const yellowMat = this.mat(0xFFD60A, { roughness: 0.3 });
      const blackMat = this.mat(0x1A1A1D);
      const redCheekMat = this.mat(0xFF2A54, { emissive: 0xFF2A54, emissiveIntensity: 0.55 });

      const body = new THREE.Mesh(new THREE.SphereGeometry(0.58, 18, 18), yellowMat);
      body.scale.set(0.95, 1.15, 0.9);
      body.position.y = 0.72;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.55, 20, 20), yellowMat);
      head.position.y = 1.65;
      g.add(body, head);

      const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.5, 10), yellowMat);
      armL.position.set(-0.55, 1.05, 0.2);
      armL.rotation.z = 0.45;
      const armR = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.5, 10), yellowMat);
      armR.position.set(0.55, 1.05, 0.2);
      armR.rotation.z = -0.45;
      g.add(armL, armR);

      const ears = [];
      [-1, 1].forEach((side) => {
        const earGroup = new THREE.Group();
        const earBase = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.14, 0.65, 12), yellowMat);
        earBase.position.y = 0.32;
        const earTip = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.32, 12), blackMat);
        earTip.position.y = 0.8;
        earGroup.add(earBase, earTip);
        earGroup.position.set(side * 0.34, 2.02, 0);
        earGroup.rotation.z = -side * 0.32;
        g.add(earGroup);
        ears.push(earGroup);
      });

      const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), blackMat);
      eyeL.position.set(-0.2, 1.72, 0.48);
      const eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), blackMat);
      eyeR.position.set(0.2, 1.72, 0.48);
      const cheekL = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 12), redCheekMat);
      cheekL.position.set(-0.36, 1.54, 0.42);
      const cheekR = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 12), redCheekMat);
      cheekR.position.set(0.36, 1.54, 0.42);
      g.add(eyeL, eyeR, cheekL, cheekR);

      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.95, 0.42), yellowMat);
      tail.position.set(0, 1.05, -0.62);
      tail.rotation.x = -0.45;
      g.add(tail);

      g.userData.parts = { body, head, armL, armR, cheekL, cheekR, tail, ears };
      g.scale.setScalar(scale);
      return this.enableShadows(g);
    },

    // Quả cầu Pokéball 3D
    createPokeball(scale = 1) {
      const g = new THREE.Group();
      const top = new THREE.Mesh(
        new THREE.SphereGeometry(0.55, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2),
        this.mat(0xE02424, { roughness: 0.15, metalness: 0.2 })
      );
      const bottom = new THREE.Mesh(
        new THREE.SphereGeometry(0.55, 20, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
        this.mat(0xF8FAFC, { roughness: 0.2 })
      );
      const band = new THREE.Mesh(
        new THREE.CylinderGeometry(0.56, 0.56, 0.1, 24),
        this.mat(0x1A1A1D)
      );
      const btn = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.16, 0.12, 16),
        this.mat(0xFFFFFF, { emissive: 0xFFFFFF, emissiveIntensity: 0.4 })
      );
      btn.rotation.x = Math.PI / 2;
      btn.position.z = 0.52;
      g.add(top, bottom, band, btn);
      g.position.y = 0.55 * scale;
      g.scale.setScalar(scale);
      return this.enableShadows(g);
    },

    // Khủng Long T-Rex / Yoshi 3D (Có hàm dưới đóng mở + răng nhọn trắng để Gầm & Phun Lửa!)
    createDino(color = 0x2B9348, scale = 1) {
      const g = new THREE.Group();
      const dinoMat = this.mat(color, { roughness: 0.35 });
      const spikeMat = this.mat(0xFFB703);
      const toothMat = this.mat(0xFFFFFF);

      const legGeo = new THREE.CylinderGeometry(0.26, 0.22, 0.9, 12);
      const legL = new THREE.Mesh(legGeo, dinoMat);
      legL.position.set(-0.34, 0.45, 0);
      const legR = new THREE.Mesh(legGeo, dinoMat);
      legR.position.set(0.34, 0.45, 0);
      g.add(legL, legR);

      const body = new THREE.Mesh(new THREE.SphereGeometry(0.72, 18, 18), dinoMat);
      body.scale.set(0.95, 1.15, 1.2);
      body.position.set(0, 1.35, 0);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.36, 1.35, 12), dinoMat);
      tail.rotation.x = -Math.PI / 2.3;
      tail.position.set(0, 1.15, -1.1);
      g.add(body, tail);

      // Hai tay nhỏ đặc trưng của T-Rex
      const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.08, 0.45, 8), dinoMat);
      armL.position.set(-0.55, 1.65, 0.45);
      armL.rotation.x = 0.7;
      const armR = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.08, 0.45, 8), dinoMat);
      armR.position.set(0.55, 1.65, 0.45);
      armR.rotation.x = 0.7;
      g.add(armL, armR);

      // Đầu & Hàm dưới có khớp mở miệng gầm
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.56, 1.15), dinoMat);
      head.position.set(0, 2.45, 0.35);
      const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.24, 1.05), dinoMat);
      jaw.position.set(0, 2.08, 0.35);
      // Răng nanh trắng
      [-0.26, 0, 0.26].forEach((tx) => {
        const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.16, 6), toothMat);
        tooth.rotation.x = Math.PI;
        tooth.position.set(tx, -0.32, 0.42);
        head.add(tooth);
      });

      const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 10), this.mat(0x111111));
      eyeL.position.set(-0.43, 2.55, 0.35);
      const eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 10), this.mat(0x111111));
      eyeR.position.set(0.43, 2.55, 0.35);
      g.add(head, jaw, eyeL, eyeR);

      for (let i = 0; i < 4; i++) {
        const sp = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.38, 8), spikeMat);
        sp.position.set(0, 2.1 - i * 0.32, -0.35 - i * 0.22);
        sp.rotation.x = -0.5;
        g.add(sp);
      }

      g.userData.parts = { legL, legR, body, tail, armL, armR, head, jaw };
      g.scale.setScalar(scale);
      return this.enableShadows(g);
    },

    // Khối gạch dấu hỏi ? vàng của Mario
    createQuestionBlock(scale = 1) {
      const g = new THREE.Group();
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(1.15, 1.15, 1.15),
        this.mat(0xFFB703, { roughness: 0.22, metalness: 0.15, emissive: 0xFFB703, emissiveIntensity: 0.15 })
      );
      box.position.y = 0.58;
      g.add(box);
      g.scale.setScalar(scale);
      return this.enableShadows(g);
    },

    // Ống cống xanh Warp Pipe của Mario & Luigi
    createWarpPipe(height = 1.8, color = 0x2B9348) {
      const g = new THREE.Group();
      const pipeMat = this.mat(color, { roughness: 0.2, metalness: 0.25 });
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, height, 24), pipeMat);
      body.position.y = height / 2;
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.86, 0.38, 24), pipeMat);
      rim.position.y = height - 0.15;
      const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.64, 0.4, 20), this.mat(0x0B131E));
      hole.position.y = height - 0.13;
      g.add(body, rim, hole);
      return this.enableShadows(g);
    },

    // Đùi thịt hải tặc 3D
    createMeatBone(scale = 1) {
      const g = new THREE.Group();
      const boneMat = this.mat(0xFAF7F0, { roughness: 0.35 });
      const meatMat = this.mat(0xC84B24, { roughness: 0.4 });
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.55, 10), boneMat);
      shaft.rotation.z = Math.PI / 2;
      const meat = new THREE.Mesh(new THREE.SphereGeometry(0.46, 16, 12), meatMat);
      meat.scale.set(1.25, 0.88, 0.88);
      const knob1 = new THREE.Mesh(new THREE.SphereGeometry(0.19, 10, 10), boneMat);
      knob1.position.set(-0.75, 0.1, 0);
      const knob2 = new THREE.Mesh(new THREE.SphereGeometry(0.19, 10, 10), boneMat);
      knob2.position.set(0.75, 0.1, 0);
      g.add(shaft, meat, knob1, knob2);
      g.scale.setScalar(scale);
      return this.enableShadows(g);
    },

    // Bánh kem sinh nhật 3D có nến cháy / nến tắt bốc khói (Bài 4 Trang 48)
    createBirthdayCake() {
      const g = new THREE.Group();
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.3, 0.18, 28), this.mat(0xE2E8F0));
      plate.position.y = 0.09;
      const tier1 = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.0, 0.95, 28), this.mat(0xFFF0F3));
      tier1.position.y = 0.65;
      const icing = new THREE.Mesh(new THREE.CylinderGeometry(2.04, 2.04, 0.25, 28), this.mat(0xFF4D6D));
      icing.position.y = 1.05;
      g.add(plate, tier1, icing);
      return this.enableShadows(g);
    },

    // Tàu Thousand Sunny 3D
    createThousandSunny() {
      const ship = new THREE.Group();
      const hullGeo = new THREE.CylinderGeometry(4.2, 2.8, 3.2, 24);
      hullGeo.scale(1.8, 1, 0.95);
      const hull = new THREE.Mesh(hullGeo, this.mat(0x8B4513));
      hull.position.y = 1.6;
      ship.add(hull);

      const deckGeo = new THREE.CylinderGeometry(4.35, 4.2, 0.65, 24);
      deckGeo.scale(1.82, 1, 0.96);
      const deck = new THREE.Mesh(deckGeo, this.mat(0xFAF0E6));
      deck.position.y = 3.35;
      ship.add(deck);

      const lawnGeo = new THREE.CylinderGeometry(4.1, 4.1, 0.15, 24);
      lawnGeo.scale(1.78, 1, 0.92);
      const lawn = new THREE.Mesh(lawnGeo, this.mat(0x2B9348));
      lawn.position.y = 3.65;
      ship.add(lawn);

      const lion = new THREE.Group();
      lion.position.set(7.8, 3.6, 0);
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
      const mouth = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.32, 0.9, 16),
        this.mat(0x2B2D42, { metalness: 0.7 })
      );
      mouth.rotation.z = Math.PI / 2;
      mouth.position.set(0.95, -0.1, 0);
      lion.add(mouth);
      ship.add(lion);

      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.32, 11, 16), this.mat(0x6C462F));
      mast.position.set(0, 9.0, 0);
      ship.add(mast);

      const sail = new THREE.Mesh(new THREE.BoxGeometry(0.2, 5.2, 6.8), this.mat(0xFAF7F0));
      sail.position.set(0.3, 9.6, 0);
      ship.add(sail);

      return this.enableShadows(ship);
    }
  };

  // --------------------------------------------------------------------------
  // 3. HỆ THỐNG REWARD DOPAMINE & SÂN KHẤU TUYỆT CHIÊU 3D 9 SIÊU ANH HÙNG
  // --------------------------------------------------------------------------
  const HERO_CARDS = [
    {
      id: 'nika',
      clipId: 'hero_nika',
      emoji: '☀️',
      name: 'Luffy Gear 5 (Thần Mặt Trời Nika)',
      bounty: 'Truy nã: 3.000.000.000 Belly',
      move1Label: '⚡ Gear 5: Đấm Cao Su Khổng Lồ!',
      move2Label: '☀️ Nhảy Trống Giải Phóng Nika!',
      cheer: 'Luffy Gear 5, Thần Mặt Trời Nika! Tuyệt chiêu Cú Đấm Cao Su Khổng Lồ và Vũ Điệu Trống Giải Phóng!'
    },
    {
      id: 'zoro',
      clipId: 'hero_zoro',
      emoji: '⚔️',
      name: 'Kiếm Sĩ Zoro Tam Kiếm Phái',
      bounty: 'Truy nã: 1.111.000.000 Belly',
      move1Label: '⚔️ Tam Kiếm Phái: Quỷ Trảm Oni Giri!',
      move2Label: '🌪️ Bão Kiếm Lốc Xoáy Tatsumaki!',
      cheer: 'Kiếm sĩ Zoro Tam Kiếm Phái! Tuyệt chiêu Quỷ Trảm Oni Giri, ba thanh kiếm chém lốc xoáy!'
    },
    {
      id: 'pikachu',
      clipId: 'hero_pikachu',
      emoji: '⚡',
      name: 'Pikachu Siêu Điện 100.000 Vôn',
      bounty: 'Pokémon Huyền Thoại Hệ Điện',
      move1Label: '⚡ Phóng Điện 100.000 Vôn!',
      move2Label: '🔴 Đuôi Sắt & Cầu Pokéball!',
      cheer: 'Pikachu Tia Chớp! Tuyệt chiêu Phóng Điện Một Trăm Ngàn Vôn và Đuôi Sắt!'
    },
    {
      id: 'dino',
      clipId: 'hero_dino',
      emoji: '🦖',
      name: 'Khủng Long Bạo Chúa T-Rex',
      bounty: 'Chúa Tể Khủng Long Tiền Sử',
      move1Label: '🦖 Gầm Chúa Tể & Phun Cầu Lửa!',
      move2Label: '💥 Cú Quất Đuôi Rung Chuyển Đất!',
      cheer: 'Khủng Long Bạo Chúa T-Rex! Tuyệt chiêu Tiếng Gầm Chúa Tể và Phun Cầu Lửa!'
    },
    {
      id: 'mario',
      clipId: 'hero_mario',
      emoji: '🍄',
      name: 'Siêu Mario & Khối Gạch Vàng',
      bounty: 'Anh Hùng Vương Quốc Nấm',
      move1Label: '🍄 Nhảy Húc Khối Gạch Vàng [?]!',
      move2Label: '🔥 Ném Cầu Lửa Mario Fireball!',
      cheer: 'Siêu Mario Vương Quốc Nấm! Tuyệt chiêu Cú Nhảy Húc Khối Gạch Vàng lấy Xu và Ngôi Sao!'
    },
    {
      id: 'imu',
      clipId: 'hero_imu',
      emoji: '👑',
      name: 'Trùm Bí Ẩn Imu (Ngai Vàng)',
      bounty: 'Thợ Săn Phá Bẫy Số 0',
      move1Label: '👑 Mũi Tên Bóng Tối Ngai Vàng!',
      move2Label: '🌑 Triệu Hồi Hố Đen Số 0!',
      cheer: 'Trùm Bí Ẩn Imu! Tuyệt chiêu Mũi Tên Bóng Tối Ngai Vàng và Hố Đen Số Không!'
    },
    {
      id: 'sanji',
      clipId: 'hero_sanji',
      emoji: '🔥',
      name: 'Đầu Bếp Sanji Chân Lửa',
      bounty: 'Truy nã: 1.032.000.000 Belly',
      move1Label: '🔥 Diable Jambe: Cú Đá Chân Lửa!',
      move2Label: '🍖 Tung Đùi Thịt Siêu Đầu Bếp!',
      cheer: 'Đầu Bếp Sanji Chân Lửa! Tuyệt chiêu Cú Đá Chân Lửa Xoay Vòng Diable Jambe!'
    },
    {
      id: 'franky',
      clipId: 'hero_franky',
      emoji: '🤖',
      name: 'Đại Tướng Robot Franky',
      bounty: 'Siêu Kỹ Sư Tàu Thousand Sunny',
      move1Label: '🦾 SUPER! Tia Laser Radical Beam!',
      move2Label: '🤜 Cú Đấm Tên Lửa Strong Right!',
      cheer: 'Đại Tướng Rô-bốt Franky! Tuyệt chiêu Su-pơ Tia La-de Siêu Cấp và Cú Đấm Tên Lửa!'
    },
    {
      id: 'robot',
      clipId: 'hero_robot',
      emoji: '🌟',
      name: 'Rô-bốt Toán 1 (Sách Kết Nối)',
      bounty: 'Kiện Tướng Toán Học Lớp 1',
      move1Label: '🚀 Tên Lửa Phản Lực & Pháo Hoa!',
      move2Label: '🤖 Vũ Điệu Rô-bốt Kiện Tướng!',
      cheer: 'Rô-bốt Toán Lớp 1! Tuyệt chiêu Tên Lửa Phản Lực và Pháo Hoa Điểm Mười!'
    }
  ];

  const RewardManager = {
    stars: parseInt(localStorage.getItem('bg3d_stars') || '0', 10),
    coins: parseInt(localStorage.getItem('bg3d_coins') || '0', 10),
    unlocked: JSON.parse(localStorage.getItem('bg3d_heroes') || '["nika"]'),
    confettiParticles: [],
    confettiAnimId: null,
    popupTimer: null,

    // Bộ nhớ đệm ảnh 3D Portrait & Sân khấu 3D trực tiếp trong Rương Kho Báu
    portraitCache: {},
    selectedHeroId: 'nika',
    arenaRenderer: null,
    arenaScene: null,
    arenaCamera: null,
    arenaHeroGroup: null,
    arenaEffectsGroup: null,
    arenaPedestalRing: null,
    arenaAnimId: null,
    arenaClock: 0,
    arenaRotY: 0,
    arenaDragging: false,
    arenaLastX: 0,
    activeMove: { type: 0, timer: 0, duration: 2.1 },

    init() {
      document.querySelectorAll('button').forEach((btn) => {
        const onclickAttr = btn.getAttribute('onclick') || '';
        if (onclickAttr.includes('tracer.open') || onclickAttr.includes('openTrophyRoom')) {
          btn.className = 'tool-btn reward-pill-btn';
          btn.setAttribute('onclick', 'window.BG3D.reward.openTrophyModal()');
          btn.id = 'topbar-reward-btn';
        }
      });
      this.updateTopbarPill();
    },

    getRankName() {
      if (this.stars >= 15) return '👑 Vua Hải Tặc Toán Học';
      if (this.stars >= 9)  return '🔥 Tứ Hoàng Biển Cả';
      if (this.stars >= 4)  return '⚡ Siêu Tân Tinh';
      return '🏴‍☠️ Tân Binh Hải Tặc';
    },

    updateTopbarPill() {
      const html = `🏆 Kho Báu: ⭐${this.stars} · 🪙${this.coins} (${this.unlocked.length}/${HERO_CARDS.length})`;
      document.querySelectorAll('.reward-pill-btn, .reward-trophy-btn').forEach((b) => {
        b.classList.add('reward-pill-btn');
        b.innerHTML = html;
      });
    },

    ensureArenaEngine() {
      if (this.arenaRenderer) return;
      this.arenaScene = new THREE.Scene();
      this.arenaCamera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
      this.arenaRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      this.arenaRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      const hemi = new THREE.HemisphereLight(0xFFFDF8, 0x1E293B, 0.95);
      hemi.position.set(0, 20, 0);
      this.arenaScene.add(hemi);

      const dir = new THREE.DirectionalLight(0xFFF3D1, 1.25);
      dir.position.set(8, 14, 10);
      this.arenaScene.add(dir);

      const rim = new THREE.DirectionalLight(0x4CC9F0, 0.65);
      rim.position.set(-8, 6, -8);
      this.arenaScene.add(rim);

      // Bệ đứng Đấu Trường Vàng 3D
      const ped = new THREE.Mesh(
        new THREE.CylinderGeometry(1.75, 2.05, 0.32, 32),
        Models.mat(0x1E293B, { metalness: 0.35, roughness: 0.3 })
      );
      ped.position.y = -0.16;
      this.arenaScene.add(ped);

      this.arenaPedestalRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.82, 0.08, 12, 36),
        Models.mat(0xFFD166, { emissive: 0xFFB703, emissiveIntensity: 0.55 })
      );
      this.arenaPedestalRing.rotation.x = Math.PI / 2;
      this.arenaPedestalRing.position.y = 0.02;
      this.arenaScene.add(this.arenaPedestalRing);

      this.arenaHeroGroup = new THREE.Group();
      this.arenaEffectsGroup = new THREE.Group();
      this.arenaScene.add(this.arenaHeroGroup);
      this.arenaScene.add(this.arenaEffectsGroup);
    },

    // Sinh ảnh chân dung 3D thật (WebGL Snapshot) cho từng thẻ bài Siêu Anh Hùng
    getHeroPortraitDataURL(heroId) {
      if (this.portraitCache[heroId]) return this.portraitCache[heroId];
      try {
        this.ensureArenaEngine();
        while (this.arenaHeroGroup.children.length > 0) {
          this.arenaHeroGroup.remove(this.arenaHeroGroup.children[0]);
        }
        while (this.arenaEffectsGroup.children.length > 0) {
          this.arenaEffectsGroup.remove(this.arenaEffectsGroup.children[0]);
        }
        const ch = Models.createCharacter(heroId);
        ch.rotation.y = 0.28;
        // Tạo tư thế chụp ảnh thẻ 3D sống động
        const p = ch.userData.parts || {};
        if (heroId === 'zoro' && p.armR && p.armL) {
          p.armR.rotation.x = -0.85;
          p.armL.rotation.x = -0.65;
        } else if (heroId === 'nika' && p.armR && p.fistR) {
          p.armR.rotation.x = -1.1;
          p.fistR.scale.setScalar(1.85);
        } else if (heroId === 'franky' && p.armL && p.armR) {
          p.armL.rotation.z = 2.35;
          p.armR.rotation.z = -2.35;
        } else if (heroId === 'sanji' && p.legR) {
          p.legR.rotation.x = -0.75;
        } else if (heroId === 'dino' && p.jaw) {
          p.jaw.rotation.x = 0.35;
        }
        this.arenaHeroGroup.add(ch);

        this.arenaRenderer.setSize(200, 200);
        this.arenaCamera.aspect = 1;
        this.arenaCamera.updateProjectionMatrix();
        this.arenaCamera.position.set(0.5, 2.25, 5.6);
        this.arenaCamera.lookAt(0, 1.65, 0);
        this.arenaRenderer.render(this.arenaScene, this.arenaCamera);
        const url = this.arenaRenderer.domElement.toDataURL('image/png');
        this.portraitCache[heroId] = url;
        return url;
      } catch (e) {
        return '';
      }
    },

    ensureAllPortraits() {
      HERO_CARDS.forEach((h) => this.getHeroPortraitDataURL(h.id));
    },

    celebrate(customTitle) {
      this.stars += 1;
      this.coins += 100;

      let newlyUnlockedHero = null;
      const lockedList = HERO_CARDS.filter((h) => !this.unlocked.includes(h.id));
      if (lockedList.length > 0) {
        newlyUnlockedHero = lockedList[0];
        this.unlocked.push(newlyUnlockedHero.id);
      } else {
        newlyUnlockedHero = HERO_CARDS[this.stars % HERO_CARDS.length];
      }
      this.selectedHeroId = newlyUnlockedHero.id;

      localStorage.setItem('bg3d_stars', String(this.stars));
      localStorage.setItem('bg3d_coins', String(this.coins));
      localStorage.setItem('bg3d_heroes', JSON.stringify(this.unlocked));

      this.updateTopbarPill();
      this.launchConfetti();
      this.showRewardPopup(newlyUnlockedHero, lockedList.length > 0, customTitle);
      Telemetry.send('reward_celebrate', { stars: this.stars, coins: this.coins, unlocked: this.unlocked.length });
    },

    launchConfetti() {
      let cvs = document.getElementById('bg3d-confetti-canvas');
      if (!cvs) {
        cvs = document.createElement('canvas');
        cvs.id = 'bg3d-confetti-canvas';
        document.body.appendChild(cvs);
      }
      cvs.width = window.innerWidth;
      cvs.height = window.innerHeight;
      const ctx = cvs.getContext('2d');

      const colors = ['#FFD166', '#FF2A54', '#18864B', '#4CC9F0', '#FF9F1C', '#A3F7BF', '#E5DBFF'];
      for (let i = 0; i < 85; i++) {
        const angle = (Math.random() * Math.PI) + Math.PI;
        const speed = 7 + Math.random() * 14;
        this.confettiParticles.push({
          x: cvs.width * (0.25 + Math.random() * 0.5),
          y: cvs.height * 0.55,
          vx: Math.cos(angle) * speed * (Math.random() < 0.5 ? -1 : 1),
          vy: -Math.abs(Math.sin(angle) * speed) - 4,
          size: 8 + Math.random() * 10,
          color: colors[i % colors.length],
          rot: Math.random() * 6.28,
          vrot: (Math.random() - 0.5) * 0.25,
          life: 1.0
        });
      }

      if (this.confettiAnimId) cancelAnimationFrame(this.confettiAnimId);
      const step = () => {
        ctx.clearRect(0, 0, cvs.width, cvs.height);
        this.confettiParticles = this.confettiParticles.filter((p) => p.life > 0.02 && p.y < cvs.height + 40);
        this.confettiParticles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.42;
          p.rot += p.vrot;
          p.life -= 0.011;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
          ctx.restore();
        });
        if (this.confettiParticles.length > 0) {
          this.confettiAnimId = requestAnimationFrame(step);
        } else {
          ctx.clearRect(0, 0, cvs.width, cvs.height);
        }
      };
      step();
    },

    showRewardPopup(hero, isNewUnlock, customTitle) {
      let pop = document.getElementById('bg3d-reward-popup');
      if (!pop) {
        pop = document.createElement('div');
        pop.id = 'bg3d-reward-popup';
        pop.className = 'reward-popup';
        document.body.appendChild(pop);
      }

      const portraitUrl = this.getHeroPortraitDataURL(hero.id);

      pop.innerHTML = `
        <div class="reward-stars-row">⭐⭐⭐</div>
        <div class="reward-title">${customTitle || 'CHIẾN THẮNG SIÊU ĐỈNH!'}</div>
        <div class="reward-gain-pills">
          <span class="reward-gain-pill">+1 ⭐ (Tổng: ${this.stars} ⭐)</span>
          <span class="reward-gain-pill">+100 🪙 (Tổng: ${this.coins} 🪙)</span>
        </div>
        <div class="reward-hero-unlock" style="cursor:pointer;" onclick="window.BG3D.reward.closePopup(); window.BG3D.reward.openTrophyModal('${hero.id}');">
          <div style="font-size:13px;font-weight:900;color:#FFE066;text-transform:uppercase;margin-bottom:3px;">
            ${isNewUnlock ? '🎁 MỞ KHÓA THẺ ANH HÙNG 3D MỚI!' : '⚡ SIÊU ANH HÙNG 3D CHÚC MỪNG CON!'}
          </div>
          ${portraitUrl ? `<img class="reward-hero-3d-img" src="${portraitUrl}" alt="${hero.name}" />` : `<div class="hero-emoji">${hero.emoji}</div>`}
          <div class="hero-name">${AliasManager.format(hero.name)}</div>
          <div class="hero-bounty">${hero.move1Label}</div>
        </div>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <button class="btn-3d orange-btn" style="font-size:16px;min-height:46px;padding:8px 18px;" onclick="window.BG3D.reward.closePopup(); window.BG3D.reward.openTrophyModal('${hero.id}');">
            ⚡ Xem Tuyệt Chiêu 3D (${this.unlocked.length}/9)
          </button>
          <button class="btn-3d" style="font-size:15px;min-height:46px;" onclick="window.BG3D.reward.closePopup()">
            🚀 Chơi tiếp
          </button>
        </div>
      `;

      pop.classList.add('visible');
      if (this.popupTimer) clearTimeout(this.popupTimer);
      this.popupTimer = setTimeout(() => {
        pop.classList.remove('visible');
      }, 5500);
    },

    closePopup() {
      const pop = document.getElementById('bg3d-reward-popup');
      if (pop) pop.classList.remove('visible');
      if (this.popupTimer) clearTimeout(this.popupTimer);
    },

    openTrophyModal(focusHeroId) {
      this.closePopup();
      this.ensureAllPortraits();

      if (focusHeroId && this.unlocked.includes(focusHeroId)) {
        this.selectedHeroId = focusHeroId;
      } else if (!this.unlocked.includes(this.selectedHeroId)) {
        this.selectedHeroId = this.unlocked[this.unlocked.length - 1] || 'nika';
      }

      let modal = document.getElementById('bg3d-trophy-modal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'bg3d-trophy-modal';
        modal.className = 'trophy-modal';
        modal.addEventListener('pointerdown', (e) => {
          if (e.target === modal) this.closeTrophyModal();
        });
        document.body.appendChild(modal);
      }

      const activeHero = HERO_CARDS.find((h) => h.id === this.selectedHeroId) || HERO_CARDS[0];

      const cardsHtml = HERO_CARDS.map((h) => {
        const isUnlocked = this.unlocked.includes(h.id);
        const isSelected = h.id === this.selectedHeroId;
        const thumbUrl = this.getHeroPortraitDataURL(h.id);
        return `
          <div id="hero-card-${h.id}" class="hero-card-item ${isUnlocked ? 'unlocked' : 'locked'} ${isSelected ? 'selected-hero' : ''}" onclick="window.BG3D.reward.selectHero('${h.id}')">
            ${thumbUrl
              ? `<img class="hero-card-3d-thumb" src="${thumbUrl}" alt="${h.name}" />`
              : `<div style="font-size:32px;">${isUnlocked ? h.emoji : '🔒'}</div>`
            }
            <div style="font-size:14px;font-weight:900;color:${isUnlocked ? '#FFE066' : '#94A3B8'};line-height:1.2;">
              ${isUnlocked ? AliasManager.format(h.name) : '🔒 Giải thêm toán để mở!'}
            </div>
            <div class="hero-card-move-pill">
              ${isUnlocked ? h.move1Label : '??? Tuyệt Chiêu 3D'}
            </div>
          </div>
        `;
      }).join('');

      modal.innerHTML = `
        <div class="trophy-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <div>
              <h3 style="font-size:20px;font-weight:900;color:#FFE066;">🏆 Rương Kho Báu & Sân Khấu Tuyệt Chiêu 3D (9 Siêu Anh Hùng)</h3>
              <div style="font-size:14.5px;font-weight:800;color:#8CE0B0;margin-top:2px;">
                ${this.getRankName()} · ⭐ ${this.stars} Sao · 🪙 ${this.coins} Xu Vàng · Đã mở: ${this.unlocked.length}/${HERO_CARDS.length} Thẻ 3D
              </div>
            </div>
            <button class="tracer-close-big" onclick="window.BG3D.reward.closeTrophyModal()">✖ ĐÓNG</button>
          </div>

          <div class="trophy-showcase-layout">
            <!-- Cột Trái: Sân Khấu Biểu Diễn Nhân Vật 3D Trực Tiếp -->
            <div class="trophy-3d-arena-box">
              <div id="trophy-3d-canvas-wrap">
                <div class="arena-hero-badge">
                  <span id="arena-hero-name" class="arena-hero-tag">${AliasManager.format(activeHero.name)}</span>
                  <span class="arena-hero-tag">🔄 Vuốt xoay 3D</span>
                </div>
              </div>
              <div id="arena-move-banner" class="arena-move-banner">
                ✨ Chạm vào nhân vật 3D hoặc bấm nút Tuyệt Chiêu!
              </div>
              <div class="arena-move-btns">
                <button id="arena-btn-move1" class="arena-move-btn" onclick="window.BG3D.reward.triggerHeroMove(1)">
                  ${activeHero.move1Label}
                </button>
                <button id="arena-btn-move2" class="arena-move-btn alt-move" onclick="window.BG3D.reward.triggerHeroMove(2)">
                  ${activeHero.move2Label}
                </button>
              </div>
            </div>

            <!-- Cột Phải: Bộ Sưu Tập 9 Thẻ Bài 3D -->
            <div class="hero-collection-grid">
              ${cardsHtml}
            </div>
          </div>
        </div>
      `;

      modal.classList.add('visible');
      this.mountLiveArenaCanvas();
      this.loadHeroOnStage(this.selectedHeroId, true);
    },

    mountLiveArenaCanvas() {
      this.ensureArenaEngine();
      const wrap = document.getElementById('trophy-3d-canvas-wrap');
      if (!wrap) return;
      const dom = this.arenaRenderer.domElement;
      if (dom.parentElement !== wrap) {
        wrap.appendChild(dom);
      }
      const w = Math.max(280, wrap.clientWidth || 350);
      const h = Math.max(220, wrap.clientHeight || 255);
      this.arenaRenderer.setSize(w, h);
      this.arenaCamera.aspect = w / h;
      this.arenaCamera.updateProjectionMatrix();
      this.arenaCamera.position.set(0, 2.35, 6.4);
      this.arenaCamera.lookAt(0, 1.55, 0);

      if (!dom.dataset.boundTouch) {
        dom.dataset.boundTouch = '1';
        let downX = 0;
        let downY = 0;
        dom.addEventListener('pointerdown', (e) => {
          this.arenaDragging = true;
          this.arenaLastX = e.clientX;
          downX = e.clientX;
          downY = e.clientY;
        });
        window.addEventListener('pointermove', (e) => {
          if (!this.arenaDragging) return;
          const dx = e.clientX - this.arenaLastX;
          this.arenaLastX = e.clientX;
          this.arenaRotY += dx * 0.014;
        });
        window.addEventListener('pointerup', (e) => {
          if (!this.arenaDragging) return;
          this.arenaDragging = false;
          if (Math.hypot(e.clientX - downX, e.clientY - downY) < 12) {
            this.triggerHeroMove(this.activeMove.type === 1 ? 2 : 1);
          }
        });
      }

      if (this.arenaAnimId) cancelAnimationFrame(this.arenaAnimId);
      let lastT = performance.now();
      const loop = (now) => {
        const modal = document.getElementById('bg3d-trophy-modal');
        if (!modal || !modal.classList.contains('visible')) return;
        this.arenaAnimId = requestAnimationFrame(loop);
        const dt = Math.min(0.05, (now - lastT) / 1000);
        lastT = now;
        this.updateArenaAnimation(dt);
        this.arenaRenderer.render(this.arenaScene, this.arenaCamera);
      };
      this.arenaAnimId = requestAnimationFrame(loop);
    },

    loadHeroOnStage(heroId, autoAttack = true) {
      this.selectedHeroId = heroId;
      while (this.arenaHeroGroup.children.length > 0) {
        this.arenaHeroGroup.remove(this.arenaHeroGroup.children[0]);
      }
      while (this.arenaEffectsGroup.children.length > 0) {
        this.arenaEffectsGroup.remove(this.arenaEffectsGroup.children[0]);
      }
      const ch = Models.createCharacter(heroId);
      this.arenaHeroGroup.add(ch);
      this.arenaHeroGroup.position.set(0, 0, 0);
      this.arenaHeroGroup.rotation.set(0, 0, 0);
      this.arenaRotY = 0;

      const h = HERO_CARDS.find((x) => x.id === heroId) || HERO_CARDS[0];
      const nameEl = document.getElementById('arena-hero-name');
      const b1 = document.getElementById('arena-btn-move1');
      const b2 = document.getElementById('arena-btn-move2');
      if (nameEl) nameEl.textContent = AliasManager.format(h.name);
      if (b1) b1.innerHTML = h.move1Label;
      if (b2) b2.innerHTML = h.move2Label;

      document.querySelectorAll('.hero-card-item').forEach((el) => {
        el.classList.toggle('selected-hero', el.id === `hero-card-${heroId}`);
      });

      if (autoAttack) {
        this.triggerHeroMove(1, true);
      }
    },

    selectHero(heroId) {
      if (!this.unlocked.includes(heroId)) {
        SFX.playBreakAlarm();
        Voice.speak('Thẻ siêu anh hùng 3D này đang khóa. Con hãy giải thêm câu hỏi toán để mở khóa nhé!', null, null, true);
        return;
      }
      this.loadHeroOnStage(heroId, true);
    },

    // Kích hoạt Tuyệt Chiêu 3D (Cử động tay chân/vũ khí + Hiệu ứng 3D + Âm thanh chiến đấu + Giọng hô)
    triggerHeroMove(moveIdx = 1, speakVoice = true) {
      const heroId = this.selectedHeroId;
      const h = HERO_CARDS.find((x) => x.id === heroId) || HERO_CARDS[0];
      this.activeMove = { type: moveIdx, timer: 0, duration: 2.2 };

      // Xóa hiệu ứng cũ và sinh vật thể kỹ năng 3D đặc trưng
      while (this.arenaEffectsGroup.children.length > 0) {
        this.arenaEffectsGroup.remove(this.arenaEffectsGroup.children[0]);
      }
      this.spawnMove3DEffects(heroId, moveIdx);

      const banner = document.getElementById('arena-move-banner');
      if (banner) {
        banner.textContent = moveIdx === 1 ? h.move1Label : h.move2Label;
      }

      SFX.playHeroMove(heroId, moveIdx);
      if (speakVoice) {
        Voice.speak(h.cheer, h.clipId, null, true);
      }
    },

    spawnMove3DEffects(heroId, moveIdx) {
      const g = this.arenaEffectsGroup;
      if (heroId === 'zoro') {
        // 3 vệt kiếm khí Tam Kiếm Phái màu xanh ngọc phát sáng bay về phía trước!
        const slashMat = Models.mat(0x38B000, { emissive: 0x52B788, emissiveIntensity: 0.95 });
        [-0.45, 0, 0.45].forEach((ang, i) => {
          const arc = new THREE.Mesh(
            new THREE.TorusGeometry(1.15 + i * 0.25, 0.08, 10, 28, Math.PI * 1.15),
            slashMat
          );
          arc.position.set(0, 1.45, 0.6);
          arc.rotation.z = ang + (moveIdx === 2 ? Math.PI / 2 : 0.35);
          arc.userData.effectRole = 'slash_wave';
          arc.userData.idx = i;
          g.add(arc);
        });
      } else if (heroId === 'nika') {
        // Tia chớp Haki Bá Vương đỏ-đen & Vòng Mặt Trời Nika
        const hakiMat = Models.mat(0xFF1E42, { emissive: 0xFF1E42, emissiveIntensity: 0.95 });
        for (let i = 0; i < 6; i++) {
          const bolt = new THREE.Mesh(new THREE.ConeGeometry(0.11, 1.45, 6), hakiMat);
          bolt.position.set(Math.cos(i * 1.05) * 1.2, 1.6 + (i % 2) * 0.5, 0.8);
          bolt.rotation.z = i * 1.05;
          bolt.userData.effectRole = 'haki_bolt';
          g.add(bolt);
        }
        const sunRing = new THREE.Mesh(
          new THREE.TorusGeometry(1.45, 0.12, 12, 32),
          Models.mat(0xFFD166, { emissive: 0xFFB703, emissiveIntensity: 0.85 })
        );
        sunRing.position.set(0, 1.8, -0.3);
        sunRing.userData.effectRole = 'sun_ring';
        g.add(sunRing);
      } else if (heroId === 'sanji') {
        // Bão lửa Diable Jambe hoặc 3 chiếc đùi thịt bay quanh
        if (moveIdx === 1) {
          const fireMat = Models.mat(0xFF6B00, { emissive: 0xFF2A00, emissiveIntensity: 0.9 });
          for (let i = 0; i < 7; i++) {
            const fb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 12), fireMat);
            fb.position.set(Math.cos(i) * 0.9, 0.8 + i * 0.25, Math.sin(i) * 0.9);
            fb.userData.effectRole = 'fire_orb';
            fb.userData.idx = i;
            g.add(fb);
          }
        } else {
          for (let i = 0; i < 3; i++) {
            const meat = Models.createMeatBone(0.65);
            meat.userData.effectRole = 'orbit_item';
            meat.userData.idx = i;
            g.add(meat);
          }
        }
      } else if (heroId === 'franky') {
        // Tia Laser Radical Beam siêu cấp bắn thẳng về phía trước + Ngôi sao SUPER!
        const beam = new THREE.Mesh(
          new THREE.CylinderGeometry(0.28, 0.45, 4.5, 16),
          Models.mat(0x4CC9F0, { emissive: 0x00F5D4, emissiveIntensity: 0.95, transparent: true, opacity: 0.88 })
        );
        beam.rotation.x = Math.PI / 2;
        beam.position.set(0, 1.55, 2.4);
        beam.userData.effectRole = 'laser_beam';
        g.add(beam);
      } else if (heroId === 'pikachu') {
        // 6 Tia sét 100.000 Vôn màu vàng rực + Quả cầu Pokéball
        const boltMat = Models.mat(0xFFE066, { emissive: 0xFFD60A, emissiveIntensity: 0.95 });
        for (let i = 0; i < 6; i++) {
          const bolt = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.7, 0.16), boltMat);
          bolt.position.set(Math.cos(i * 1.04) * 1.25, 1.5, Math.sin(i * 1.04) * 1.25);
          bolt.rotation.z = (i % 2 === 0 ? 0.35 : -0.35);
          bolt.userData.effectRole = 'thunder_bolt';
          bolt.userData.idx = i;
          g.add(bolt);
        }
        if (moveIdx === 2) {
          const ball = Models.createPokeball(0.65);
          ball.position.set(0, 2.3, 1.1);
          ball.userData.effectRole = 'orbit_item';
          ball.userData.idx = 0;
          g.add(ball);
        }
      } else if (heroId === 'dino') {
        // 5 Quả cầu lửa phun ra từ miệng Khủng Long T-Rex + Sóng chấn động dưới đất
        const fireMat = Models.mat(0xFF5400, { emissive: 0xFF0000, emissiveIntensity: 0.9 });
        for (let i = 0; i < 5; i++) {
          const fb = new THREE.Mesh(new THREE.SphereGeometry(0.26 + i * 0.05, 12, 12), fireMat);
          fb.position.set(0, 2.1, 0.9 + i * 0.55);
          fb.userData.effectRole = 'dino_fire';
          fb.userData.idx = i;
          g.add(fb);
        }
      } else if (heroId === 'mario') {
        // Khối gạch dấu hỏi [?] ở trên đầu Mario + 4 Đồng Xu Vàng bật tung ra!
        const qBlock = Models.createQuestionBlock(0.75);
        qBlock.position.set(0, 3.35, 0);
        qBlock.userData.effectRole = 'mario_block';
        g.add(qBlock);

        const coinMat = Models.mat(0xFFD166, { metalness: 0.75, roughness: 0.15, emissive: 0xFFB703, emissiveIntensity: 0.45 });
        for (let i = 0; i < 4; i++) {
          const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.09, 18), coinMat);
          coin.rotation.x = Math.PI / 2;
          coin.position.set((i - 1.5) * 0.65, 3.6, 0.3);
          coin.userData.effectRole = 'mario_coin';
          coin.userData.idx = i;
          g.add(coin);
        }
      } else if (heroId === 'imu') {
        // 4 Mũi tên bóng tối đỏ-đen & Vòng xoáy số 0
        const darkMat = Models.mat(0x12131A, { emissive: 0xFF1E42, emissiveIntensity: 0.75 });
        for (let i = 0; i < 4; i++) {
          const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.5, 8), darkMat);
          arrow.rotation.x = Math.PI / 2;
          arrow.position.set((i - 1.5) * 0.85, 1.85, 0.8);
          arrow.userData.effectRole = 'shadow_arrow';
          arrow.userData.idx = i;
          g.add(arrow);
        }
      } else {
        // Rô-bốt Toán 1: Luồng lửa phản lực dưới giày + Vòng hào quang sao vàng
        const jetMat = Models.mat(0x4CC9F0, { emissive: 0x00F5D4, emissiveIntensity: 0.9 });
        [-0.26, 0.26].forEach((jx) => {
          const flame = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.85, 12), jetMat);
          flame.rotation.x = Math.PI;
          flame.position.set(jx, 0.1, 0);
          flame.userData.effectRole = 'robot_jet';
          g.add(flame);
        });
      }
    },

    updateArenaAnimation(dt) {
      this.arenaClock += dt;
      const t = this.arenaClock;
      const heroId = this.selectedHeroId;
      const ch = this.arenaHeroGroup.children[0];
      if (!ch) return;
      const p = ch.userData.parts || {};

      if (this.arenaPedestalRing) {
        this.arenaPedestalRing.rotation.z = t * 1.5;
      }

      // Reset nhẹ tư thế cơ bản trước khi áp dụng chuyển động tuyệt chiêu
      ch.position.set(0, Math.abs(Math.sin(t * 3.2)) * 0.08, 0);
      ch.rotation.set(0, this.arenaRotY + Math.sin(t * 0.9) * 0.18, 0);
      if (p.armL) { p.armL.rotation.set(0, 0, 0.28); p.armL.scale.set(1, 1, 1); p.armL.position.set(-0.7, 1.5, 0); }
      if (p.armR) { p.armR.rotation.set(0, 0, -0.28); p.armR.scale.set(1, 1, 1); p.armR.position.set(0.7, 1.5, 0); }
      if (p.legL) { p.legL.rotation.set(0, 0, 0); }
      if (p.legR) { p.legR.rotation.set(0, 0, 0); }
      if (p.fistR) { p.fistR.scale.set(1, 1, 1); }
      if (p.jaw)   { p.jaw.rotation.x = 0; }

      if (this.activeMove.type > 0) {
        this.activeMove.timer += dt;
        const prog = Math.min(1, this.activeMove.timer / this.activeMove.duration);
        const pulse = Math.sin(prog * Math.PI);
        const mType = this.activeMove.type;

        if (heroId === 'nika') {
          if (mType === 1) {
            // GEAR 5: Cánh tay phải kéo dài cao su 3.8 lần về phía trước + Nắm đấm phóng đại khổng lồ!
            const punchWave = Math.max(0, Math.sin(prog * Math.PI * 2));
            if (p.armR) {
              p.armR.rotation.x = -Math.PI / 2;
              p.armR.scale.y = 1 + punchWave * 3.4;
              p.armR.position.z = punchWave * 1.15;
            }
            if (p.fistR) {
              p.fistR.scale.setScalar(1 + punchWave * 2.8);
            }
            ch.position.y = punchWave * 0.45;
          } else {
            // Vũ Điệu Trống Giải Phóng Nika: Nhảy cao trên không trung, vung 2 tay & đá 2 chân theo nhịp trống
            ch.position.y = Math.abs(Math.sin(prog * Math.PI * 5)) * 1.1;
            ch.rotation.z = Math.sin(prog * Math.PI * 6) * 0.22;
            if (p.armL) p.armL.rotation.z = 2.4 + Math.sin(t * 16) * 0.4;
            if (p.armR) p.armR.rotation.z = -2.4 - Math.sin(t * 16) * 0.4;
            if (p.legL) p.legL.rotation.x = Math.sin(t * 16) * 0.7;
            if (p.legR) p.legR.rotation.x = -Math.sin(t * 16) * 0.7;
          }
        } else if (heroId === 'zoro') {
          if (mType === 1) {
            // TAM KIẾM PHÁI ONI GIRI: Bắt chéo 2 kiếm trước ngực (0..0.35), rồi vung chém cực mạnh ra 2 bên!
            if (prog < 0.35) {
              if (p.armL) { p.armL.rotation.x = -1.2; p.armL.rotation.z = -0.75; }
              if (p.armR) { p.armR.rotation.x = -1.2; p.armR.rotation.z = 0.75; }
              ch.position.z = -0.3;
            } else {
              if (p.armL) { p.armL.rotation.x = -1.45; p.armL.rotation.z = 1.15; }
              if (p.armR) { p.armR.rotation.x = -1.45; p.armR.rotation.z = -1.15; }
              ch.position.z = 0.55 * (1 - prog);
            }
          } else {
            // BÃO KIẾM TATSUMAKI: Giang ngang 2 thanh kiếm + kiếm ở miệng xoay tít 1080 độ!
            if (p.armL) { p.armL.rotation.z = 1.5; p.armL.rotation.x = -1.2; }
            if (p.armR) { p.armR.rotation.z = -1.5; p.armR.rotation.x = -1.2; }
            ch.rotation.y = this.arenaRotY + prog * Math.PI * 6;
            ch.position.y = pulse * 0.65;
          }
        } else if (heroId === 'sanji') {
          // DIABLE JAMBE: Xoay người trên không đá tung chân lửa!
          ch.position.y = pulse * 0.85;
          ch.rotation.y = this.arenaRotY + prog * Math.PI * 4;
          if (p.legR) {
            p.legR.rotation.x = -1.35 * pulse;
            p.legR.rotation.z = -0.45 * pulse;
          }
        } else if (heroId === 'franky') {
          if (prog < 0.42) {
            // Tư thế dập 2 cánh tay sắt lên đỉnh đầu hô "SUUU-PER!"
            if (p.armL) p.armL.rotation.z = 2.55;
            if (p.armR) p.armR.rotation.z = -2.55;
          } else {
            // Đưa 2 tay sắt về phía trước bắn Tia Laser Radical Beam!
            if (p.armL) { p.armL.rotation.x = -1.55; p.armL.rotation.z = -0.2; }
            if (p.armR) { p.armR.rotation.x = -1.55; p.armR.rotation.z = 0.2; }
          }
        } else if (heroId === 'pikachu') {
          // Pikachu bật nhảy lộn vòng phóng điện 100.000 Vôn
          ch.position.y = Math.abs(Math.sin(prog * Math.PI * 3)) * 1.15;
          if (mType === 2) {
            ch.rotation.x = prog * Math.PI * 2;
          } else {
            ch.rotation.y = this.arenaRotY + Math.sin(t * 24) * 0.25;
          }
        } else if (heroId === 'dino') {
          // Khủng Long T-Rex dậm chân, ngửa đầu há to hàm răng nanh gầm & phun lửa!
          if (p.jaw) p.jaw.rotation.x = 0.48 * pulse;
          if (p.head) p.head.rotation.x = -0.22 * pulse;
          if (mType === 2) {
            ch.rotation.y = this.arenaRotY + prog * Math.PI * 4;
          } else {
            ch.position.z = pulse * 0.35;
          }
        } else if (heroId === 'mario') {
          // Mario bật nhảy Super Jump giơ nắm đấm phải húc tung Khối Gạch Vàng [?]!
          const jumpH = Math.abs(Math.sin(prog * Math.PI * 2)) * 1.15;
          ch.position.y = jumpH;
          if (p.armR) p.armR.rotation.z = -2.75;
          if (p.legL) p.legL.rotation.x = -0.45;
          if (p.legR) p.legR.rotation.x = 0.55;
        } else if (heroId === 'imu') {
          // Trùm Imu bay lơ lửng triệu hồi Mũi tên bóng tối
          ch.position.y = pulse * 0.75;
        } else {
          // Rô-bốt Toán 1 bay lên bằng tên lửa phản lực
          ch.position.y = pulse * 1.05;
          ch.rotation.y = this.arenaRotY + prog * Math.PI * 2;
          if (p.armL) p.armL.rotation.z = 2.2 * pulse;
          if (p.armR) p.armR.rotation.z = -2.2 * pulse;
        }

        // Cập nhật chuyển động cho các hiệu ứng 3D đi kèm
        this.arenaEffectsGroup.children.forEach((ef) => {
          const role = ef.userData.effectRole;
          const idx = ef.userData.idx || 0;
          if (role === 'slash_wave') {
            if (mType === 1) {
              ef.position.z = 0.5 + prog * 3.2;
              ef.scale.setScalar(1 + prog * 0.65);
            } else {
              ef.rotation.y = t * 12 + idx;
              ef.position.y = 0.6 + idx * 0.75 + Math.sin(t * 10) * 0.2;
            }
          } else if (role === 'haki_bolt' || role === 'thunder_bolt') {
            ef.rotation.y = t * 10 + idx;
            ef.scale.y = 0.7 + Math.abs(Math.sin(t * 25 + idx)) * 0.9;
          } else if (role === 'sun_ring') {
            ef.rotation.z = t * 4;
            ef.scale.setScalar(1 + pulse * 0.35);
          } else if (role === 'fire_orb') {
            const a = t * 9 + idx * 0.9;
            ef.position.set(Math.cos(a) * 1.2, 0.7 + idx * 0.28, Math.sin(a) * 1.2);
          } else if (role === 'orbit_item') {
            const a = t * 6 + idx * 2.1;
            ef.position.set(Math.cos(a) * 1.45, 1.5 + Math.sin(t * 8 + idx) * 0.3, Math.sin(a) * 1.45);
            ef.rotation.y = t * 5;
          } else if (role === 'laser_beam') {
            ef.visible = prog >= 0.4;
            ef.scale.x = 0.7 + Math.sin(t * 30) * 0.3;
            ef.scale.z = 0.7 + Math.cos(t * 30) * 0.3;
          } else if (role === 'dino_fire') {
            const cycle = (prog * 2.2 + idx * 0.18) % 1;
            ef.position.z = 0.8 + cycle * 2.8;
            ef.position.y = 2.05 - cycle * 0.45;
            ef.scale.setScalar(0.6 + cycle * 0.9);
          } else if (role === 'mario_block') {
            const bump = Math.max(0, Math.sin(prog * Math.PI * 2));
            ef.position.y = 3.35 + bump * 0.35;
            ef.rotation.y = t * 2.5;
          } else if (role === 'mario_coin') {
            ef.position.y = 3.4 + pulse * (0.9 + idx * 0.18);
            ef.rotation.z = t * 10 + idx;
          } else if (role === 'shadow_arrow') {
            ef.position.z = 0.5 + prog * 2.8;
          } else if (role === 'robot_jet') {
            ef.position.y = ch.position.y - 0.25;
            ef.scale.y = 0.8 + Math.sin(t * 28) * 0.35;
          }
        });

        if (this.activeMove.timer >= this.activeMove.duration) {
          this.activeMove.type = 0;
          while (this.arenaEffectsGroup.children.length > 0) {
            this.arenaEffectsGroup.remove(this.arenaEffectsGroup.children[0]);
          }
        }
      }
    },

    closeTrophyModal() {
      const modal = document.getElementById('bg3d-trophy-modal');
      if (modal) modal.classList.remove('visible');
      if (this.arenaAnimId) {
        cancelAnimationFrame(this.arenaAnimId);
        this.arenaAnimId = null;
      }
    },

    speakHero(heroId) {
      this.selectHero(heroId);
    },

    openTrophyRoom(heroId) {
      this.openTrophyModal(heroId);
    },

    open(heroId) {
      this.openTrophyModal(heroId);
    }
  };

  // --------------------------------------------------------------------------
  // 3B. QUẢN LÝ THU NHỎ TOÀN BỘ (MINI-HUD MODE) & TELEMETRY TỪ IPAD SAFARI
  // --------------------------------------------------------------------------
  const Telemetry = {
    send(event, detail = {}) {
      try {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        let coveredArea = 0;
        ['.hud-topbar', '.hud-step-card', '.hud-right-panel', '.hub-drawer', '.hero-banner-left'].forEach((sel) => {
          const el = document.querySelector(sel);
          if (el && !el.classList.contains('collapsed')) {
            const r = el.getBoundingClientRect();
            if (r.width > 0 && r.height > 0) {
              coveredArea += Math.min(vw, r.width) * Math.min(vh, r.height);
            }
          }
        });
        const totalArea = Math.max(1, vw * vh);
        const free3DRatio = Math.max(0, Math.min(100, Math.round((1 - coveredArea / totalArea) * 100)));
        fetch('/api/ipad-telemetry', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            event,
            page: location.pathname,
            vw,
            vh,
            miniMode: document.body.classList.contains('mini-hud-mode'),
            free3DRatio,
            detail
          })
        }).catch(() => {});
      } catch (e) {}
    }
  };

  const PanelManager = {
    // Luôn khởi động ở Chế độ Thu Nhỏ Toàn Bộ (siêu gọn, không che 3D, vẫn đọc tiếng)
    miniMode: true,
    leftCollapsed: false,
    rightCollapsed: false,
    stepExpanded: false,
    showTenFrame: false,

    init() {
      const leftPanel = document.querySelector('.hud-step-card, .hero-banner-left');
      const rightPanel = document.querySelector('.hud-right-panel, .hub-drawer');
      const toolsBar = document.querySelector('.hud-tools');

      const tfGrid = document.getElementById('ten-frame-grid');
      if (tfGrid && tfGrid.parentElement) {
        tfGrid.parentElement.classList.add('ten-frame-card-group');
      }

      // 1. Nút "🤏 Thu nhỏ toàn bộ: BẬT / 🔼 Mở rộng" trên thanh Topbar
      if (toolsBar && !document.getElementById('toggle-mini-hud-btn')) {
        const miniBtn = document.createElement('button');
        miniBtn.id = 'toggle-mini-hud-btn';
        miniBtn.className = 'tool-btn active';
        miniBtn.onclick = () => this.toggleMiniMode();
        toolsBar.insertBefore(miniBtn, toolsBar.firstChild);
      }

      // 2. Nút "👁️ Ẩn hết bảng (100% 3D)"
      if (toolsBar && !document.getElementById('toggle-all-panels-btn')) {
        const allBtn = document.createElement('button');
        allBtn.id = 'toggle-all-panels-btn';
        allBtn.className = 'tool-btn eye-btn';
        allBtn.innerHTML = '👁️ Ẩn hết';
        allBtn.onclick = () => this.toggleAll();
        toolsBar.insertBefore(allBtn, toolsBar.children[1] || null);
      }

      // 3. Gắn nút "➖ Ẩn" vào Thẻ Giới thiệu ở Trang chủ
      if (leftPanel && leftPanel.classList.contains('hero-banner-left')) {
        const targetHeader = leftPanel.firstElementChild;
        if (targetHeader && !leftPanel.querySelector('.left-min-btn')) {
          const minBtn = document.createElement('button');
          minBtn.className = 'panel-min-btn left-min-btn';
          minBtn.innerHTML = '➖ Ẩn';
          minBtn.onclick = (e) => {
            e.stopPropagation();
            this.setLeftCollapsed(true);
          };
          targetHeader.appendChild(minBtn);
        }
      }

      // 4. Gắn nút điều khiển vào thanh Dock dưới
      if (rightPanel) {
        const pHeader = rightPanel.querySelector('.panel-header');
        if (pHeader && !pHeader.querySelector('.right-min-btn')) {
          const btnWrap = document.createElement('div');
          btnWrap.style.display = 'flex';
          btnWrap.style.alignItems = 'center';
          btnWrap.style.gap = '6px';

          if (tfGrid) {
            const tfBtn = document.createElement('button');
            tfBtn.id = 'toggle-tf-btn';
            tfBtn.className = 'panel-info-btn';
            tfBtn.innerHTML = '📦 Khay 10 ô';
            tfBtn.onclick = (e) => {
              e.stopPropagation();
              this.toggleTenFrame();
            };
            btnWrap.appendChild(tfBtn);
          }

          const minBtn = document.createElement('button');
          minBtn.className = 'panel-min-btn right-min-btn';
          minBtn.innerHTML = '🔽 Ẩn thanh';
          minBtn.onclick = (e) => {
            e.stopPropagation();
            this.setRightCollapsed(true);
          };
          btnWrap.appendChild(minBtn);
          pHeader.appendChild(btnWrap);
        }

        // Thêm nút 🔼 Mở rộng / ➖ Ẩn ngay ở mép phải của .panel-body khi ở chế độ Mini-HUD
        const pBody = rightPanel.querySelector('.panel-body, .hub-body');
        if (pBody && !document.getElementById('mini-dock-actions')) {
          const act = document.createElement('div');
          act.id = 'mini-dock-actions';
          act.style.display = 'inline-flex';
          act.style.alignItems = 'center';
          act.style.gap = '5px';
          act.style.marginLeft = 'auto';
          act.style.flexShrink = '0';
          act.innerHTML = `
            <button class="panel-info-btn" onclick="window.BG3D.ui.toggleMiniMode()" title="Phóng to / Thu nhỏ bảng">
              🔼 Mở rộng
            </button>
            <button class="panel-min-btn" onclick="window.BG3D.ui.setRightCollapsed(true)" title="Ẩn thanh dưới">
              ➖
            </button>
          `;
          pBody.appendChild(act);
        }
      }

      // 5. Tạo 2 nút nổi nhỏ ở góc màn hình để mở lại khi ẩn hẳn
      if (!document.getElementById('bg3d-restore-left')) {
        const leftDock = document.createElement('div');
        leftDock.className = 'restore-dock left-dock';
        const isHub = !!document.querySelector('.hero-banner-left');
        leftDock.innerHTML = `
          <button id="bg3d-restore-left" class="restore-pill-btn" onclick="window.BG3D.ui.setLeftCollapsed(false)">
            ${isHub ? '🎮 Hiện Lời Chào' : '📖 Hiện Thanh Trạm'}
          </button>
        `;
        document.body.appendChild(leftDock);
      }

      if (!document.getElementById('bg3d-restore-right')) {
        const rightDock = document.createElement('div');
        rightDock.className = 'restore-dock right-dock';
        const isHub = !!document.querySelector('.hub-drawer');
        rightDock.innerHTML = `
          <button id="bg3d-restore-right" class="restore-pill-btn" onclick="window.BG3D.ui.setRightCollapsed(false)">
            ${isHub ? '🚀 Mở Menu Bài Học' : '🎛️ Mở Thanh Toán 3D'}
          </button>
        `;
        document.body.appendChild(rightDock);
      }

      this.syncUI();
      setTimeout(() => Telemetry.send('page_init'), 350);
      window.addEventListener('resize', () => setTimeout(() => Telemetry.send('resize'), 150));
    },

    toggleMiniMode() {
      this.miniMode = !this.miniMode;
      localStorage.setItem('bg3d_mini_hud', this.miniMode ? 'on' : 'off');
      if (this.miniMode) {
        this.stepExpanded = false;
        this.showTenFrame = false;
      }
      this.syncUI();
      Telemetry.send('toggle_mini_mode', { miniMode: this.miniMode });
    },

    toggleStepExpand() {
      this.stepExpanded = !this.stepExpanded;
      this.syncUI();
      Telemetry.send('toggle_step_expand', { stepExpanded: this.stepExpanded });
    },

    toggleTenFrame() {
      this.showTenFrame = !this.showTenFrame;
      this.syncUI();
      Telemetry.send('toggle_ten_frame', { showTenFrame: this.showTenFrame });
    },

    setLeftCollapsed(val) {
      this.leftCollapsed = !!val;
      this.syncUI();
      Telemetry.send('set_left_collapsed', { leftCollapsed: this.leftCollapsed });
    },

    setRightCollapsed(val) {
      this.rightCollapsed = !!val;
      this.syncUI();
      Telemetry.send('set_right_collapsed', { rightCollapsed: this.rightCollapsed });
    },

    toggleRight() {
      this.setRightCollapsed(!this.rightCollapsed);
    },

    toggleLeft() {
      this.setLeftCollapsed(!this.leftCollapsed);
    },

    toggleAll() {
      const bothHidden = this.leftCollapsed && this.rightCollapsed;
      this.leftCollapsed = !bothHidden;
      this.rightCollapsed = !bothHidden;
      this.syncUI();
      Telemetry.send('toggle_all_panels', { hidden: !bothHidden });
    },

    syncUI() {
      document.body.classList.toggle('mini-hud-mode', this.miniMode);

      const leftPanel = document.querySelector('.hud-step-card, .hero-banner-left');
      const rightPanel = document.querySelector('.hud-right-panel, .hub-drawer');
      const restoreL = document.getElementById('bg3d-restore-left');
      const restoreR = document.getElementById('bg3d-restore-right');
      const allBtn = document.getElementById('toggle-all-panels-btn');
      const miniBtn = document.getElementById('toggle-mini-hud-btn');
      const expandBtn = document.getElementById('step-expand-btn');
      const tfBtn = document.getElementById('toggle-tf-btn');

      if (leftPanel) {
        leftPanel.classList.toggle('collapsed', this.leftCollapsed);
        leftPanel.classList.toggle('expanded', this.stepExpanded);
      }
      if (rightPanel) {
        rightPanel.classList.toggle('collapsed', this.rightCollapsed);
        rightPanel.classList.toggle('show-tenframe', this.showTenFrame);
      }
      if (restoreL) restoreL.classList.toggle('visible', this.leftCollapsed);
      if (restoreR) restoreR.classList.toggle('visible', this.rightCollapsed);

      if (miniBtn) {
        miniBtn.classList.toggle('active', this.miniMode);
        miniBtn.innerHTML = this.miniMode
          ? '🤏 Thu nhỏ: BẬT'
          : '🔼 Thu nhỏ: TẮT';
      }
      if (expandBtn) {
        expandBtn.innerHTML = this.stepExpanded ? '🔼 Thu chữ' : '📖 Xem chữ';
      }
      if (tfBtn) {
        tfBtn.innerHTML = this.showTenFrame ? '📦 Ẩn 10 ô' : '📦 Khay 10 ô';
      }
      if (allBtn) {
        const bothHidden = this.leftCollapsed && this.rightCollapsed;
        allBtn.innerHTML = bothHidden ? '📐 Hiện HUD' : '👁️ Ẩn hết';
      }
    }
  };

  // --------------------------------------------------------------------------
  // 4. LÕI ĐIỀU KHIỂN 3D ENGINE (TỐI ƯU TOUCH IPAD PRO M4 & MACBOOK AIR M3)
  // --------------------------------------------------------------------------
  function createApp(config) {
    const container = document.getElementById('bg3d-stage');
    const labelsLayer = document.getElementById('bg3d-labels');

    Voice.init(config.audioBasePath || '');
    AliasManager.applyToDOM();
    PanelManager.init();
    RewardManager.init();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(config.skyColor || 0x102238);
    if (config.fog !== false) {
      scene.fog = new THREE.FogExp2(config.skyColor || 0x102238, config.fogDensity || 0.007);
    }

    const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 500);
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight(0xFFFDF8, 0x283845, 0.82);
    hemi.position.set(0, 50, 0);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xFFF6E5, 1.18);
    sun.position.set(22, 36, 24);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    const d = 26;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    scene.add(sun);

    const rim = new THREE.DirectionalLight(0x7CC6FE, 0.45);
    rim.position.set(-20, 16, -18);
    scene.add(rim);

    const camState = {
      theta: config.initialTheta !== undefined ? config.initialTheta : 0.45,
      phi: config.initialPhi !== undefined ? config.initialPhi : 1.05,
      radius: config.initialRadius !== undefined ? config.initialRadius : 24,
      target: new THREE.Vector3().copy(config.initialTarget || new THREE.Vector3(0, 2, 0)),
      goalTheta: config.initialTheta !== undefined ? config.initialTheta : 0.45,
      goalPhi: config.initialPhi !== undefined ? config.initialPhi : 1.05,
      goalRadius: config.initialRadius !== undefined ? config.initialRadius : 24,
      goalTarget: new THREE.Vector3().copy(config.initialTarget || new THREE.Vector3(0, 2, 0)),
      dragging: false,
      lastX: 0,
      lastY: 0,
      downX: 0,
      downY: 0
    };

    function flyTo(opts = {}) {
      if (opts.theta !== undefined) camState.goalTheta = opts.theta;
      if (opts.phi !== undefined) camState.goalPhi = Math.max(0.22, Math.min(1.46, opts.phi));
      if (opts.radius !== undefined) camState.goalRadius = Math.max(7, Math.min(80, opts.radius));
      if (opts.target) camState.goalTarget.set(opts.target[0], opts.target[1], opts.target[2]);
    }

    function resetCamera() {
      flyTo({
        theta: config.initialTheta !== undefined ? config.initialTheta : 0.45,
        phi: config.initialPhi !== undefined ? config.initialPhi : 1.05,
        radius: config.initialRadius !== undefined ? config.initialRadius : 24,
        target: config.initialTarget
          ? [config.initialTarget.x, config.initialTarget.y, config.initialTarget.z]
          : [0, 2, 0]
      });
      closeInspect();
    }

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', (e) => {
      camState.dragging = true;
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
      camState.goalTheta -= dx * 0.0065;
      camState.goalPhi = Math.max(0.24, Math.min(1.46, camState.goalPhi - dy * 0.0055));
    });

    window.addEventListener('pointerup', (e) => {
      if (!camState.dragging) return;
      camState.dragging = false;
      const moved = Math.hypot(e.clientX - camState.downX, e.clientY - camState.downY);
      // Ngưỡng chạm 14px rộng rãi cho ngón tay bé trên iPad Pro M4
      if (moved < 14) {
        handleSceneTap(e);
      }
    });

    dom.addEventListener('contextmenu', (e) => e.preventDefault());
    dom.addEventListener('wheel', (e) => {
      e.preventDefault();
      camState.goalRadius = Math.max(8, Math.min(80, camState.goalRadius + e.deltaY * 0.025));
    }, { passive: false });

    // Raycasting chạm trực tiếp vào vật thể 3D
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const pickables = [];

    function tagPickable(object3D, meta) {
      object3D.userData.pickMeta = meta;
      pickables.push(object3D);
    }

    function clearPickables() {
      pickables.length = 0;
    }

    function openInspect(meta) {
      const card = document.getElementById('bg3d-inspect-card');
      if (!card) return;
      document.getElementById('inspect-tag').textContent = AliasManager.format(meta.tag || 'SOI CHI TIẾT 3D');
      document.getElementById('inspect-name').textContent = AliasManager.format(meta.name || '');
      document.getElementById('inspect-body').innerHTML = AliasManager.format(meta.desc || '');
      const mathEl = document.getElementById('inspect-math');
      const mathTxt = typeof meta.getMath === 'function' ? meta.getMath() : (meta.math || '');
      if (mathEl) mathEl.innerHTML = mathTxt;
      card.classList.add('visible');

      // Tự động đọc to thẻ Soi Chi Tiết cho bé Lớp 1
      Voice.speak(`${meta.name || ''}. ${meta.desc || ''}. ${mathTxt}`, meta.clipId || null, card);

      if (meta.focusTarget) {
        flyTo({
          target: meta.focusTarget,
          radius: meta.focusRadius || 16,
          theta: meta.focusTheta,
          phi: meta.focusPhi || 1.02
        });
      }
    }

    function closeInspect() {
      const card = document.getElementById('bg3d-inspect-card');
      if (card) card.classList.remove('visible');
    }

    function handleSceneTap(e) {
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
          const meta = cur.userData.pickMeta;
          if (typeof meta.onTap === 'function') {
            meta.onTap(cur, meta);
          } else {
            openInspect(meta);
          }
        }
      }
    }

    // Nhãn 3D bám theo tọa độ thực
    const labels = [];
    function addLabel(opts) {
      const el = document.createElement('div');
      el.className = 'label-3d ' + (opts.styleClass || '');
      el.innerHTML = AliasManager.format(opts.html || '');
      el.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        if (opts.onClick) {
          opts.onClick();
        } else if (opts.speakText) {
          Voice.speak(opts.speakText, opts.clipId || null, el, true);
        }
      });
      labelsLayer.appendChild(el);
      const item = {
        el,
        getPos: opts.getPos,
        visible: true,
        setHtml(h) {
          const formatted = AliasManager.format(h);
          if (el.innerHTML !== formatted) el.innerHTML = formatted;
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
    }

    // Điều hướng các Trạm (Steps)
    const steps = config.steps || [];
    let currentStepIdx = 0;

    function speakCurrentStep(force = false) {
      const st = steps[currentStepIdx];
      if (!st) return;
      const descEl = document.getElementById('hud-step-desc');
      const fullSpeech = st.voiceText || `${st.title || ''}. ${st.desc || ''}. ${st.question || ''}`;
      Voice.speak(fullSpeech, st.clipId || null, descEl, force);
    }

    function goToStep(idx) {
      if (idx < 0 || idx >= steps.length) return;
      currentStepIdx = idx;
      const st = steps[idx];
      const dotsHolder = document.getElementById('hud-step-dots');
      if (dotsHolder) {
        dotsHolder.innerHTML = steps.map((s, i) => `
          <button class="step-dot ${i === idx ? 'active' : ''}" onclick="window._bg3dApp.goToStep(${i})">
            Trạm ${i + 1}
          </button>
        `).join('') + `
          <button class="speak-pill-btn" style="min-height:28px;padding:3px 10px;font-size:13px;" onclick="window._bg3dApp.speakCurrentStep(true)">
            🔊 Đọc câu hỏi
          </button>
          <button id="step-expand-btn" class="panel-info-btn" style="margin-left:auto;" onclick="window.BG3D.ui.toggleStepExpand()">
            ${PanelManager.stepExpanded ? '🔼 Thu chữ' : '📖 Xem chữ'}
          </button>
          <button class="panel-min-btn left-min-btn" onclick="window.BG3D.ui.setLeftCollapsed(true)">
            ➖
          </button>
        `;
      }
      const titleEl = document.getElementById('hud-step-title');
      const descEl = document.getElementById('hud-step-desc');
      const qEl = document.getElementById('hud-step-question');
      if (titleEl) titleEl.innerHTML = AliasManager.format(st.title || '');
      if (descEl) descEl.innerHTML = AliasManager.format(st.desc || '');
      if (qEl) {
        if (st.question) {
          qEl.style.display = 'block';
          qEl.innerHTML = '🔊 ❓ ' + AliasManager.format(st.question);
        } else {
          qEl.style.display = 'none';
        }
      }
      if (st.camera) flyTo(st.camera);
      if (typeof st.onEnter === 'function') st.onEnter();
      speakCurrentStep(false);
    }

    function nextStep() {
      goToStep((currentStepIdx + 1) % steps.length);
    }
    function prevStep() {
      goToStep((currentStepIdx - 1 + steps.length) % steps.length);
    }

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    let simTime = 0;
    let lastClock = performance.now();

    function animate(now) {
      requestAnimationFrame(animate);
      const rawDt = Math.min(0.05, (now - lastClock) / 1000);
      lastClock = now;
      simTime += rawDt;

      camState.theta += (camState.goalTheta - camState.theta) * 0.11;
      camState.phi += (camState.goalPhi - camState.phi) * 0.11;
      camState.radius += (camState.goalRadius - camState.radius) * 0.11;
      camState.target.lerp(camState.goalTarget, 0.11);

      const sinPhi = Math.sin(camState.phi);
      camera.position.x = camState.target.x + camState.radius * sinPhi * Math.sin(camState.theta);
      camera.position.y = camState.target.y + camState.radius * Math.cos(camState.phi);
      camera.position.z = camState.target.z + camState.radius * sinPhi * Math.cos(camState.theta);
      camera.lookAt(camState.target);

      if (typeof config.onAnimate === 'function') {
        config.onAnimate(rawDt, simTime);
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
      goToStep,
      nextStep,
      prevStep,
      speakCurrentStep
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
    voice: Voice,
    sfx: SFX,
    alias: AliasManager,
    reward: RewardManager,
    tracer: RewardManager,
    ui: PanelManager,
    createApp
  };
})(window);
