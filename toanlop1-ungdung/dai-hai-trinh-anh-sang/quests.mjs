export const STORAGE_KEY = 'dai-hai-trinh-anh-sang-progress-v1';

export const ALIAS_MAP = {
  'Luffy Gear 5': 'Thần Mặt Trời Tóc Mây',
  'Gear 5': 'Sức Mạnh Tóc Mây',
  'Luffy': 'Thuyền Trưởng Mũ Rơm',
  'Nika': 'Thần Mặt Trời',
  'Imu': 'Vua Bóng Đêm',
  'Zoro': 'Kiếm Sĩ Ba Kiếm',
  'Sanji': 'Đầu Bếp Chân Lửa',
  'Nami': 'Hoa Tiêu',
  'Franky': 'Kỹ Sư Thép',
  'Thousand Sunny': 'Tàu Sư Tử Mặt Trời',
  'Mario': 'Anh Hùng Mũ Đỏ',
  'Pikachu': 'Thú Điện Vàng',
  'Pokéball': 'Quả Cầu Điện',
  'Baratie': 'Vịnh Bếp Lửa',
  'Wano': 'Đảo Kiếm Sĩ',
};

export function formatAlias(text, mode = 'home') {
  if (!text || mode !== 'safe') return text;
  let out = String(text);
  for (const [from, to] of Object.entries(ALIAS_MAP)) {
    out = out.split(from).join(to);
  }
  return out;
}

export const areas = [
  { id: 'mushroom', name: 'Đảo Nấm Mưa Bão', hero: 'mario', accent: '#ef4444' },
  { id: 'baratie', name: 'Vịnh Bếp Lửa', hero: 'sanji', accent: '#f97316' },
  { id: 'wano', name: 'Đấu Trường Wano', hero: 'zoro', accent: '#22c55e' },
  { id: 'workshop', name: 'Xưởng Sấm Sét', hero: 'franky', accent: '#38bdf8' },
  { id: 'lighthouse', name: 'Hải Đăng Mặt Trời', hero: 'nika', accent: '#facc15' },
];

export const quests = [
  { id: 'bridge', title: 'Cầu Ống Xanh', area: 0, hero: 'mario', shortCue: 'Lắp ván cứu Mario' },
  { id: 'missing', title: 'Khay Gạch [?]', area: 0, hero: 'mario', shortCue: 'Thêm gạch cho đủ khay' },
  { id: 'swap', title: 'Bàn Xoay Giao Hoán', area: 0, hero: 'mario', shortCue: 'Xoay bàn đổi chỗ' },
  { id: 'boss-zero', title: 'Mini-Boss: Bẫy Imu', area: 0, hero: 'mario', boss: true, bossHp: 2, recruit: 'mario', shortCue: 'Phá bẫy số 0 của Imu' },

  { id: 'meals', title: 'Tiệc Đùi Thịt', area: 1, hero: 'sanji', shortCue: 'Chia đùi thịt cho đội' },
  { id: 'apples', title: 'Vườn Táo T-Rex', area: 1, hero: 'dino', shortCue: 'Hái táo bỏ vào giỏ' },
  { id: 'candles', title: 'Bánh Kem 2 Đợt', area: 1, hero: 'sanji', shortCue: 'Thử tắt nến sinh nhật' },
  { id: 'supplies', title: 'Kho Gia Đình Số', area: 1, hero: 'sanji', recruit: 'sanji', shortCue: 'Xếp rồi gửi kiện hàng' },

  { id: 'rocket', title: 'Tên Lửa 3 Tầng', area: 2, hero: 'zoro', shortCue: 'Gộp 3 nhóm năng lượng' },
  { id: 'shapes', title: 'Cổng Hình Phẳng', area: 2, hero: 'zoro', shortCue: 'Chọn đúng khung hình' },
  { id: 'equation', title: 'Trảm Que 9 − 8 = 9', area: 2, hero: 'zoro', shortCue: 'Nhấc 1 que sửa phép tính' },
  { id: 'squares', title: 'Lưới 12 Que Tính', area: 2, hero: 'zoro', recruit: 'zoro', shortCue: 'Rút 2 que còn 2 vuông' },

  { id: 'cubes', title: 'Bảo Toàn 8 Khối', area: 3, hero: 'franky', shortCue: 'Tách khối rồi đếm' },
  { id: 'dice', title: 'Xúc Xắc 3 Mặt', area: 3, hero: 'pikachu', recruit: 'pikachu', shortCue: 'Soi mặt Trên, Trước, Phải' },
  { id: 'row', title: 'Đội Thủy Thủ & Việt', area: 3, hero: 'franky', recruit: 'franky', shortCue: 'Lọc bạn nam rồi đếm' },

  { id: 'boss-imu', title: 'Đại Chiến Trùm Imu', area: 4, hero: 'nika', boss: true, bossHp: 3, recruit: 'nika', shortCue: 'Phá 3 lớp khiên Imu' },
];

export const HERO_ORDER = ['mario', 'sanji', 'zoro', 'pikachu', 'franky', 'nika'];

export const position = index => index * 16;

export function recruitedAt(completedCount) {
  const list = [];
  for (let i = 0; i < Math.min(completedCount, quests.length); i += 1) {
    if (quests[i].recruit) list.push(quests[i].recruit);
  }
  return list;
}

export function bridgeX(i, total = 8) {
  return (i - (total - 1) / 2) * 1.05 + 1.85;
}

const row = (count, gap = 1) => Array.from({ length: count }, (_, i) => (i - (count - 1) / 2) * gap);
const piece = (id, kind, x, z, options = {}) => ({ id, kind, x, z, ...options });
const choice = (id, label, extra = {}) => ({ id, label, ...extra });
const numbers = (...values) => values.map(n => choice('number-' + n, String(n)));
const crewGroups = ['boy', 'girl', 'boy', 'girl', 'boy', 'girl'];

export const squareEdges = [
  ...Array.from({ length: 6 }, (_, i) => ({
    id: 'h' + i, x: (i % 2) - 0.5, z: Math.floor(i / 2) - 1, tall: false,
  })),
  ...Array.from({ length: 6 }, (_, i) => ({
    id: 'v' + i, x: Math.floor(i / 2) - 1, z: (i % 2) - 0.5, tall: true,
  })),
];

const squaresList = [
  { edges: ['h0', 'h2', 'v0', 'v2'], x: -0.5, z: -0.5 },
  { edges: ['h1', 'h3', 'v2', 'v4'], x: 0.5, z: -0.5 },
  { edges: ['h2', 'h4', 'v1', 'v3'], x: -0.5, z: 0.5 },
  { edges: ['h3', 'h5', 'v3', 'v5'], x: 0.5, z: 0.5 },
  { edges: ['h0', 'h1', 'h4', 'h5', 'v0', 'v1', 'v4', 'v5'], x: 0, z: 0, outer: true },
];

export function remainingSquares(removed) {
  return squaresList.filter(sq => sq.edges.every(id => !removed.has(id)));
}

const segments = {
  top: [0, -1, false],
  middle: [0, 0, false],
  bottom: [0, 1, false],
  upperLeft: [-0.47, -0.52, true],
  upperRight: [0.47, -0.52, true],
  lowerLeft: [-0.47, 0.52, true],
  lowerRight: [0.47, 0.52, true],
};
const nineSegments = Object.keys(segments).filter(id => id !== 'lowerLeft');

function finish(s, result) {
  s.result = result;
  return 'complete';
}

function slip(s, code = 'retry', breakMsg = '') {
  s.shields = Math.max(1, s.shields - 1);
  s.lastBreak = breakMsg;
  return code;
}

const phases = {
  bridge: {
    init(s, king) {
      s.cfg = king ? { start: 4, add: 4, total: 8 } : { start: 5, add: 3, total: 8 };
    },
    view(s) {
      const { start, total } = s.cfg;
      const placed = new Set([...Array.from({ length: start }, (_, i) => i), ...s.list]);
      const planks = Array.from({ length: total }, (_, i) => piece(
        'slot-' + i,
        placed.has(i) ? 'plank' : 'empty-plank',
        bridgeX(i, total),
        0,
        { label: placed.has(i) ? null : 'Ô trống ' + (i + 1), y: 0.06, highlight: !placed.has(i) },
      ));
      const remaining = total - placed.size;
      const supplies = row(remaining, 1.05).map((x, i) => piece(
        'supply-' + i,
        'plank',
        x - 2.35,
        2.45,
        { label: 'Ván gỗ', drag: true },
      ));
      return {
        items: [...planks, ...supplies],
        tally: placed.size + ' / ' + total,
        heroSide: 'mario',
      };
    },
    act(s, id, target) {
      if (id.startsWith('supply-')) {
        if (!target) return 'selected';
        id = target;
      }
      const { start, add, total } = s.cfg;
      if (!/^slot-\d+$/.test(id)) return slip(s);
      const n = Number(id.slice(5));
      if (n < start || n >= total || s.list.has(n)) return slip(s);
      s.list.add(n);
      if (s.list.size === add) return finish(s, `${start} + ${add} = ${total}`);
      return 'step';
    },
  },

  missing: {
    init(s, king) {
      s.cfg = king
        ? { base: 3, target: 8, need: 5, opts: [4, 5, 8] }
        : { base: 2, target: 6, need: 4, opts: [3, 4, 6] };
      s.overflow = false;
    },
    view(s) {
      const { base, target, need, opts } = s.cfg;
      const filled = base + s.list.size;
      const items = row(target, 0.92).map((x, i) => {
        const isBase = i < base;
        const isAdded = !isBase && s.list.has(i);
        const canFill = !isBase && !isAdded;
        return piece('tray-' + i, isBase || isAdded ? 'qblock' : 'tray-slot', x, -0.1, {
          color: isBase ? 'sky' : 'gold',
          label: canFill ? 'Ô trống ' + (i + 1) : null,
          highlight: canFill,
        });
      });
      if (s.overflow) {
        items.push(piece('overflow-brick', 'qblock', 0, 1.55, { color: 'peach', y: 0.72, bounced: true }));
      }
      const controls = [];
      if (s.list.size < need) {
        controls.push(choice('add-one', '+1 Gạch', { primary: true }));
      } else {
        controls.push(...numbers(...opts));
        controls.push(choice('try-overflow', '💥 Thử bỏ dư', { breakBtn: true }));
      }
      return {
        items,
        controls,
        tally: `${base} + ${s.list.size < need ? '?' : s.list.size} = ${target}`,
        breakText: s.overflow ? `Khay chỉ có ${target} ô! Thả thêm là bị tràn bật ra ngoài!` : '',
      };
    },
    act(s, id) {
      const { base, target, need } = s.cfg;
      if (id === 'try-overflow') {
        s.overflow = true;
        return 'break-overflow';
      }
      s.overflow = false;
      if (id === 'add-one' && s.list.size < need) {
        for (let i = base; i < target; i += 1) {
          if (!s.list.has(i)) {
            s.list.add(i);
            break;
          }
        }
        return s.list.size === need ? 'prompt' : 'step';
      }
      if (/^tray-\d+$/.test(id)) {
        const n = Number(id.slice(5));
        if (n < base || n >= target || s.list.has(n)) return slip(s);
        s.list.add(n);
        return s.list.size === need ? 'prompt' : 'step';
      }
      if (s.list.size === need && id === 'number-' + need) {
        return finish(s, `${base} + ${need} = ${target}`);
      }
      return slip(s);
    },
  },

  swap: {
    init(s, king) {
      s.cfg = king ? { a: 3, b: 6, sum: 9, opts: [7, 8, 9] } : { a: 2, b: 5, sum: 7, opts: [5, 7, 8] };
    },
    view(s) {
      const { a, b, opts } = s.cfg;
      const groups = s.phase ? [b, a] : [a, b];
      const colors = s.phase ? ['peach', 'sky'] : ['sky', 'peach'];
      const items = groups.flatMap((count, g) => row(count, 0.72).map((x, i) => piece(
        `block-${g}-${i}`, 'lego', x + (g ? 2.55 : -2.55), -0.3, { color: colors[g] },
      )));
      items.push(piece('swap', 'turntable', 0, 1.35, {
        label: 'Xoay bàn đổi chỗ', badge: '↔', highlight: !s.phase, spun: Boolean(s.phase),
      }));
      return {
        items,
        controls: s.phase ? numbers(...opts) : [],
        tally: groups.join(' + '),
      };
    },
    act(s, id) {
      const { a, b, sum } = s.cfg;
      if (id === 'swap') {
        s.phase = 1 - s.phase;
        return s.phase ? 'prompt' : 'step';
      }
      if (s.phase && id === 'number-' + sum) {
        return finish(s, `${a} + ${b} = ${b} + ${a} = ${sum}`);
      }
      return slip(s);
    },
  },

  'boss-zero': {
    init(s, king) {
      s.cfg = king
        ? { balls: 7, trapA: 8, trapB: 1, trapSum: 9, trapWrong: 7 }
        : { balls: 6, trapA: 7, trapB: 1, trapSum: 8, trapWrong: 6 };
      s.bossHp = 2;
      s.poured = false;
      s.breakMsg = '';
    },
    view(s) {
      const { balls, trapA, trapB, trapSum, trapWrong } = s.cfg;
      if (s.phase === 0) {
        return {
          bossHp: 2,
          bossMaxHp: 2,
          items: [
            piece('basket-full', 'basket', -2.55, 0.1),
            piece('basket-empty', 'basket', 2.55, 0.1, {
              label: s.poured ? null : 'Giỏ rỗng Imu',
              badge: '0',
              drag: true,
              highlight: !s.poured,
              tilt: s.poured,
            }),
            ...row(balls, 0.36).map((x, i) => piece('ball-' + i, 'pokeball', x - 2.55, 0.12, { y: 0.68 })),
          ],
          controls: s.poured ? numbers(0, balls, balls + 2) : [],
          tally: s.poured ? `${balls} + 0 = ?` : `${balls} và 0`,
          breakText: s.breakMsg,
        };
      }
      return {
        bossHp: 1,
        bossMaxHp: 2,
        items: [
          ...row(trapA, 0.72).map((x, i) => piece('plus-a-' + i, 'lego', x - 1.15, -0.15, { color: 'sky' })),
          piece('plus-sign', 'plus-badge', 2.0, -0.15, { badge: '+' }),
          piece('plus-b-0', 'lego', 3.15, -0.15, { color: 'gold' }),
        ],
        controls: numbers(trapWrong, trapSum, trapSum + 1),
        tally: `${trapA} + ${trapB} = ?`,
        breakText: s.breakMsg,
      };
    },
    act(s, id, target) {
      const { balls, trapA, trapB, trapSum, trapWrong } = s.cfg;
      s.breakMsg = '';
      if (s.phase === 0) {
        if (!s.poured && id === 'basket-empty') {
          if (target && target !== 'basket-full') return slip(s);
          s.poured = true;
          return 'prompt';
        }
        if (s.poured && id === 'number-0') {
          s.breakMsg = `Bẫy Imu! Giỏ rỗng không làm mất quả nào — vẫn còn nguyên ${balls} quả!`;
          return slip(s, 'break-zero', s.breakMsg);
        }
        if (s.poured && id === 'number-' + balls) {
          s.phase = 1;
          s.bossHp = 1;
          return 'boss-hit';
        }
        return slip(s);
      }
      if (id === 'number-' + trapWrong) {
        s.breakMsg = `Coi chừng bẫy dấu! Đây là dấu CỘNG (+), thêm ${trapB} vào chứ không trừ bớt!`;
        return slip(s, 'break-plus', s.breakMsg);
      }
      if (id === 'number-' + trapSum) {
        s.bossHp = 0;
        return finish(s, `${balls} + 0 = ${balls}  |  ${trapA} + ${trapB} = ${trapSum}`);
      }
      return slip(s);
    },
  },

  meals: {
    init(s, king) {
      s.cfg = king ? { guests: 7, meals: 4, miss: 3, opts: [2, 3, 4] } : { guests: 6, meals: 4, miss: 2, opts: [1, 2, 4] };
    },
    view(s) {
      const { guests, meals, opts } = s.cfg;
      const gap = guests > 6 ? 1.12 : 1.24;
      return {
        items: [
          ...row(guests, gap).map((x, i) => piece('guest-' + i, 'villager', x, -1.05, { variant: i % 6 })),
          ...row(guests, gap).map((x, i) => piece('plate-' + i, 'plate', x, 0.55, {
            filled: s.list.has(i),
            label: s.list.size < meals && !s.list.has(i) ? 'Đĩa trống ' + (i + 1) : null,
            highlight: s.list.size < meals && !s.list.has(i),
          })),
          ...row(meals - s.list.size, 0.85).map((x, i) => piece('meal-' + i, 'meat', x, 2.05, {
            label: 'Đùi thịt', drag: true,
          })),
        ],
        controls: s.list.size === meals ? numbers(...opts) : [],
        tally: s.list.size === meals ? `${guests} − ${meals} = ?` : `${s.list.size} / ${meals} phần`,
      };
    },
    act(s, id, target) {
      const { guests, meals, miss } = s.cfg;
      if (id.startsWith('meal-')) {
        if (!target) return 'selected';
        id = target;
      }
      if (s.list.size < meals && /^plate-\d+$/.test(id)) {
        const n = Number(id.slice(6));
        if (n < 0 || n >= guests || s.list.has(n)) return slip(s);
        s.list.add(n);
        return s.list.size === meals ? 'prompt' : 'step';
      }
      if (s.list.size === meals && id === 'number-' + miss) {
        return finish(s, `${guests} − ${meals} = ${miss}`);
      }
      return slip(s);
    },
  },

  apples: {
    init(s, king) {
      s.cfg = king ? { total: 9, pick: 3, left: 6, opts: [3, 6, 8] } : { total: 7, pick: 2, left: 5, opts: [2, 5, 7] };
      s.breakMsg = '';
    },
    view(s) {
      const { total, pick, opts } = s.cfg;
      const coords = [
        [-2.5, 0.1], [-1.5, -0.85], [-0.4, -1.15], [0.85, -1.05],
        [2.2, -0.55], [1.65, 0.55], [0.1, 0.6], [-1.35, 0.55], [2.45, 0.35],
      ].slice(0, total);
      return {
        items: [
          piece('tree', 'canopy', 0, -0.45),
          piece('basket', 'basket', 0, 2.45),
          ...coords.map(([x, z], i) => (s.list.has(i)
            ? piece('apple-' + i, 'apple', (Array.from(s.list).indexOf(i) - (s.list.size - 1) / 2) * 0.48, 2.45, { y: 0.68 })
            : piece('apple-' + i, 'apple', x, z, {
              y: 0.78,
              label: 'Táo ' + (i + 1),
              drag: s.list.size < pick,
              highlight: s.list.size < pick,
            }))),
        ],
        controls: s.list.size === pick ? numbers(...opts) : [],
        tally: s.list.size === pick ? `${total} − ${pick} = ?` : `Đã hái ${s.list.size} / ${pick}`,
        breakText: s.breakMsg,
      };
    },
    act(s, id, target) {
      const { total, pick, left } = s.cfg;
      s.breakMsg = '';
      if (/^apple-\d+$/.test(id)) {
        const idx = Number(id.slice(6));
        if (s.list.has(idx) || idx >= total) return slip(s);
        if (s.list.size >= pick) {
          s.breakMsg = `Khủng Long nhắc: Đủ ${pick} quả rồi! Con đếm số táo còn trên cây nhé!`;
          return 'break-overpick';
        }
        if (target && target !== 'basket') return slip(s);
        s.list.add(idx);
        return s.list.size === pick ? 'prompt' : 'step';
      }
      if (s.list.size === pick && id === 'number-' + left) {
        return finish(s, `${total} − ${pick} = ${left}`);
      }
      return slip(s);
    },
  },

  candles: {
    init(s) {
      s.sub2Blown = new Set();
    },
    view(s) {
      if (s.phase <= 2) {
        return {
          items: [
            piece('cake', 'cake', 0, 0),
            ...row(8, 0.85).map((x, i) => piece('candle-' + i, 'candle', x, i % 2 ? 0.35 : -0.35, {
              y: 0.95,
              lit: !s.list.has(i),
              label: s.phase === 1 && !s.list.has(i) ? 'Thổi nến ' + (i + 1) : null,
              highlight: s.phase === 1 && !s.list.has(i),
            })),
          ],
          controls: s.phase === 0
            ? [choice('keep', 'Giữ nguyên (8 − 0)', { primary: true })]
            : s.phase === 2 ? numbers(0, 1, 8) : [],
          tally: s.phase === 0 ? '8 − 0' : s.phase === 1 ? `Thổi hết: ${s.list.size}/8` : '8 − 8 = ?',
        };
      }
      // Phase 3: 6 - 1 - 2 = 3 (two-wave subtraction from workbook p.54)
      const blown = s.sub2Blown.size;
      const needNow = blown < 1 ? 1 : 3;
      const doneBlowing = blown === 3;
      return {
        items: [
          piece('cake', 'cake', 0, 0),
          ...row(6, 0.95).map((x, i) => piece('sub-candle-' + i, 'candle', x, i % 2 ? 0.3 : -0.3, {
            y: 0.95,
            lit: !s.sub2Blown.has(i),
            label: !doneBlowing && !s.sub2Blown.has(i) ? 'Thổi nến ' + (i + 1) : null,
            highlight: !doneBlowing && !s.sub2Blown.has(i),
          })),
        ],
        controls: doneBlowing ? numbers(2, 3, 5) : [],
        tally: blown === 0 ? '6 − 1 − 2 (Đợt 1: thổi 1)' : blown < 3 ? `6 − 1 = 5  |  Thổi tiếp ${needNow - blown}` : '6 − 1 − 2 = ?',
      };
    },
    act(s, id) {
      if (s.phase === 0 && id === 'keep') {
        s.phase = 1;
        return 'prompt';
      }
      if (s.phase === 1 && /^candle-[0-7]$/.test(id)) {
        const idx = Number(id.slice(7));
        if (s.list.has(idx)) return slip(s);
        s.list.add(idx);
        if (s.list.size < 8) return 'step';
        s.phase = 2;
        return 'prompt';
      }
      if (s.phase === 2 && id === 'number-0') {
        s.phase = 3;
        return 'prompt';
      }
      if (s.phase === 3 && /^sub-candle-[0-5]$/.test(id)) {
        const idx = Number(id.slice(11));
        if (s.sub2Blown.has(idx) || s.sub2Blown.size >= 3) return slip(s);
        s.sub2Blown.add(idx);
        if (s.sub2Blown.size === 1) return 'prompt';
        if (s.sub2Blown.size === 3) return 'prompt';
        return 'step';
      }
      if (s.phase === 3 && s.sub2Blown.size === 3 && id === 'number-3') {
        return finish(s, '8 − 0 = 8  |  8 − 8 = 0  |  6 − 1 − 2 = 3');
      }
      return slip(s);
    },
  },

  supplies: {
    init(s, king) {
      s.cfg = king ? { base: 5, delta: 4, sum: 9, opts: [4, 5, 9] } : { base: 4, delta: 3, sum: 7, opts: [3, 4, 7] };
    },
    view(s) {
      const { base, delta, sum, opts } = s.cfg;
      const stored = s.phase ? sum - s.list.size : base + s.list.size;
      const gap = sum > 7 ? 0.85 : 0.96;
      const items = row(sum, gap).map((x, i) => {
        const filled = i < base || (s.phase ? !s.list.has(i) : s.list.has(i));
        const canTouch = i >= base && filled === Boolean(s.phase);
        return piece('cargo-' + i, filled ? 'lego' : 'plate', x, 0.1, {
          color: i < base ? 'sky' : 'peach',
          label: canTouch ? (s.phase ? 'Gửi kiện ' : 'Xếp kiện ') + (i + 1) : null,
          highlight: canTouch,
        });
      });
      return {
        items,
        tally: s.phase ? `${sum} − ${delta}` : `${base} + ${delta}`,
        controls: s.phase && stored === base ? numbers(...opts) : [],
      };
    },
    act(s, id) {
      const { base, delta, sum } = s.cfg;
      if (id.startsWith('cargo-')) {
        const n = Number(id.slice(6));
        if (n < base || n >= sum || s.list.has(n)) return slip(s);
        s.list.add(n);
        if (s.list.size < delta) return 'step';
        if (s.phase) return 'prompt';
        s.list.clear();
        s.phase = 1;
        return 'prompt';
      }
      if (s.phase && s.list.size === delta && id === 'number-' + base) {
        return finish(s, `${base} + ${delta} = ${sum}  |  ${sum} − ${delta} = ${base}`);
      }
      return slip(s);
    },
  },

  rocket: {
    init(s, king) {
      s.cfg = king
        ? { groups: [4, 2, 4], mid: 6, sum: 10, opts: [6, 8, 10] }
        : { groups: [3, 2, 3], mid: 5, sum: 8, opts: [5, 8, 10] };
    },
    view(s) {
      const { groups, mid, opts } = s.cfg;
      const items = groups.flatMap((n, g) => row(n, 0.62).map((x, i) => {
        const merged = s.list.has(g);
        const offsetBefore = groups.slice(0, g).reduce((a, b) => a + b, 0);
        const totalAll = groups.reduce((a, b) => a + b, 0);
        return piece(
          `cell-${g}-${i}`,
          'gem',
          merged ? (offsetBefore + i - (totalAll - 1) / 2) * 0.78 : x + (g - 1) * 2.95,
          merged ? -1.35 : 1.05,
          {
            color: ['sky', 'gold', 'peach'][g],
            label: i === 0 && !merged ? 'Nhóm ' + n : null,
            badge: i === 0 && !merged ? String(n) : null,
            highlight: !merged,
          },
        );
      }));
      const midReady = s.list.has(0) && s.list.has(1);
      const tally = s.list.size === 3
        ? `${groups[0]} + ${groups[1]} + ${groups[2]} = ?`
        : midReady ? `${groups[0]} + ${groups[1]} = ${mid}  →  thêm ${groups[2]}` : groups.join(' + ');
      return {
        items,
        tally,
        controls: s.list.size === 3 ? numbers(...opts) : [],
      };
    },
    act(s, id) {
      const { groups, sum } = s.cfg;
      if (id.startsWith('cell-')) {
        const g = Number(id.split('-')[1]);
        if (s.list.has(g)) return slip(s);
        s.list.add(g);
        return s.list.size === 3 ? 'prompt' : 'step';
      }
      if (s.list.size === 3 && id === 'number-' + sum) {
        return finish(s, `${groups[0]} + ${groups[1]} + ${groups[2]} = ${sum}`);
      }
      return slip(s);
    },
  },

  shapes: {
    init(s, king) {
      s.cfg = { twoStages: king };
      s.breakShape = null;
      s.breakMsg = '';
    },
    view(s) {
      if (s.phase === 0) {
        return {
          items: [
            piece('gate-frame', 'shape-frame', 0, -1.25, { frameShape: 'rect', badge: 'Khung Chữ Nhật' }),
            piece('panel-para', 'shape-panel', -2.6, 1.3, {
              shapeKind: 'para', label: 'Hình bình hành', drag: true, color: 'peach',
              broken: s.breakShape === 'para',
            }),
            piece('panel-rect', 'shape-panel', 0, 1.3, {
              shapeKind: 'rect', label: 'Hình chữ nhật', drag: true, color: 'sky', highlight: true,
            }),
            piece('panel-trap', 'shape-panel', 2.6, 1.3, {
              shapeKind: 'trap', label: 'Hình thang', drag: true, color: 'violet',
              broken: s.breakShape === 'trap',
            }),
          ],
          tally: 'Tìm Hình Chữ Nhật',
          breakText: s.breakMsg,
        };
      }
      return {
        items: [
          piece('gate-frame', 'shape-frame', 0, -1.25, { frameShape: 'square', badge: 'Khung Hình Vuông' }),
          piece('panel-rhombus', 'shape-panel', -2.6, 1.3, {
            shapeKind: 'para', label: 'Hình thoi nghiêng', drag: true, color: 'peach',
            broken: s.breakShape === 'rhombus',
          }),
          piece('panel-sq45', 'shape-panel', 0, 1.3, {
            shapeKind: 'square45', label: 'Hình vuông xoay', drag: true, color: 'gold', highlight: true,
          }),
          piece('panel-rect2', 'shape-panel', 2.6, 1.3, {
            shapeKind: 'rect', label: 'Hình chữ nhật dài', drag: true, color: 'sky',
            broken: s.breakShape === 'rect2',
          }),
        ],
        tally: 'Tìm Hình Vuông (xoay nghiêng)',
        breakText: s.breakMsg,
      };
    },
    act(s, id, target) {
      if (target && target !== 'gate-frame') return slip(s);
      s.breakShape = null;
      s.breakMsg = '';
      if (s.phase === 0) {
        if (id === 'panel-para') {
          s.breakShape = 'para';
          s.breakMsg = 'Gió lùa qua góc nghiêng! Hình bình hành không có 4 góc vuông!';
          return slip(s, 'break-shape', s.breakMsg);
        }
        if (id === 'panel-trap') {
          s.breakShape = 'trap';
          s.breakMsg = 'Cửa bị hở 2 bên! Hình thang có cạnh xiên, không phải hình chữ nhật!';
          return slip(s, 'break-shape', s.breakMsg);
        }
        if (id === 'panel-rect') {
          if (s.cfg.twoStages) {
            s.phase = 1;
            return 'prompt';
          }
          return finish(s, 'Hình chữ nhật ✓');
        }
        return slip(s);
      }
      if (id === 'panel-rhombus' || id === 'panel-rect2') {
        s.breakShape = id.replace('panel-', '');
        s.breakMsg = 'Chưa khít! Hình vuông có 4 cạnh bằng nhau và 4 góc vuông, dù xoay nghiêng!';
        return slip(s, 'break-shape', s.breakMsg);
      }
      if (id === 'panel-sq45') {
        return finish(s, 'Chữ nhật ✓  |  Vuông xoay ✓');
      }
      return slip(s);
    },
  },

  equation: {
    view(s) {
      const items = [-2.65, 0, 2.65].flatMap((dx, digit) => (digit === 1 ? Object.keys(segments) : nineSegments).map(seg => {
        const [x, z, tall] = segments[seg];
        const id = `digit-${digit}-${seg}`;
        return piece(id, 'stick', x + dx, z, {
          tall,
          removed: s.list.has(id),
          length: 0.88,
          label: `Que ${digit + 1} · ${seg}`,
        });
      }));
      items.push(
        piece('minus', 'stick', -1.34, 0, { length: 0.66 }),
        piece('equals-a', 'stick', 1.32, -0.19, { length: 0.66 }),
        piece('equals-b', 'stick', 1.32, 0.19, { length: 0.66 }),
      );
      return {
        items,
        wide: true,
        tally: '9 − 8 = 9 ?',
        controls: s.list.size ? [choice('undo', 'Đặt lại')] : [],
      };
    },
    act(s, id) {
      if (id === 'undo') { s.list.clear(); return 'step'; }
      if (!id.startsWith('digit-')) return slip(s);
      if (s.list.has(id)) { s.list.clear(); return 'step'; }
      s.list = new Set([id]);
      if (id === 'digit-1-middle') return finish(s, '9 − 0 = 9');
      return slip(s);
    },
  },

  squares: {
    view(s) {
      const scale = 1.75;
      const openSquares = remainingSquares(s.list);
      return {
        items: [
          ...openSquares.filter(sq => !sq.outer).map((sq, i) => piece('tile-' + i, 'tile', sq.x * scale, sq.z * scale)),
          ...squareEdges.map(edge => piece(edge.id, 'stick', edge.x * scale, edge.z * scale, {
            tall: edge.tall,
            length: scale - 0.06,
            removed: s.list.has(edge.id),
            label: 'Que ' + edge.id,
          })),
        ],
        tally: `Còn ${openSquares.length} hình vuông`,
        controls: s.list.size ? [choice('undo', 'Đặt lại')] : [],
      };
    },
    act(s, id) {
      if (id === 'undo') { s.list.clear(); return 'step'; }
      if (!squareEdges.some(e => e.id === id)) return slip(s);
      if (s.list.delete(id)) return 'step';
      if (s.list.size === 2) return slip(s);
      s.list.add(id);
      if (s.list.size < 2) return 'step';
      return remainingSquares(s.list).length === 2 ? finish(s, '2 hình vuông ✓') : slip(s);
    },
  },

  cubes: {
    view(s) {
      const items = [0, 1].flatMap(g => Array.from({ length: 8 }, (_, i) => {
        const base = g ? 2.3 : -2.3;
        const x = s.phase ? base + ((i % 4) - 1.5) * 0.85 : base + ((i % 2) - 0.5) * 0.82;
        const z = s.phase ? (Math.floor(i / 4) - 0.5) * 1.06 : g ? (Math.floor(i / 2) % 2 - 0.5) * 0.82 : 0.1;
        const y = s.phase ? 0.1 : (g ? Math.floor(i / 4) : Math.floor(i / 2)) * 0.78;
        const id = `cube-${g}-${i}`;
        const stamped = s.phase ? s.list.get(id) : null;
        return piece(id, 'cube', x, z, {
          y,
          color: g ? 'violet' : 'peach',
          stamped,
          label: s.phase ? 'Đếm khối' : null,
          badge: stamped ? String(stamped) : null,
        });
      }));
      return {
        items,
        tally: s.phase ? 'Đếm từng khối rồi so sánh' : 'Bên nào nhiều khối hơn?',
        controls: s.phase
          ? [choice('different', 'Khác nhau'), choice('same', 'Bằng nhau (8 = 8)', { primary: true })]
          : [choice('spread', '💥 Tách rời 3D', { primary: true })],
      };
    },
    act(s, id) {
      if (id === 'spread') {
        s.phase = 1;
        s.list = new Map();
        return 'prompt';
      }
      if (s.phase && id.startsWith('cube-')) {
        if (s.list.has(id)) return 'step';
        const g = id[5];
        const count = 1 + Array.from(s.list.keys()).filter(k => k[5] === g).length;
        s.list.set(id, count);
        return 'count-' + count;
      }
      if (s.phase && id === 'same') return finish(s, '8 = 8');
      return slip(s);
    },
  },

  dice: {
    // Workbook p.71 Bài 2: Top = 5, Front = 6, Right = 4
    init(s) {
      s.stages = [
        { face: 'top', label: 'Mặt TRÊN có mấy chấm?', answer: 5, opts: [4, 5, 6] },
        { face: 'front', label: 'Mặt TRƯỚC có mấy chấm?', answer: 6, opts: [4, 5, 6] },
        { face: 'right', label: 'Mặt BÊN PHẢI có mấy chấm?', answer: 4, opts: [4, 5, 6] },
      ];
      s.inspected = false;
    },
    view(s) {
      const st = s.stages[Math.min(s.phase, 2)];
      return {
        items: [
          piece('dice', 'dice', 0, 0.1, {
            focusFace: st.face,
            inspected: s.inspected,
            label: 'Xoay soi xúc xắc',
            highlight: !s.inspected,
          }),
        ],
        tally: st.label,
        controls: numbers(...st.opts),
      };
    },
    act(s, id) {
      const st = s.stages[s.phase];
      if (id === 'dice') {
        s.inspected = !s.inspected;
        return 'step';
      }
      if (id === 'number-' + st.answer) {
        s.inspected = false;
        if (s.phase < 2) {
          s.phase += 1;
          return 'prompt';
        }
        return finish(s, 'Trên 5  |  Trước 6  |  Phải 4');
      }
      return slip(s);
    },
  },

  row: {
    view(s) {
      return {
        items: row(crewGroups.length, 1.32).map((x, i) => {
          const group = crewGroups[i];
          const badge = group === 'boy' ? 'Nam' : 'Nữ';
          const name = i === 4 ? 'Việt' : null;
          return piece('person-' + i, 'villager', x, s.phase && group === 'girl' ? -1.6 : 0.45, {
            variant: i,
            group,
            name,
            badge,
            label: name ? 'Việt, bạn nam' : 'Bạn ' + badge.toLowerCase(),
          });
        }),
        tally: 'Việt là bạn NAM thứ mấy?',
        controls: [choice('filter', s.phase ? 'Cả hàng' : 'Chỉ bạn nam', { primary: !s.phase }), ...numbers(2, 3, 5)],
      };
    },
    act(s, id) {
      if (id === 'filter') { s.phase = 1 - s.phase; return 'step'; }
      if (id.startsWith('person-')) {
        const index = Number(id.slice(7));
        return 'voice-row-' + (index === 4 ? 'viet' : crewGroups[index]);
      }
      if (id === 'number-3') return finish(s, 'Việt: Bạn nam thứ 3');
      return slip(s);
    },
  },

  'boss-imu': {
    init(s, king) {
      s.bossHp = 3;
      s.cfg = { king };
      s.cmpStep = 0;
      s.algStep = 0; // 0: find circle (● + ● = 10 -> 5), 1: find triangle (8 - ● = ▲ -> 3)
      s.breakMsg = '';
    },
    view(s) {
      if (s.phase === 0) {
        const second = s.cfg.king && s.cmpStep === 1;
        const leftVal = second ? 2 : 7;
        const rightExpr = second ? '10 − 8' : '2 + 4';
        const rightVal = second ? 2 : 6;
        return {
          bossHp: 3,
          bossMaxHp: 3,
          items: [
            piece('imu-left', 'scale-side', -2.6, 0.1, { count: leftVal, color: 'gold', badge: String(leftVal) }),
            piece('imu-mid', 'scale-mid', 0, 0.1, { badge: '?' }),
            piece('imu-right', 'scale-side', 2.6, 0.1, { count: rightVal, color: 'sky', badge: rightExpr }),
          ],
          tally: `${leftVal}  [ ? ]  ${rightExpr}`,
          controls: [choice('cmp-gt', '>'), choice('cmp-eq', '='), choice('cmp-lt', '<')],
          breakText: s.breakMsg,
        };
      }
      if (s.phase === 1) {
        if (s.algStep === 0) {
          return {
            bossHp: 2,
            bossMaxHp: 3,
            items: [
              piece('orb-a', 'shape-orb', -2.1, 0, { orbKind: 'circle', badge: '●' }),
              piece('orb-plus', 'plus-badge', 0, 0, { badge: '+' }),
              piece('orb-b', 'shape-orb', 2.1, 0, { orbKind: 'circle', badge: '●' }),
            ],
            tally: '● + ● = 10  →  ● = ?',
            controls: numbers(4, 5, 6),
            breakText: s.breakMsg,
          };
        }
        return {
          bossHp: 2,
          bossMaxHp: 3,
          items: [
            piece('orb-8', 'scale-side', -2.4, 0, { count: 8, color: 'gold', badge: '8' }),
            piece('orb-c5', 'shape-orb', 0, 0, { orbKind: 'circle', badge: '● = 5' }),
            piece('orb-tri', 'shape-orb', 2.4, 0, { orbKind: 'triangle', badge: '▲ = ?' }),
          ],
          tally: '8 − 5 = ▲  →  ▲ = ?',
          controls: numbers(2, 3, 5),
          breakText: s.breakMsg,
        };
      }
      return {
        bossHp: 1,
        bossMaxHp: 3,
        items: [
          piece('tower', 'socket', -2.85, -0.95, {
            label: `Hải đăng ${s.left} trên 6`,
            badge: `${s.left}/6`,
            highlight: s.left < 6,
            color: 'gold',
            charge: s.left,
          }),
          piece('dock', 'socket', 2.85, -0.95, {
            label: `Bến tàu ${s.right} trên 4`,
            badge: `${s.right}/4`,
            highlight: s.right < 4,
            color: 'sky',
            charge: s.right,
          }),
          ...row(10 - s.left - s.right, 0.72).map((x, i) => piece('charge-' + i, 'gem', x, 1.85, {
            label: 'Ngọc Mặt Trời', drag: true, color: 'gold',
          })),
        ],
        tally: `Hải đăng ${s.left}/6  |  Bến ${s.right}/4`,
        breakText: s.breakMsg,
      };
    },
    act(s, id, target) {
      s.breakMsg = '';
      if (s.phase === 0) {
        const second = s.cfg.king && s.cmpStep === 1;
        const expected = second ? 'cmp-eq' : 'cmp-gt';
        if (id === expected) {
          if (s.cfg.king && s.cmpStep === 0) {
            s.cmpStep = 1;
            return 'step';
          }
          s.phase = 1;
          s.bossHp = 2;
          return 'boss-hit';
        }
        s.breakMsg = second ? 'Tính bên phải: 10 trừ 8 bằng 2 nhé!' : 'Tính bên phải: 2 cộng 4 bằng 6. So sánh 7 với 6 nhé!';
        return slip(s, 'retry', s.breakMsg);
      }
      if (s.phase === 1) {
        if (s.algStep === 0) {
          if (id === 'number-5') {
            s.algStep = 1;
            return 'prompt';
          }
          s.breakMsg = 'Hai số giống nhau cộng lại bằng 10 là mấy cộng mấy?';
          return slip(s, 'retry', s.breakMsg);
        }
        if (id === 'number-3') {
          s.phase = 2;
          s.bossHp = 1;
          return 'boss-hit';
        }
        s.breakMsg = '8 bớt đi 5 còn lại mấy?';
        return slip(s, 'retry', s.breakMsg);
      }
      if (id.startsWith('charge-')) {
        if (!target) return 'selected';
        id = target;
      }
      if (id === 'tower' && s.left < 6) s.left += 1;
      else if (id === 'dock' && s.right < 4) s.right += 1;
      else return slip(s);
      if (s.left === 6 && s.right === 4) {
        s.bossHp = 0;
        return finish(s, '6 + 4 = 10  —  NIKA THẮNG IMU!');
      }
      return 'step';
    },
  },
};

export function makeQuest(id, difficulty = 'normal') {
  const phase = phases[id];
  if (!phase) throw new Error('Unknown quest: ' + id);
  const state = {
    phase: 0,
    list: new Set(),
    left: 0,
    right: 0,
    shields: 3,
    result: '',
    lastBreak: '',
    bossHp: 0,
  };
  phase.init?.(state, difficulty === 'king');

  return {
    get result() { return state.result; },
    get phase() { return state.phase; },
    get shields() { return state.shields; },
    get lastBreak() { return state.lastBreak; },
    get bossHp() { return state.bossHp; },
    view() { return phase.view(state); },
    act(actionId, target) {
      if (state.result) return 'closed';
      const { items, controls = [] } = phase.view(state);
      const entry = items.find(item => item.id === actionId && item.label)
        || controls.find(control => control.id === actionId);
      if (!entry || (target && !items.some(item => item.id === target))) {
        return slip(state);
      }
      return phase.act(state, actionId, target);
    },
  };
}

export function calcReward(shields, gear) {
  const stars = Math.max(1, Math.min(3, shields));
  const coins = stars * 50 * (gear === 'glove' ? 2 : 1);
  return { stars, coins };
}

export function readProgress(storage, key = STORAGE_KEY) {
  const initial = {
    next: 0,
    gear: null,
    bonus: false,
    stars: 0,
    coins: 0,
    difficulty: 'normal',
    chests: [],
  };
  try {
    const saved = JSON.parse(storage.getItem(key));
    if (saved?.version !== 1 || !Number.isInteger(saved.next) || saved.next < 0 || saved.next > quests.length) {
      return initial;
    }
    const gear = saved.gear === 'compass' || saved.gear === 'glove' ? saved.gear : null;
    const difficulty = saved.difficulty === 'king' ? 'king' : 'normal';
    const stars = Number.isInteger(saved.stars) && saved.stars >= 0 ? saved.stars : 0;
    const coins = Number.isInteger(saved.coins) && saved.coins >= 0 ? saved.coins : 0;
    const chests = Array.isArray(saved.chests) ? saved.chests.filter(n => Number.isInteger(n)) : [];
    return {
      next: saved.next,
      gear: saved.next > 0 ? gear : null,
      bonus: saved.next > 0 && Boolean(gear && saved.bonus),
      stars,
      coins,
      difficulty,
      chests,
    };
  } catch {
    return initial;
  }
}

export function writeProgress(storage, progress, key = STORAGE_KEY) {
  storage.setItem(key, JSON.stringify({ version: 1, ...progress }));
}
