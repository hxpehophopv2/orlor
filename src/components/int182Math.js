// Pure math behind the INT182 class 6 widgets. int182Math.check.mjs asserts the numbers printed on the lecture slides.

// Slide 7: age, income ($1000s), likes sports.
export const PEOPLE = [
  { n: 'A', age: 25, inc: 30, yes: true },
  { n: 'B', age: 35, inc: 50, yes: false },
  { n: 'C', age: 45, inc: 70, yes: false },
  { n: 'D', age: 20, inc: 25, yes: true },
  { n: 'E', age: 30, inc: 40, yes: true },
  { n: 'F', age: 50, inc: 80, yes: false },
];

// Euclidean distance, nearest first. Equal distances keep table order.
export function knn(q, k, people = PEOPLE) {
  const ranked = people
    .map((p) => ({ ...p, d: Math.hypot(p.age - q.age, p.inc - q.inc) }))
    .sort((a, b) => a.d - b.d);
  const near = ranked.slice(0, k);
  const yes = near.filter((p) => p.yes).length;
  return { near, yes, no: k - yes, label: yes > k - yes };
}

// Gini = 1 - sum(p^2) for a group with `high` High and `low` Low houses.
export function gini(high, low) {
  const n = high + low;
  if (!n) return 0;
  return 1 - (high / n) ** 2 - (low / n) ** 2;
}

// Weighted Gini after splitting 10 houses (5 High, 5 Low) by neighborhood.
// `h` is how many of the 5 "Good" houses are High; the other branch holds the rest.
export function weightedGini(h, good = 5, total = 10, highAll = 5) {
  const rest = total - good;
  const hRest = highAll - h;
  return (good / total) * gini(h, good - h) + (rest / total) * gini(hRest, rest - hRest);
}

// Slide 68: play golf. [outlook, temp, humidity, windy, play]
export const GOLF = [
  ['Rainy', 'Hot', 'High', false, 'No'], ['Rainy', 'Hot', 'High', true, 'No'],
  ['Overcast', 'Hot', 'High', false, 'Yes'], ['Sunny', 'Mild', 'High', false, 'Yes'],
  ['Sunny', 'Cool', 'Normal', false, 'Yes'], ['Sunny', 'Cool', 'Normal', true, 'No'],
  ['Overcast', 'Cool', 'Normal', true, 'Yes'], ['Rainy', 'Mild', 'High', false, 'No'],
  ['Rainy', 'Cool', 'Normal', false, 'Yes'], ['Sunny', 'Mild', 'Normal', false, 'Yes'],
  ['Rainy', 'Mild', 'Normal', true, 'Yes'], ['Overcast', 'Mild', 'High', true, 'Yes'],
  ['Overcast', 'Hot', 'Normal', false, 'Yes'], ['Sunny', 'Mild', 'High', true, 'No'],
];

// x = [outlook, temp, humidity, windy]. Returns the likelihood fractions and the product per class.
export function bayes(x, rows = GOLF) {
  const out = {};
  for (const c of ['Yes', 'No']) {
    const inC = rows.filter((r) => r[4] === c);
    const parts = x.map((v, i) => [inC.filter((r) => r[i] === v).length, inC.length]);
    const prior = [inC.length, rows.length];
    const score = parts.reduce((a, [n, d]) => a * (n / d), prior[0] / prior[1]);
    out[c] = { parts, prior, score };
  }
  const sum = out.Yes.score + out.No.score;
  out.Yes.share = out.Yes.score / sum;
  out.No.share = out.No.score / sum;
  out.label = out.Yes.score > out.No.score ? 'Yes' : 'No';
  return out;
}

export const sigmoid = (z) => 1 / (1 + Math.exp(-z));

// Slide 29 gives data but no coefficients. These put the 0.5 point at 2.75 minutes,
// halfway between the last No (2.5) and the first Yes (3.0).
export const CLICK_B0 = -5.5;
export const CLICK_B1 = 2;
export const clickProb = (t) => sigmoid(CLICK_B0 + CLICK_B1 * t);

// Toy pond: score = how fish-like the item looks to the model. Net catches score >= cut.
export const POND = [
  [0.95, 1], [0.9, 1], [0.85, 1], [0.8, 1], [0.7, 1], [0.6, 1], [0.45, 1], [0.3, 1],
  [0.75, 0], [0.55, 0], [0.4, 0], [0.25, 0], [0.2, 0], [0.15, 0], [0.1, 0], [0.05, 0],
];

export function pond(cut) {
  let tp = 0, fp = 0, fn = 0, tn = 0;
  for (const [s, fish] of POND) {
    const caught = s >= cut;
    if (fish && caught) tp++;
    else if (fish) fn++;
    else if (caught) fp++;
    else tn++;
  }
  const r = (a, b) => (b ? a / b : 0);
  return { tp, fp, fn, tn, accuracy: r(tp + tn, POND.length), recall: r(tp, tp + fn), precision: r(tp, tp + fp) };
}

/* ---------- Class 7 ---------- */

// All the class 7 metrics from one 2x2 matrix. A zero denominator gives null, shown as n/a.
export function metrics(tp, fn, fp, tn) {
  const r = (a, b) => (b ? a / b : null);
  const precision = r(tp, tp + fp);
  const recall = r(tp, tp + fn);
  const both = precision != null && recall != null && precision + recall > 0;
  return {
    accuracy: r(tp + tn, tp + fn + fp + tn),
    error: r(fp + fn, tp + fn + fp + tn),
    recall,
    specificity: r(tn, tn + fp),
    precision,
    f1: both ? (2 * precision * recall) / (precision + recall) : null,
    fpr: r(fp, fp + tn),
    fnr: r(fn, fn + tp),
  };
}

// Slide 29: [predicted, actual] for 12 test rows.
export const EX_ROWS = [
  ['Yes', 'Yes'], ['No', 'No'], ['Yes', 'Yes'], ['Yes', 'No'], ['No', 'Yes'], ['No', 'No'],
  ['No', 'Yes'], ['Yes', 'No'], ['Yes', 'Yes'], ['No', 'No'], ['Yes', 'Yes'], ['No', 'No'],
];
export const cellOf = ([p, a]) => (a === 'Yes' ? (p === 'Yes' ? 'TP' : 'FN') : p === 'Yes' ? 'FP' : 'TN');

// Slide 32 cost matrix: TP -1, FN 100, FP 1, TN 0. `fn` is adjustable.
export const cost = (m, fn = 100) => -m.tp + fn * m.fn + m.fp;
export const M1 = { tp: 150, fn: 40, fp: 60, tn: 250 };
export const M2 = { tp: 250, fn: 45, fp: 5, tn: 200 };
// FN cost where both models cost the same; below it the model with fewer FN is dearer.
export const crossover = (a, b) => (-a.tp + a.fp - (-b.tp + b.fp)) / (b.fn - a.fn);

// Confusion counts for the fish pond (or any [score, isPositive] list) at a cut. `flip` reverses the model.
export function at(items, cut, flip = false) {
  let tp = 0, fn = 0, fp = 0, tn = 0;
  for (const [s, pos] of items) {
    const caught = (flip ? 1 - s : s) >= cut;
    if (pos && caught) tp++;
    else if (pos) fn++;
    else if (caught) fp++;
    else tn++;
  }
  return { tp, fn, fp, tn };
}

// ROC staircase from (0,0) to (1,1): one point per distinct score, loosest net last.
export function rocPoints(items, flip = false) {
  const cuts = [...new Set(items.map(([s]) => (flip ? 1 - s : s)))].sort((a, b) => b - a);
  return [[0, 0], ...cuts.map((c) => {
    const m = at(items, c, flip);
    return [m.fp / (m.fp + m.tn), m.tp / (m.tp + m.fn)];
  })];
}

// Trapezoid area under the ROC points.
export const auc = (pts) => pts.slice(1).reduce((s, [x, y], i) => s + ((x - pts[i][0]) * (y + pts[i][1])) / 2, 0);

// Slide 42: the class column of the 12-row estimation exercise.
export const CV_ROWS = ['Yes', 'Yes', 'No', 'No', 'No', 'Yes', 'No', 'No', 'Yes', 'Yes', 'Yes', 'No'];
// Test rows (1-based) per round; every other row trains. From the lecture.
export const SPLITS = {
  holdout: [[1, 2, 11, 12]],
  repeat: [[1, 2, 11, 12], [1, 2, 6, 7]],
  kfold: [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]],
  strat: [[1, 2, 3, 4], [5, 6, 8, 9], [7, 10, 11, 12]],
  loo: Array.from({ length: 12 }, (_, i) => [i + 1]),
};

/* ---------- Class 8 ---------- */

// Slide 22: Pacman performance measure.
export const PACMAN = [
  ['step', 'Each move', 'เดินหนึ่งก้าว', -1],
  ['food', 'Eat food', 'กินอาหาร', 10],
  ['ghost', 'Eat a scared ghost', 'กินผีที่กำลังกลัว', 200],
  ['win', 'Win', 'ชนะ', 500],
  ['die', 'Eaten by a ghost', 'ถูกผีกิน', -500],
];
export const pacmanScore = (events) => events.reduce((s, k) => s + PACMAN.find(([id]) => id === k)[3], 0);

// Lecture example: an expert system is a list of IF-THEN rules.
export const RULES = [
  { id: 'flu', ifAll: ['fever', 'cough'], then: 'flu' },
  { id: 'strep', ifAll: ['fever', 'sore throat'], then: 'strep throat' },
];
export const firedRules = (symptoms) => RULES.filter((r) => r.ifAll.every((s) => symptoms.includes(s)));

// Illustration only: the lecture gave 10 kg = full cycle and a light load = 0.2, so the membership is kg / 10.
export const washMembership = (kg) => Math.min(1, Math.max(0, kg / 10));

// Slide 25 exercise. Rows and the answer index per environment; null = the slides leave it open.
// Cell source: slide, lecture, or textbook (Russell and Norvig, fig. 2.6).
export const ENV_COLS = ['Pacman', 'Backgammon', 'Diagnosis', 'Taxi'];
export const ENV_ROWS = [
  ['Observable', 'การมองเห็น', 'Fully', 'Partially', 'เห็นทั้งหมด', 'เห็นบางส่วน'],
  ['Agents', 'จำนวน agent', 'Single', 'Multi', 'ตัวเดียว', 'หลายตัว'],
  ['Next state', 'สถานะถัดไป', 'Deterministic', 'Stochastic', 'แน่นอน', 'สุ่ม'],
  ['While it thinks', 'ระหว่างที่คิด', 'Static', 'Dynamic', 'นิ่ง', 'เปลี่ยนไป'],
  ['Values', 'ค่าที่รับ', 'Discrete', 'Continuous', 'ไม่ต่อเนื่อง', 'ต่อเนื่อง'],
];
export const ENV_KEY = [
  [[0, 'slide'], null, null, null, null],
  [[0, 'textbook'], [1, 'textbook'], [1, 'textbook'], [0, 'textbook'], [0, 'textbook']],
  [[1, 'textbook'], [0, 'textbook'], [1, 'textbook'], [1, 'textbook'], [1, 'textbook']],
  [[1, 'lecture'], [1, 'textbook'], [1, 'lecture'], [1, 'textbook'], [1, 'textbook']],
];

/* ---------- Class 9 ---------- */

// Graph search on an adjacency object. 'dfs' takes the newest node (stack), 'bfs' the oldest (queue).
// Each step: the node removed, the frontier after expanding it, and the explored set. The goal is tested on removal.
export function graphSearch(adj, start, goal, mode) {
  const parent = { [start]: null };
  const frontier = [start];
  const explored = [];
  const steps = [];
  while (frontier.length) {
    const node = mode === 'dfs' ? frontier.pop() : frontier.shift();
    explored.push(node);
    if (node === goal) {
      steps.push({ removed: node, frontier: [...frontier], explored: [...explored] });
      const path = [];
      for (let n = node; n != null; n = parent[n]) path.unshift(n);
      return { steps, path };
    }
    for (const next of adj[node] || []) {
      if (!(next in parent)) { parent[next] = node; frontier.push(next); }
    }
    steps.push({ removed: node, frontier: [...frontier], explored: [...explored] });
  }
  return { steps, path: null };
}

// Grid search on '#' walls, S start, G goal, four moves of cost 1. Heuristic is Manhattan distance.
// dfs: newest first. bfs: oldest first. greedy: lowest h. astar: lowest g + h. Ties go to the older cell.
export function gridSearch(maze, mode) {
  const rows = maze.length, cols = maze[0].length;
  let start, goal;
  maze.forEach((r, y) => [...r].forEach((c, x) => { if (c === 'S') start = [y, x]; if (c === 'G') goal = [y, x]; }));
  const key = ([y, x]) => y * cols + x;
  const h = ([y, x]) => Math.abs(y - goal[0]) + Math.abs(x - goal[1]);
  const info = { [key(start)]: { cell: start, g: 0, parent: null, order: 0 } };
  let frontier = [key(start)];
  const explored = [];
  const steps = [];
  let counter = 1;
  const pick = () => {
    if (mode === 'dfs') return frontier.length - 1;
    if (mode === 'bfs') return 0;
    const f = (k) => (mode === 'greedy' ? h(info[k].cell) : info[k].g + h(info[k].cell));
    let best = 0;
    frontier.forEach((k, i) => {
      const b = frontier[best];
      if (f(k) < f(b) || (f(k) === f(b) && info[k].order < info[b].order)) best = i;
    });
    return best;
  };
  while (frontier.length) {
    const i = pick();
    const k = frontier.splice(i, 1)[0];
    explored.push(k);
    const cur = info[k];
    if (key(cur.cell) === key(goal)) {
      const path = [];
      for (let n = k; n != null; n = info[n].parent) path.unshift(info[n].cell);
      steps.push({ explored: [...explored], frontier: [...frontier] });
      return { steps, path };
    }
    for (const [dy, dx] of [[-1, 0], [0, 1], [1, 0], [0, -1]]) {
      const y = cur.cell[0] + dy, x = cur.cell[1] + dx;
      if (y < 0 || x < 0 || y >= rows || x >= cols || maze[y][x] === '#') continue;
      const nk = key([y, x]);
      if (explored.includes(nk)) continue;
      const g = cur.g + 1;
      if (!(nk in info)) { info[nk] = { cell: [y, x], g, parent: k, order: counter++ }; frontier.push(nk); }
      else if (mode === 'astar' && g < info[nk].g && frontier.includes(nk)) { info[nk].g = g; info[nk].parent = k; }
    }
    steps.push({ explored: [...explored], frontier: [...frontier] });
  }
  return { steps, path: null };
}

// Minimax on a nested array: numbers are leaves, the root is max, levels alternate. With prune on, alpha-beta skips
// leaves that cannot change the answer. Events come in visit order: leaf, prune (ids skipped), node (its value).
export function minimax(tree, prune) {
  const events = [];
  const leaves = (node, id) => (Array.isArray(node) ? node.flatMap((c, i) => leaves(c, `${id}.${i}`)) : [id]);
  function walk(node, id, isMax, alpha, beta) {
    if (!Array.isArray(node)) { events.push({ t: 'leaf', id, v: node }); return node; }
    let v = isMax ? -Infinity : Infinity;
    for (let i = 0; i < node.length; i++) {
      const c = walk(node[i], `${id}.${i}`, !isMax, alpha, beta);
      if (isMax) { v = Math.max(v, c); alpha = Math.max(alpha, v); } else { v = Math.min(v, c); beta = Math.min(beta, v); }
      if (prune && alpha >= beta && i < node.length - 1) {
        const skipped = node.slice(i + 1).flatMap((n, j) => leaves(n, `${id}.${i + 1 + j}`));
        events.push({ t: 'prune', ids: skipped });
        break;
      }
    }
    events.push({ t: 'node', id, v });
    return v;
  }
  const value = walk(tree, 'r', true, -Infinity, Infinity);
  return { value, events };
}

// 15-puzzle. A board is 16 numbers, 0 is the blank. Actions are the tiles next to the blank.
export const GOAL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0];
export const isGoal = (b) => b.every((v, i) => v === GOAL[i]);
export const puzzleActions = (b) => {
  const z = b.indexOf(0), y = Math.floor(z / 4), x = z % 4;
  return [[-1, 0], [1, 0], [0, -1], [0, 1]].map(([dy, dx]) => [y + dy, x + dx]).filter(([a, c]) => a >= 0 && c >= 0 && a < 4 && c < 4).map(([a, c]) => a * 4 + c);
};
export function slide(b, i) {
  if (!puzzleActions(b).includes(i)) return b;
  const n = [...b]; const z = b.indexOf(0);
  [n[z], n[i]] = [n[i], n[z]];
  return n;
}
// A seeded random walk from the goal, so the board is always solvable and the same seed gives the same board.
export function scramble(moves, seed = 1) {
  let b = GOAL, prev = -1, s = seed;
  const rnd = () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296;
  for (let k = 0; k < moves || isGoal(b); k++) {
    const opts = puzzleActions(b).filter((i) => i !== prev);
    const z = b.indexOf(0);
    const pick = opts[Math.floor(rnd() * opts.length)];
    prev = z;
    b = slide(b, pick);
  }
  return b;
}

// The toy maze for the search stepper (found by trying random mazes until the algorithms differ clearly).
export const MAZE = [
  '.#.#.....#',
  '#.........',
  '.....#..#.',
  'S##...#.#G',
  '..#......#',
  '..#.##...#',
  '....#.#...',
];
// The graph from the CS50 clip. The edge C to E is assumed: the transcript cuts off before it.
export const CS50_GRAPH = { A: ['B'], B: ['C', 'D'], C: ['E'], D: ['F'], E: [], F: [] };
// Toy values chosen to match the notes: the first branch is worth 4, then a 3 cuts the second branch off.
export const MINIMAX_TREE = [[4, 8, 5], [9, 3, 7], [2, 4, 6]];

/* ---------- Class 10 ---------- */

// Seeded random numbers, so a toy dataset looks the same on every visit.
const lcg = (seed) => { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296; };

// Andrew Ng's house table (supplement 1, slide 11): [size in square feet, bedrooms, price in $1000].
export const HOUSES = [[523, 1, 100], [645, 1, 150], [708, 2, 200], [1034, 3, 300], [2290, 4, 350], [2545, 4, 440]];

// The house nearest to a query, by straight-line distance, on raw numbers or on min-max scaled ones.
export function nearestHouse(q, scaled) {
  const col = (i) => HOUSES.map((h) => h[i]);
  const lo = [Math.min(...col(0)), Math.min(...col(1))], hi = [Math.max(...col(0)), Math.max(...col(1))];
  const f = (v, i) => (scaled ? (v - lo[i]) / (hi[i] - lo[i]) : v);
  let best = null;
  for (const h of HOUSES) {
    const d = Math.hypot(f(h[0], 0) - f(q.size, 0), f(h[1], 1) - f(q.bed, 1));
    if (!best || d < best.d) best = { house: h, d };
  }
  return best;
}

// Toy 2D data: two classes with some overlap and three mislabelled points ("class noise").
export function toyClusters(seed = 7) {
  const r = lcg(seed);
  const gauss = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
  const pts = [];
  for (const [c, cx, cy] of [[0, 0.32, 0.36], [1, 0.68, 0.64]]) {
    for (let i = 0; i < 22; i++) pts.push({ x: cx + 0.14 * gauss(), y: cy + 0.14 * gauss(), c });
  }
  pts.push({ x: 0.62, y: 0.6, c: 0 }, { x: 0.38, y: 0.42, c: 1 }, { x: 0.55, y: 0.5, c: 0 });
  return pts;
}

// The class k-NN predicts at (x, y): majority of the k nearest points. Use an odd k.
export function knnLabel(points, x, y, k) {
  const near = points.map((p, i) => ({ c: p.c, d: Math.hypot(p.x - x, p.y - y), i })).sort((a, b) => a.d - b.d || a.i - b.i).slice(0, k);
  return near.filter((p) => p.c === 1).length > k / 2 ? 1 : 0;
}

// The predicted class over an n by n grid, row 0 at the top.
export const knnMap = (points, k, n = 28) =>
  Array.from({ length: n }, (_, row) => Array.from({ length: n }, (_, col) => knnLabel(points, (col + 0.5) / n, 1 - (row + 0.5) / n, k)));

// How many neighbouring grid cells disagree: a jagged boundary has more of them.
export function boundaryCells(grid) {
  let n = 0;
  grid.forEach((row, y) => row.forEach((v, x) => { if (x && row[x - 1] !== v) n++; if (y && grid[y - 1][x] !== v) n++; }));
  return n;
}

// Nearest and farthest distance from one random query to n random points in the unit cube of d dimensions.
export function distanceSpread(d, n = 200, seed = 11) {
  const r = lcg(seed);
  const q = Array.from({ length: d }, r);
  let near = Infinity, far = 0;
  for (let i = 0; i < n; i++) {
    let s = 0;
    for (let j = 0; j < d; j++) s += (r() - q[j]) ** 2;
    const dist = Math.sqrt(s);
    near = Math.min(near, dist); far = Math.max(far, dist);
  }
  return { near, far, ratio: near / far };
}

/* ---------- Class 11 ---------- */

// Activation functions. The perceptron uses the unit step (z > 0 gives 1).
export const ACT = {
  step: (z) => (z > 0 ? 1 : 0),
  sigmoid: (z) => 1 / (1 + Math.exp(-z)),
  tanh: Math.tanh,
  relu: (z) => Math.max(0, z),
};

// Truth tables for the rows 00, 01, 10, 11.
export const GATE_ROWS = [[0, 0], [0, 1], [1, 0], [1, 1]];
export const GATES = { AND: [0, 0, 0, 1], OR: [0, 1, 1, 1], XOR: [0, 1, 1, 0] };
export const perceptronOut = (w1, w2, b, x1, x2) => ACT.step(w1 * x1 + w2 * x2 + b);
export const solves = (gate, w1, w2, b) => GATE_ROWS.every(([a, c], i) => perceptronOut(w1, w2, b, a, c) === GATES[gate][i]);

// Sum of squared errors.
export const sse = (errors) => errors.reduce((s, e) => s + e * e, 0);

// A toy loss with a global minimum near x = -2.4 and a local one near x = 2.1, for the gradient descent demo.
export const lossToy = (x) => x ** 4 / 20 - x ** 2 / 2 + 0.3 * x + 2;
export const lossGrad = (x) => x ** 3 / 5 - x + 0.3;
// Positions after each gradient step, kept inside [-4, 4] so the demo stays on screen.
export function descend(x0, lr, steps) {
  const path = [x0];
  let x = x0;
  for (let i = 0; i < steps; i++) {
    x = Math.max(-4, Math.min(4, x - lr * lossGrad(x)));
    path.push(x);
  }
  return path;
}

// Class 12. The seven fixes on slide 22: [English, Thai].
export const MITIGATION = [
  ['Bias detection', 'ตรวจหา bias'],
  ['Debiasing algorithms', 'อัลกอริทึมลด bias'],
  ['Diverse training data', 'ข้อมูลฝึกที่หลากหลาย'],
  ['Regular audits', 'ตรวจสอบเป็นประจำ'],
  ['Transparency and explainability', 'ความโปร่งใสและการอธิบายได้'],
  ['Ethical AI practices', 'แนวปฏิบัติ AI ที่มีจริยธรรม'],
  ['Reinforcement learning with human feedback (RLHF)', 'reinforcement learning จาก feedback ของคน (RLHF)'],
];
// The eight bias types on slide 21. fix indexes MITIGATION.
export const BIAS_TYPES = [
  { name: 'Sampling bias', fix: 2, ex: ['The lecturer\'s case: screening data collected only from people aged 50 to 60, then used on everyone.', 'กรณีของอาจารย์: ข้อมูลคัดกรองที่เก็บจากคนอายุ 50 ถึง 60 เท่านั้น แล้วนำไปใช้กับทุกคน'] },
  { name: 'Algorithmic bias', fix: 1, ex: ['A hiring model that learns past managers favoured one group and keeps scoring that group higher.', 'โมเดลรับสมัครงานที่เรียนว่าผู้จัดการในอดีตชอบกลุ่มหนึ่ง แล้วให้คะแนนกลุ่มนั้นสูงต่อไป'] },
  { name: 'Confirmation bias', fix: 3, ex: ['A team keeps the test results that support the model it already likes and drops the rest.', 'ทีมเก็บผลทดสอบที่สนับสนุนโมเดลที่ชอบอยู่แล้ว และทิ้งผลที่เหลือ'] },
  { name: 'Measurement bias', fix: 0, ex: ['A health feature that needs an expensive test, so poorer patients have it missing or recorded late.', 'feature สุขภาพที่ต้องใช้การตรวจราคาแพง ผู้ป่วยที่มีฐานะน้อยจึงไม่มีค่าหรือบันทึกช้า'] },
  { name: 'Generative bias', fix: 6, ex: ['Ask an image model for "a doctor" and get the same look every time, with no real diversity.', 'สั่งโมเดลภาพว่า "หมอ" แล้วได้หน้าตาแบบเดียวทุกครั้ง ไม่มีความหลากหลายจริง'] },
  { name: 'Reporting bias', fix: 4, ex: ['The lecturer\'s case: a team shows the cases the model gets right and hides the errors.', 'กรณีของอาจารย์: ทีมแสดงกรณีที่โมเดลตอบถูก และซ่อนกรณีที่ผิด'] },
  { name: 'Automation bias', fix: 5, ex: ['The Uber safety driver trusted the self-driving system and was looking down when it failed.', 'คนขับสำรองของ Uber เชื่อระบบขับเอง และก้มมองที่อื่นตอนที่ระบบพลาด'] },
  { name: 'Group bias', fix: 3, ex: ['The lecturer\'s case: a recommender that gives women many promotions and older men none.', 'กรณีของอาจารย์: ระบบแนะนำที่ให้ผู้หญิงได้โปรโมชันมาก แต่ผู้ชายสูงวัยไม่ได้เลย'] },
];

// Uber, Tempe, Arizona, 18 March 2018, from the NTSB report. t = seconds before impact.
export const UBER_EVENTS = [
  { t: 5.6, en: 'The system first detects the pedestrian and labels her a vehicle.', th: 'ระบบตรวจพบคนเดินเท้าครั้งแรก และติด label ว่าเป็นรถ' },
  { t: 4, en: 'The label keeps flipping between vehicle, other and bicycle. Each flip throws away her tracked path, so the system cannot predict she is crossing.', th: 'label สลับไปมาระหว่างรถ อื่นๆ และจักรยาน ทุกครั้งที่สลับ ระบบทิ้งเส้นทางที่ติดตามไว้ จึงทำนายไม่ได้ว่าเธอกำลังข้ามถนน' },
  { t: 1.2, en: 'The system decides a crash is coming. By design it holds back for 1 second before acting.', th: 'ระบบตัดสินว่าจะชน แต่ถูกออกแบบให้รอ 1 วินาทีก่อนลงมือ' },
  { t: 0.2, en: 'An alarm sounds and the car starts to slow. Too late.', th: 'เสียงเตือนดังและรถเริ่มชะลอ สายเกินไปแล้ว' },
  { t: 0.02, en: 'The safety driver, who had been looking down, grabs the wheel.', th: 'คนขับสำรองที่ก้มมองอยู่ คว้าพวงมาลัย' },
  { t: 0, en: 'Impact. She dies of her injuries.', th: 'ชน เธอเสียชีวิตจากอาการบาดเจ็บ' },
];
// Events already reached when the clock shows t seconds before impact.
export const uberAt = (t) => UBER_EVENTS.filter((e) => e.t >= t);

// The five principles on slide 12, and the lecturer's cases mapped onto them and onto ART.
export const PRINCIPLES = ['fairness', 'transparency', 'accountability', 'privacy', 'safety'];
export const CASES = [
  { id: 'face', name: ['Face-reading hiring app', 'แอปอ่านหน้าคัดคนเข้าทำงาน'], p: ['fairness', 'transparency', 'privacy'], art: 'AT',
    why: ['Judges applicants by their face from CCTV. Nobody can explain a rejection, and the footage was never consented to for hiring. The lecturer refused to advise on it.', 'ตัดสินผู้สมัครจากหน้าตาในกล้องวงจรปิด ไม่มีใครอธิบายได้ว่าทำไมถูกปฏิเสธ และไม่ได้ขอความยินยอมใช้ภาพเพื่อคัดคน อาจารย์ปฏิเสธที่จะเป็นที่ปรึกษา'] },
  { id: 'promo', name: ['Promotion recommender', 'ระบบแนะนำโปรโมชัน'], p: ['fairness', 'accountability'], art: 'A',
    why: ['Women get many promotions and older men get none. Someone has to answer for the values built into it.', 'ผู้หญิงได้โปรโมชันมาก ผู้ชายสูงวัยไม่ได้เลย ต้องมีคนรับผิดชอบต่อคุณค่าที่ฝังอยู่ในระบบ'] },
  { id: 'car', name: ['Self-driving dilemma', 'ทางเลือกของรถขับเอง'], p: ['safety', 'accountability'], art: 'R',
    why: ['Four passengers or four pedestrians, too late to brake. Someone chose the rule in advance, and that choice has an owner.', 'ผู้โดยสารสี่คนหรือคนเดินถนนสี่คน เบรกไม่ทันแล้ว มีคนเลือกกฎไว้ล่วงหน้า และทางเลือกนั้นต้องมีเจ้าของ'] },
  { id: 'chat', name: ['Chatbot medical advice', 'แชตบอตให้คำแนะนำเรื่องยา'], p: ['safety', 'accountability'], art: 'R',
    why: ['A patient followed a chatbot instead of a doctor and changed a dose. Human-like systems reach vulnerable users who may trust them too much.', 'ผู้ป่วยทำตามแชตบอตแทนหมอแล้วปรับขนาดยา ระบบที่เหมือนคนเข้าถึงผู้ใช้ที่เปราะบางซึ่งอาจเชื่อมันมากเกินไป'] },
  { id: 'uber', name: ['Uber self-driving crash', 'รถขับเองของ Uber ชน'], p: ['safety', 'accountability', 'transparency'], art: 'RT',
    why: ['A chain of actors: the software, the company that turned off emergency braking, and the safety driver. Investigators could trace each step only because the system logged it.', 'มีผู้เกี่ยวข้องหลายทอด: ซอฟต์แวร์ บริษัทที่ปิดการเบรกฉุกเฉิน และคนขับสำรอง ผู้สอบสวนตามรอยแต่ละขั้นได้เพราะระบบบันทึกไว้'] },
];

// Class 13. Toy shapes that follow the NHTSA crash slides 12 to 14: a decline after 2006, a summer peak, an evening peak.
export const CRASH = {
  year: { labels: ['2001', '02', '03', '04', '05', '06', '07', '08', '09', '10'], v: [37, 38, 38, 38, 39, 38, 37, 34, 31, 30] },
  month: { labels: ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'], v: [24, 22, 26, 28, 32, 33, 35, 34, 32, 31, 28, 27] },
  hour: { labels: ['0', '', '', '3', '', '', '6', '', '', '9', '', '', '12', '', '', '15', '', '', '18', '', '', '21', '', ''], v: [18, 17, 16, 12, 9, 10, 14, 15, 11, 10, 11, 12, 13, 14, 16, 18, 20, 22, 24, 23, 22, 21, 20, 19] },
};
// The values drawn five ways in the visual cue demo, and the cues ranked from most to least accurate (slide 28).
export const CUE_VALUES = [40, 30, 20, 10];
export const CUE_RANK = ['position', 'length', 'angle', 'area', 'shade'];
// How many times taller bar a looks than bar b when the axis starts at base instead of 0.
export const barRatio = (a, b, base) => (a - base) / (b - base);
// Toy casting defects. paretoRows sorts them largest first and adds the running share of the total.
export const DEFECTS = [['Porosity', 30], ['Cracks', 52], ['Misrun', 7], ['Shrinkage', 32], ['Inclusions', 5], ['Cold shut', 12], ['Other', 4]];
export function paretoRows(defects) {
  const total = defects.reduce((s, [, n]) => s + n, 0);
  let run = 0;
  return [...defects].sort((x, y) => y[1] - x[1]).map(([name, n]) => { run += n; return { name, n, cum: run / total }; });
}
