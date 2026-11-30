export const quests = [
  { id: 'bridge', title: 'Cầu Gỗ Mưa', area: 0 },
  { id: 'swap', title: 'Bến Gỗ', area: 0 },
  { id: 'zero', title: 'Giỏ Rỗng', area: 0 },
  { id: 'merge', title: 'Thuyền Pin', area: 0 },
  { id: 'meals', title: 'Bếp Làng', area: 1 },
  { id: 'apples', title: 'Vườn Táo', area: 1 },
  { id: 'candles', title: 'Làng Đèn', area: 1 },
  { id: 'supplies', title: 'Kho Tiếp Tế', area: 1 },
  { id: 'equation', title: 'Biển Xưởng', area: 2 },
  { id: 'squares', title: 'Cửa Kho', area: 2 },
  { id: 'cubes', title: 'Đảo Khối Vuông', area: 3 },
  { id: 'dice', title: 'Đảo Xúc Xắc', area: 3 },
  { id: 'row', title: 'Đội Thủy Thủ', area: 3 },
  { id: 'beacon', title: 'Hải Đăng', area: 4 },
];

export const areaNames = ['Bến Gỗ', 'Làng Đèn', 'Xưởng Que Tính', 'Đảo Xúc Xắc', 'Hải Đăng'];
export const position = index => index * 13;

const row = (count, gap = 1) => Array.from({ length: count }, (_, i) => (i - (count - 1) / 2) * gap);
const piece = (id, kind, x, z, options = {}) => ({ id, kind, x, z, ...options });
const choice = (id, label) => ({ id, label });
const numbers = (...values) => values.map(n => choice('number-' + n, String(n)));
const crewGroups = ['boy', 'girl', 'boy', 'girl', 'boy', 'girl'];

export const squareEdges = [
  ...Array.from({ length: 6 }, (_, i) => ({
    id: 'h' + i, x: i % 2 - 0.5, z: Math.floor(i / 2) - 1, tall: false,
  })),
  ...Array.from({ length: 6 }, (_, i) => ({
    id: 'v' + i, x: Math.floor(i / 2) - 1, z: i % 2 - 0.5, tall: true,
  })),
];

const squares = [
  { edges: ['h0', 'h2', 'v0', 'v2'], x: -0.5, z: -0.5 },
  { edges: ['h1', 'h3', 'v2', 'v4'], x: 0.5, z: -0.5 },
  { edges: ['h2', 'h4', 'v1', 'v3'], x: -0.5, z: 0.5 },
  { edges: ['h3', 'h5', 'v3', 'v5'], x: 0.5, z: 0.5 },
  { edges: ['h0', 'h1', 'h4', 'h5', 'v0', 'v1', 'v4', 'v5'], x: 0, z: 0, outer: true },
];

export function remainingSquares(removed) {
  return squares.filter(square => square.edges.every(id => !removed.has(id)));
}

const segments = {
  top: [0, -1, false], middle: [0, 0, false], bottom: [0, 1, false],
  upperLeft: [-0.47, -0.52, true], upperRight: [0.47, -0.52, true],
  lowerLeft: [-0.47, 0.52, true], lowerRight: [0.47, 0.52, true],
};
const nine = Object.keys(segments).filter(id => id !== 'lowerLeft');
const phases = {
  bridge: {
    view(s) {
      const placed = new Set([0, 1, 2, 3, 4, ...s.list]);
      const planks = Array.from({ length: 8 }, (_, i) => piece('slot-' + i,
        placed.has(i) ? 'plank' : 'empty-plank', bridgeX(i), 0,
        { label: placed.has(i) ? null : 'Ô trống ' + (i + 1), y: 0.06, highlight: !placed.has(i) }));
      const supplies = row(3 - s.list.size, 1.05).map((x, i) => piece('supply-' + i, 'plank', x - 2.7, 2.35,
        { label: 'Ván gỗ', drag: true }));
      return { items: [...planks, ...supplies], tally: placed.size + ' / 8' };
    },
    act(s, id, target) {
      if (id.startsWith('supply-')) {
        if (!target) return 'selected';
        id = target;
      }
      if (!/^slot-[567]$/.test(id)) return 'retry';
      const n = Number(id.slice(5));
      if (s.list.has(n)) return 'retry';
      s.list.add(n);
      return s.list.size === 3 ? finish(s, '5 + 3 = 8') : 'step';
    },
  },
  swap: {
    view(s) {
      const groups = s.phase ? [5, 2] : [2, 5];
      const colors = s.phase ? ['peach', 'sky'] : ['sky', 'peach'];
      const items = groups.flatMap((count, group) => row(count, 0.7)
        .map((x, i) => piece('block-' + group + '-' + i, 'block', x + (group ? 2.45 : -2.45), -0.25,
          { color: colors[group] })));
      items.push(piece('swap', 'turntable', 0, 1.15, { label: 'Đổi chỗ', badge: '↔', highlight: !s.phase }));
      return { items, controls: s.phase ? numbers(5, 7, 8) : [], tally: groups.join(' + ') };
    },
    act(s, id) {
      if (id === 'swap') { s.phase = 1 - s.phase; return s.phase ? 'prompt' : 'step'; }
      return s.phase && id === 'number-7' ? finish(s, '2 + 5 = 5 + 2 = 7') : 'retry';
    },
  },
  zero: {
    view(s) {
      return {
        items: [
          piece('basket-full', 'basket', -2.5, 0.05),
          piece('basket-empty', 'basket', 2.5, 0.05, {
            label: s.phase ? null : 'Giỏ rỗng', badge: '0', drag: true, highlight: !s.phase, tilt: s.phase,
          }),
          ...row(6, 0.36).map((x, i) => piece('berry-' + i, 'apple', x - 2.5, 0.06, { y: 0.64 })),
        ],
        controls: s.phase ? numbers(0, 6, 9) : [],
        note: s.phase ? '6 + 0' : '',
      };
    },
    act(s, id, target) {
      if (!s.phase && id === 'basket-empty') {
        if (target && target !== 'basket-full') return 'retry';
        s.phase = 1;
        return 'prompt';
      }
      return s.phase && id === 'number-6' ? finish(s, '6 + 0 = 6') : 'retry';
    },
  },
  merge: {
    view(s) {
      const groups = [3, 2, 3];
      const items = groups.flatMap((n, g) => row(n, 0.65).map((x, i) =>
        piece('cell-' + g + '-' + i, 'gem', s.list.has(g) ? (groups.slice(0, g).reduce((a, b) => a + b, 0) + i - 3.5) * 0.85
          : x + (g - 1) * 2.8, s.list.has(g) ? -1.38 : 1.0,
        { color: ['sky', 'gold', 'peach'][g], label: i === 0 && !s.list.has(g) ? 'Nhóm ' + n : null,
          badge: i === 0 && !s.list.has(g) ? String(n) : null, highlight: !s.list.has(g) })));
      return { items, tally: s.list.size === 3 ? '3 + 2 + 3' : '', controls: s.list.size === 3 ? numbers(5, 8, 10) : [] };
    },
    act(s, id) {
      if (id.startsWith('cell-')) {
        s.list.add(Number(id[5]));
        return s.list.size === 3 ? 'prompt' : 'step';
      }
      return s.list.size === 3 && id === 'number-8' ? finish(s, '3 + 2 + 3 = 8') : 'retry';
    },
  },
  meals: {
    view(s) {
      return {
        items: [
          ...row(6, 1.22).map((x, i) => piece('guest-' + i, 'villager', x, -0.85, { variant: i })),
          ...row(6, 1.22).map((x, i) => piece('plate-' + i, 'plate', x, 0.65, {
            filled: s.list.has(i), label: s.list.size < 4 && !s.list.has(i) ? 'Đĩa trống ' + (i + 1) : null,
            highlight: s.list.size < 4 && !s.list.has(i),
          })),
          ...row(4 - s.list.size, 0.72).map((x, i) => piece('meal-' + i, 'meal', x, 2.05,
            { label: 'Phần ăn', drag: true })),
        ],
        controls: s.list.size === 4 ? numbers(1, 2, 4) : [],
      };
    },
    act(s, id, target) {
      if (id.startsWith('meal-')) {
        if (!target) return 'selected';
        id = target;
      }
      if (s.list.size < 4 && /^plate-[0-5]$/.test(id)) {
        s.list.add(Number(id[6]));
        return s.list.size === 4 ? 'prompt' : 'step';
      }
      return s.list.size === 4 && id === 'number-2' ? finish(s, '6 − 4 = 2') : 'retry';
    },
  },
  apples: {
    view(s) {
      const fruit = [[-2.5, 0.1], [-1.4, -0.8], [-0.3, -1.15], [1, -1.05], [2.3, -0.55], [1.6, 0.65], [0, 0.65]];
      return {
        items: [piece('tree', 'canopy', 0, -0.45), piece('basket', 'basket', 0, 2.4),
          ...fruit.map(([x, z], i) => s.list.has(i)
            ? piece('apple-' + i, 'apple', (Array.from(s.list).indexOf(i) - 0.5) * 0.47, 2.4, { y: 0.67 })
            : piece('apple-' + i, 'apple', x, z, { y: 0.74, label: s.list.size < 2 ? 'Táo ' + (i + 1) : null, drag: true, highlight: s.list.size < 2 })),
        ],
        controls: s.list.size === 2 ? numbers(2, 5, 7) : [],
      };
    },
    act(s, id, target) {
      if (s.list.size < 2 && /^apple-[0-6]$/.test(id)) {
        if (target && target !== 'basket') return 'retry';
        s.list.add(Number(id[6]));
        return s.list.size === 2 ? 'prompt' : 'step';
      }
      return s.list.size === 2 && id === 'number-5' ? finish(s, '7 − 2 = 5') : 'retry';
    },
  },
  candles: {
    view(s) {
      return {
        items: row(8, 0.91).map((x, i) => piece('candle-' + i, 'candle', x, i % 2 ? 0.25 : -0.22, {
          lit: !s.list.has(i), label: s.phase === 1 && !s.list.has(i) ? 'Tắt nến ' + (i + 1) : null,
          highlight: s.phase === 1 && !s.list.has(i),
        })),
        controls: s.phase === 0 ? [choice('keep', 'Giữ nguyên')] : s.list.size === 8 ? numbers(0, 1, 8) : [],
        tally: s.phase === 0 ? '8 − 0' : s.list.size === 8 ? '8 − 8' : '',
      };
    },
    act(s, id) {
      if (s.phase === 0 && id === 'keep') { s.phase = 1; return 'prompt'; }
      if (s.phase === 1 && /^candle-[0-7]$/.test(id)) {
        s.list.add(Number(id[7]));
        if (s.list.size < 8) return 'step';
        s.phase = 2;
        return 'prompt';
      }
      return s.phase === 2 && id === 'number-0' ? finish(s, '8 − 0 = 8   ·   8 − 8 = 0') : 'retry';
    },
  },
  supplies: {
    view(s) {
      const stored = s.phase ? 7 - s.list.size : 4 + s.list.size;
      const items = row(7, 0.94).map((x, i) => {
        const filled = i < 4 || (s.phase ? !s.list.has(i) : s.list.has(i));
        const canTouch = i >= 4 && filled === Boolean(s.phase);
        return piece('cargo-' + i, filled ? 'block' : 'plate', x, 0.14, {
          color: i < 4 ? 'sky' : 'peach',
          label: canTouch ? (s.phase ? 'Gửi kiện ' : 'Chỗ trống ') + (i + 1) : null,
          highlight: canTouch,
        });
      });
      return { items, tally: s.phase ? '7 − 3' : '4 + 3', controls: s.phase && stored === 4 ? numbers(3, 4, 7) : [] };
    },
    act(s, id) {
      if (id.startsWith('cargo-')) {
        const n = Number(id.slice(6));
        if (s.phase && n < 4) return 'retry';
        s.list.add(n);
        if (s.list.size < 3) return 'step';
        if (s.phase) return 'prompt';
        s.list.clear();
        s.phase = 1;
        return 'prompt';
      }
      return s.phase && s.list.size === 3 && id === 'number-4' ? finish(s, '4 + 3 = 7   ·   7 − 3 = 4') : 'retry';
    },
  },
  equation: {
    view(s) {
      const items = [-2.65, 0, 2.65].flatMap((dx, digit) =>
        (digit === 1 ? Object.keys(segments) : nine).map(segment => {
          const [x, z, tall] = segments[segment];
          const id = 'digit-' + digit + '-' + segment;
          return piece(id, 'stick', x + dx, z, { tall, removed: s.list.has(id), length: 0.88, label: 'Que ' + (digit + 1) + ' · ' + segment });
        }));
      items.push(piece('minus', 'stick', -1.34, 0, { length: 0.66 }),
        piece('equals-a', 'stick', 1.32, -0.19, { length: 0.66 }),
        piece('equals-b', 'stick', 1.32, 0.19, { length: 0.66 }));
      return { items, tally: '', wide: true, controls: s.list.size ? [choice('undo', 'Đặt lại')] : [] };
    },
    act(s, id) {
      if (id === 'undo') { s.list.clear(); return 'step'; }
      if (!id.startsWith('digit-')) return 'retry';
      if (s.list.has(id)) { s.list.clear(); return 'step'; }
      s.list = new Set([id]);
      return id === 'digit-1-middle' ? finish(s, '9 − 0 = 9') : 'retry';
    },
  },
  squares: {
    view(s) {
      const scale = 1.75;
      return {
        items: [
          ...remainingSquares(s.list).filter(square => !square.outer).map((square, i) =>
            piece('tile-' + i, 'tile', square.x * scale, square.z * scale)),
          ...squareEdges.map(edge => piece(edge.id, 'stick', edge.x * scale, edge.z * scale,
            { tall: edge.tall, length: scale - 0.06, removed: s.list.has(edge.id), label: 'Que ' + edge.id })),
        ],
        controls: s.list.size ? [choice('undo', 'Đặt lại')] : [],
      };
    },
    act(s, id) {
      if (id === 'undo') { s.list.clear(); return 'step'; }
      if (!squareEdges.some(edge => edge.id === id)) return 'retry';
      if (s.list.delete(id)) return 'step';
      if (s.list.size === 2) return 'retry';
      s.list.add(id);
      if (s.list.size < 2) return 'step';
      return remainingSquares(s.list).length === 2 ? finish(s, '2 hình vuông') : 'retry';
    },
  },
  cubes: {
    view(s) {
      const items = [0, 1].flatMap(g => Array.from({ length: 8 }, (_, i) => {
        const base = g ? 2.2 : -2.2;
        const x = s.phase ? base + (i % 4 - 1.5) * 0.83 : base + (i % 2 - 0.5) * 0.8;
        const z = s.phase ? (Math.floor(i / 4) - 0.5) * 1.06 : g ? (Math.floor(i / 2) % 2 - 0.5) * 0.8 : 0.12;
        const y = s.phase ? 0.1 : (g ? Math.floor(i / 4) : Math.floor(i / 2)) * 0.73;
        const id = 'cube-' + g + '-' + i;
        return piece(id, 'block', x, z, { y, color: g ? 'violet' : 'peach',
          label: s.phase ? 'Đếm khối' : null, badge: s.list.has(id) ? String(s.list.get(id)) : null });
      }));
      return { items, controls: s.phase ? [choice('different', 'Khác'), choice('same', 'Bằng nhau')] : [choice('spread', 'Tách khối')] };
    },
    act(s, id) {
      if (id === 'spread') { s.phase = 1; s.list = new Map(); return 'prompt'; }
      if (s.phase && id.startsWith('cube-')) {
        if (s.list.has(id)) return 'step';
        const group = id[5];
        const count = 1 + Array.from(s.list.keys()).filter(key => key[5] === group).length;
        s.list.set(id, count);
        return 'count-' + count;
      }
      return s.phase && id === 'same' ? finish(s, '8 = 8') : 'retry';
    },
  },
  dice: {
    view(s) {
      return {
        items: [piece('dice', 'dice', 0, 0.1, { face: s.list.size, label: s.list.size < 3 ? 'Xoay xúc xắc' : null,
          highlight: s.list.size < 3 })],
        controls: s.list.size === 3 ? numbers(2, 3, 5) : [],
      };
    },
    act(s, id) {
      if (id === 'dice' && s.list.size < 3) {
        s.list.add(s.list.size);
        return s.list.size === 3 ? 'prompt' : 'step';
      }
      return s.list.size === 3 && id === 'number-3' ? finish(s, '3 mặt') : 'retry';
    },
  },
  row: {
    view(s) {
      return {
        items: row(crewGroups.length, 1.28).map((x, i) => {
          const group = crewGroups[i];
          const badge = group === 'boy' ? 'Nam' : 'Nữ';
          const name = i === 4 ? 'Việt' : null;
          return piece('person-' + i, 'villager', x, s.phase && group === 'girl' ? -1.55 : 0.45, {
            variant: i, group, name, badge, label: name ? 'Việt, bạn nam' : 'Bạn ' + badge.toLowerCase(),
          });
        }),
        controls: [choice('filter', s.phase ? 'Cả hàng' : 'Bạn nam'), ...numbers(2, 3, 5)],
      };
    },
    act(s, id) {
      if (id === 'filter') { s.phase = 1 - s.phase; return 'step'; }
      if (id.startsWith('person-')) {
        const index = Number(id.slice(7));
        return 'voice-row-' + (index === 4 ? 'viet' : crewGroups[index]);
      }
      return id === 'number-3' ? finish(s, 'Thứ 3') : 'retry';
    },
  },
  beacon: {
    view(s) {
      const items = [
        piece('tower', 'socket', -2.75, -0.95, { label: 'Hải đăng ' + s.left + ' trên 6',
          badge: s.left + '/6', highlight: s.left < 6, color: 'gold', charge: s.left }),
        piece('dock', 'socket', 2.75, -0.95, { label: 'Bến thuyền ' + s.right + ' trên 4',
          badge: s.right + '/4', highlight: s.right < 4, color: 'sky', charge: s.right }),
        ...row(10 - s.left - s.right, 0.7).map((x, i) => piece('charge-' + i, 'gem', x, 1.8,
          { label: 'Viên sáng', drag: true, color: 'gold' })),
      ];
      return { items };
    },
    act(s, id, target) {
      if (id.startsWith('charge-')) {
        if (!target) return 'selected';
        id = target;
      }
      if (id === 'tower' && s.left < 6) s.left += 1;
      else if (id === 'dock' && s.right < 4) s.right += 1;
      else return 'retry';
      return s.left === 6 && s.right === 4 ? finish(s, '6 + 4 = 10') : 'step';
    },
  },
};

export function bridgeX(i) {
  return -1.1 + i * 1.05;
}

function finish(state, result) {
  state.result = result;
  return 'complete';
}

export function makeQuest(id) {
  const phase = phases[id];
  if (!phase) throw new Error('Unknown quest: ' + id);
  const state = { phase: 0, list: new Set(), left: 0, right: 0, result: '' };

  return {
    get result() { return state.result; },
    get phase() { return state.phase; },
    view() { return phase.view(state); },
    act(id, target) {
      if (state.result) return 'closed';
      const { items, controls = [] } = phase.view(state);
      const entry = items.find(item => item.id === id && item.label) || controls.find(control => control.id === id);
      if (!entry || (target && !items.some(item => item.id === target))) return 'retry';
      return phase.act(state, id, target);
    },
  };
}

export function readProgress(storage, key) {
  const initial = { next: 0, gear: null, bonus: false };
  try {
    const saved = JSON.parse(storage.getItem(key));
    if (saved?.version !== 1 || !Number.isInteger(saved.next) || saved.next < 0 || saved.next > quests.length) {
      return initial;
    }
    const gear = saved.gear === 'lamp' || saved.gear === 'glove' ? saved.gear : null;
    return { next: saved.next, gear: saved.next > 0 ? gear : null, bonus: saved.next > 0 && Boolean(gear && saved.bonus) };
  } catch {
    return initial;
  }
}
