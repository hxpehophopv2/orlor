// Run: node src/components/int182Math.check.mjs
import assert from 'node:assert/strict';
import { knn, gini, weightedGini, bayes, clickProb, pond, POND, metrics, EX_ROWS, cellOf, cost, M1, M2, crossover, rocPoints, auc, CV_ROWS, SPLITS, PACMAN, pacmanScore, firedRules, washMembership, ENV_COLS, ENV_ROWS, ENV_KEY, graphSearch, gridSearch, minimax, MAZE, CS50_GRAPH, MINIMAX_TREE, GOAL, isGoal, puzzleActions, slide, scramble, HOUSES, nearestHouse, toyClusters, knnLabel, knnMap, boundaryCells, distanceSpread, ACT, solves, sse, lossToy, descend, MITIGATION, BIAS_TYPES, UBER_EVENTS, uberAt, PRINCIPLES, CASES, CRASH, CUE_VALUES, CUE_RANK, barRatio, DEFECTS, paretoRows } from './int182Math.js';

const near = (a, b, eps = 1e-3) => assert.ok(Math.abs(a - b) < eps, `${a} vs ${b}`);

// Slide 8: Person X (28, 35), K=3 -> E, A, D, all Yes.
const k3 = knn({ age: 28, inc: 35 }, 3);
assert.deepEqual(k3.near.map((p) => p.n), ['E', 'A', 'D']);
assert.equal(k3.label, true);

// Slides 15-16: Good 4 High / 1 Low = 0.32, weighted 0.32; a perfect split is 0.
near(gini(4, 1), 0.32);
near(weightedGini(4), 0.32);
near(weightedGini(5), 0);
near(weightedGini(0), 0);

// Slide 69: Rainy, Cool, High, True -> Yes 0.00529, No 0.02057, shares 0.2 / 0.8, answer No.
const b = bayes(['Rainy', 'Cool', 'High', true]);
near(b.Yes.score, 0.00529, 1e-5);
near(b.No.score, 0.02057, 1e-5);
near(b.Yes.share, 0.2, 0.005);
near(b.No.share, 0.8, 0.005);
assert.equal(b.label, 'No');

// Slide 29: 3.5 minutes is above the 0.5 line.
assert.ok(clickProb(3.5) > 0.5 && clickProb(2.5) < 0.5);

// Pond: counts always add up; a wide net has recall 1, a tight net has precision 1.
const w = pond(0), t = pond(0.9);
assert.equal(w.tp + w.fp + w.fn + w.tn, 16);
assert.equal(w.recall, 1);
assert.equal(t.precision, 1);

// Class 7. Slide 34 example: 80/40/20/60.
const m = metrics(80, 40, 20, 60);
near(m.accuracy, 0.7); near(m.error, 0.3); near(m.precision, 0.8); near(m.recall, 2 / 3);
near(m.f1, 0.727); near(m.specificity, 0.75); near(m.fpr, 0.25); near(m.fnr, 1 / 3);
// Slide 36 cancer exercise: 90/210/140/9560.
const c = metrics(90, 210, 140, 9560);
near(c.recall, 0.3); near(c.specificity, 0.9856); near(c.accuracy, 0.965); near(c.precision, 0.3913); near(c.f1, 0.3396);
// Slide 30: predict everything negative, 9990 vs 10.
const z = metrics(0, 10, 0, 9990);
near(z.accuracy, 0.999); assert.equal(z.recall, 0); assert.equal(z.precision, null); assert.equal(z.f1, null);
// Slide 29: 12 rows -> TP 4, FN 2, FP 2, TN 4.
const tally = { TP: 0, FN: 0, FP: 0, TN: 0 };
EX_ROWS.forEach((r) => tally[cellOf(r)]++);
assert.deepEqual(tally, { TP: 4, FN: 2, FP: 2, TN: 4 });
// Slide 32: M1 3910, M2 4255 (M2 has the higher accuracy). Crossover at FN cost 31.
assert.equal(cost(M1), 3910); assert.equal(cost(M2), 4255);
assert.equal(crossover(M1, M2), 31);
assert.ok(cost(M1, 30) > cost(M2, 30) && cost(M1, 32) < cost(M2, 32));
// ROC: 57 of 64 positive/negative pairs rank correctly; flipping the model gives 1 - AUC.
const pts = rocPoints(POND);
assert.deepEqual(pts[0], [0, 0]); assert.deepEqual(pts.at(-1), [1, 1]);
near(auc(pts), 57 / 64);
near(auc(rocPoints(POND, true)), 1 - 57 / 64);
// Slide 42 splits: stratified folds are 2 Yes / 2 No; plain fold 2 has 1 Yes; holdout test is 3 Yes / 1 No.
const yes = (rows) => rows.filter((r) => CV_ROWS[r - 1] === 'Yes').length;
SPLITS.strat.forEach((f) => assert.equal(yes(f), 2));
assert.equal(yes(SPLITS.kfold[1]), 1);
assert.equal(yes(SPLITS.holdout[0]), 3);
// Every row is tested once in k-fold, strat and LOOCV.
for (const k of ['kfold', 'strat', 'loo']) assert.deepEqual(SPLITS[k].flat().sort((a, b) => a - b), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
// Class 8. Slide 22: win +500, food +10, moves -1 each. 50 moves, 4 food, then a win.
assert.equal(pacmanScore([...Array(50).fill('step'), ...Array(4).fill('food'), 'win']), -50 + 40 + 500);
assert.equal(pacmanScore(['die']), -500);
assert.equal(PACMAN.length, 5);
// Expert system rules: fever + cough fires flu only; fever + sore throat fires strep only; fever alone fires nothing.
assert.deepEqual(firedRules(['fever', 'cough']).map((r) => r.then), ['flu']);
assert.deepEqual(firedRules(['fever', 'sore throat']).map((r) => r.then), ['strep throat']);
assert.equal(firedRules(['fever']).length, 0);
assert.equal(firedRules(['fever', 'cough', 'sore throat']).length, 2);
// Fuzzy washer: 10 kg is a full load, a 2 kg load is 0.2, never outside 0..1.
assert.equal(washMembership(10), 1); near(washMembership(2), 0.2); assert.equal(washMembership(-3), 0); assert.equal(washMembership(40), 1);
// Environment key has a row per trait for every environment and every answer index is 0 or 1.
assert.equal(ENV_KEY.length, ENV_COLS.length);
ENV_KEY.forEach((col) => { assert.equal(col.length, ENV_ROWS.length); col.forEach((c) => assert.ok(c === null || c[0] === 0 || c[0] === 1)); });
// Class 9. CS50 graph: DFS removes A B D F C E, BFS removes A B C D E, both find A B C E.
const dfs = graphSearch(CS50_GRAPH, 'A', 'E', 'dfs'), bfs = graphSearch(CS50_GRAPH, 'A', 'E', 'bfs');
assert.deepEqual(dfs.steps.map((x) => x.removed), ['A', 'B', 'D', 'F', 'C', 'E']);
assert.deepEqual(bfs.steps.map((x) => x.removed), ['A', 'B', 'C', 'D', 'E']);
assert.deepEqual(dfs.path, ['A', 'B', 'C', 'E']); assert.deepEqual(bfs.path, ['A', 'B', 'C', 'E']);
assert.equal(graphSearch({ A: ['B'], B: [] }, 'A', 'Z', 'bfs').path, null);
// Toy maze: A* and BFS find the shortest path, greedy a longer one, A* explores fewer cells than BFS.
const run = (m) => { const r = gridSearch(MAZE, m); return { len: r.path.length, expl: r.steps.at(-1).explored.length }; };
const [rd, rb, rg, ra] = ['dfs', 'bfs', 'greedy', 'astar'].map(run);
assert.equal(ra.len, rb.len); assert.ok(rg.len > ra.len && rd.len > rb.len); assert.ok(ra.expl < rb.expl);
// Minimax: root 4 with or without pruning; alpha-beta skips leaves 1.2, 2.1 and 2.2.
const mm = minimax(MINIMAX_TREE, false), ab = minimax(MINIMAX_TREE, true);
assert.equal(mm.value, 4); assert.equal(ab.value, 4);
assert.equal(mm.events.filter((e) => e.t === 'leaf').length, 9); assert.equal(ab.events.filter((e) => e.t === 'leaf').length, 6);
assert.deepEqual(ab.events.filter((e) => e.t === 'prune').flatMap((e) => e.ids), ['r.1.2', 'r.2.1', 'r.2.2']);
// 15-puzzle: 2 actions in a corner, 3 on an edge, 4 in the middle; scramble is seeded, not solved, and reversible.
assert.equal(puzzleActions(GOAL).length, 2);
assert.equal(puzzleActions([...GOAL.slice(0, 14), 0, 15]).length, 3);
assert.equal(puzzleActions([1, 2, 3, 4, 5, 0, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]).length, 4);
const sc = scramble(30, 5);
assert.ok(!isGoal(sc)); assert.deepEqual(sc, scramble(30, 5)); assert.deepEqual([...sc].sort((a, b) => a - b), [...GOAL].sort((a, b) => a - b));
assert.deepEqual(slide(slide(GOAL, 11), 15), GOAL);
// Class 10. Ng's house table has 6 rows. A query of 1500 sq ft and 1 bedroom: raw picks the 1034 house, scaled picks the 645 house.
assert.equal(HOUSES.length, 6);
assert.equal(nearestHouse({ size: 1500, bed: 1 }, false).house[0], 1034);
assert.equal(nearestHouse({ size: 1500, bed: 1 }, true).house[0], 645);
// k-NN: with k = 1 every training point keeps its own label; a larger k gives a smoother boundary.
const toy = toyClusters(7);
toy.forEach((p) => assert.equal(knnLabel(toy, p.x, p.y, 1), p.c));
assert.deepEqual(toy, toyClusters(7));
assert.ok(boundaryCells(knnMap(toy, 1)) > boundaryCells(knnMap(toy, 15)), 'k = 1 should have a more jagged boundary than k = 15');
// Curse of dimensionality: the nearest point is relatively much farther in 1000 dimensions than in 2.
const lo = distanceSpread(2), hi = distanceSpread(1000);
assert.ok(hi.ratio > lo.ratio * 10, `ratio ${lo.ratio} vs ${hi.ratio}`);
assert.deepEqual(distanceSpread(10), distanceSpread(10));
// Class 11. AND and OR are linearly separable, XOR is not: no slider setting (step 0.1, -2 to 2) solves it.
assert.ok(solves('AND', 1, 1, -1.5)); assert.ok(solves('OR', 1, 1, -0.5));
let xorFound = false;
for (let a = -20; a <= 20 && !xorFound; a++) for (let b = -20; b <= 20 && !xorFound; b++) for (let c = -20; c <= 20; c++) if (solves('XOR', a / 10, b / 10, c / 10)) { xorFound = true; break; }
assert.equal(xorFound, false);
// The lecturer's exercise: errors 8, 13, 1, 3.
assert.equal(sse([8, 13, 1, 3]), 243); near(sse([8, 13, 1, 3]) / 4, 60.75);
// Activations.
assert.equal(ACT.sigmoid(0), 0.5); assert.ok(ACT.tanh(-6) < -0.99); assert.equal(ACT.relu(-1), 0); assert.equal(ACT.step(0), 0); assert.equal(ACT.step(1.7), 1);
// Gradient descent on the toy loss: the right start settles in the local minimum, the left start in the global one, a big step keeps bouncing.
const right = descend(3.5, 0.1, 200).at(-1), left = descend(-3.5, 0.1, 200).at(-1);
assert.ok(right > 1.5 && right < 2.5, `right ${right}`); assert.ok(left < -2 && left > -3, `left ${left}`);
assert.ok(lossToy(left) < lossToy(right));
const big = descend(3.5, 0.9, 200); assert.ok(Math.abs(big.at(-1) - big.at(-2)) > 0.05, 'a learning rate of 0.9 should not settle');
// Class 12. Eight bias types, each pointing at one of the seven fixes.
assert.equal(BIAS_TYPES.length, 8); assert.equal(MITIGATION.length, 7);
BIAS_TYPES.forEach((b) => assert.ok(MITIGATION[b.fix], b.name));
// Uber events count down from 5.6 s to impact.
UBER_EVENTS.forEach((e, i) => assert.ok(e.t >= 0 && e.t <= 6 && (i === 0 || e.t < UBER_EVENTS[i - 1].t)));
assert.equal(uberAt(6).length, 0); assert.equal(uberAt(0).length, UBER_EVENTS.length); assert.equal(uberAt(1.2).length, 3);
// Every case lights at least one known principle and only the letters A, R, T.
CASES.forEach((c) => { assert.ok(c.p.length && c.p.every((p) => PRINCIPLES.includes(p)), c.id); assert.match(c.art, /^[ART]+$/); });
// Class 13. Pareto rows are sorted, end at 100%, and fewer than half the causes reach 80%.
const pr = paretoRows(DEFECTS);
pr.forEach((r, i) => i && assert.ok(r.n <= pr[i - 1].n));
near(pr.at(-1).cum, 1);
assert.equal(pr.findIndex((r) => r.cum >= 0.8) + 1, 3); // 3 of 7 causes give 80% of defects
// A truncated axis: 40 vs 36 is about 1.11 times from 0, but 3 times from 34.
near(barRatio(40, 36, 0), 40 / 36); assert.equal(barRatio(40, 36, 34), 3);
// Crash shapes: summer month peak, evening hour peak, decline from 2006.
const peak = (a) => a.indexOf(Math.max(...a));
assert.ok(peak(CRASH.month.v) >= 4 && peak(CRASH.month.v) <= 7);
assert.ok(peak(CRASH.hour.v) >= 17 && peak(CRASH.hour.v) <= 21);
assert.ok(CRASH.year.v[9] < CRASH.year.v[5]);
Object.values(CRASH).forEach((c) => assert.equal(c.labels.length, c.v.length));
assert.equal(CUE_VALUES.length, 4); assert.equal(CUE_RANK[0], 'position');
console.log('int182Math ok');
