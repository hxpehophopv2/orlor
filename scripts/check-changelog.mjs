// Dev check: node scripts/check-changelog.mjs
// Keeps the changelog honest: valid versions in order, the top one equal to package.json, both languages written,
// a screenshot per release, and class counts that add up to the classes the site really has.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { CHANGELOG, growth } from '../src/data/changelog.js';
import { INT161_CLASSES } from '../src/data/int161.js';
import { INT182_CLASSES } from '../src/data/int182.js';
import { INT191_CLASSES } from '../src/data/int191.js';

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const shots = JSON.parse(readFileSync('src/data/changelogShots.json', 'utf8'));
const semver = (v) => v.split('.').map(Number);
assert.equal(CHANGELOG[0].version, pkg.version, 'package.json version must match the newest release');

CHANGELOG.forEach((r, i) => {
  assert.match(r.version, /^\d+\.\d+\.\d+$/, `${r.version} is not a version`);
  if (i) {
    const [a, b] = [semver(CHANGELOG[i - 1].version), semver(r.version)];
    assert.ok(a[0] > b[0] || (a[0] === b[0] && (a[1] > b[1] || (a[1] === b[1] && a[2] > b[2]))), `${r.version} must be older than ${CHANGELOG[i - 1].version}`);
    assert.ok(CHANGELOG[i - 1].date >= r.date, `${r.version} is dated after a newer release`);
  }
  for (const f of ['headline', 'summary']) assert.ok(r[f]?.[0] && r[f]?.[1], `${r.version} needs an EN and a TH ${f}`);
  assert.ok(r.shot?.alt?.[1] && r.shot?.caption?.[1], `${r.version} needs shot alt and caption in both languages`);
  assert.ok(existsSync(`public/changelog/v${r.version}.webp`), `${r.version} has no screenshot file`);
  assert.ok(shots[r.version]?.w > 0, `${r.version} has no size in changelogShots.json`);
  assert.ok(Number.isInteger(r.added?.classes) && r.added.classes >= 0, `${r.version} needs added.classes`);
});

// INT134 and INT144 have 5 classes each, INT182 classes 1 to 5 are hand written pages, the rest come from the data files.
const live = 5 + 5 + INT161_CLASSES.length + 5 + INT182_CLASSES.length + INT191_CLASSES.length;
const total = growth().at(-1).classes;
assert.equal(total, live, `the changelog adds up to ${total} classes but the site has ${live}: a class shipped without an entry`);
console.log(`changelog ok: ${CHANGELOG.length} releases, ${total} classes`);
