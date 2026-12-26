// Verify the two-column teaching comparison independently of the migration catalog.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
assert.equal(require('rxjs/package.json').version, '7.8.2');
const rx = require('rxjs');
const operators = require('rxjs/operators');
const names = new Map(Object.entries(operators));
assert.equal(names.size, 113);
names.set('onErrorResumeNextWith', rx.onErrorResumeNextWith);

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const doc = new URL('../practical-naming.md', import.meta.url);
const md = readFileSync(doc, 'utf8');
const data = html.match(/const namingRows = (\[[\s\S]*?\])\nconst rows=/);
assert.ok(data, 'Missing namingRows in the interactive table');
const rows = JSON.parse(data[1]);
assert.deepEqual(rows.map(([name]) => name).sort(), [...names.keys()].sort());
const targets = new Map();
const pairs = rows.map(([original, root, modifier, form, url, entry]) => {
  const proposed = root + modifier + form;
  const op = names.get(original);
  assert.equal(typeof op, 'function', original);
  assert.match(root, /^[a-z][A-Za-z]*$/);
  for (const part of [modifier, form]) if (part) assert.match(part, /^[A-Z][A-Za-z]*$/);
  assert.match(url, /^https:\/\/github\.com\/ReactiveX\/rxjs\/blob\/7\.8\.2\/src\/internal\/operators\/[a-zA-Z]+\.ts$/);
  const paths = [rx[original] === op && 'rxjs', operators[original] === op && 'rxjs/operators'].filter(Boolean);
  assert.equal(entry, paths.join(' · '), original);
  if (names.has(proposed)) assert.equal(names.get(proposed), op, proposed);
  if (targets.has(proposed)) assert.equal(targets.get(proposed), op, proposed);
  targets.set(proposed, op);
  return { original, proposed, url, changed: original !== proposed };
});
assert.equal(targets.size, 110);
assert.equal(pairs.filter(p => p.changed).length, 23);
assert.equal(pairs.filter(p => p.changed && names.has(p.proposed)).length, 4);
assert.equal(pairs.find(p => p.original === 'publishBehavior').proposed, 'publishCurrentFromInitial');

const table = [
  '| Original name | New name |',
  '| --- | --- |',
  ...pairs.sort((a, b) => Number(b.changed) - Number(a.changed) || a.original.localeCompare(b.original, 'en'))
    .map(({ original, url, proposed }) => '| [`' + original + '`](' + url + ') | `' + proposed + '` |'),
].join('\n');
const start = '<!-- naming-table:start -->';
const end = '<!-- naming-table:end -->';
assert.equal(md.split(start).length, 2);
assert.equal(md.split(end).length, 2);
const before = md.indexOf(start) + start.length;
const after = md.indexOf(end);
assert.ok(after > before);
const output = md.slice(0, before) + '\n\n' + table + '\n\n' + md.slice(after);
if (process.argv.includes('--write')) writeFileSync(doc, output);
else assert.ok(md === output, 'Refresh the table with node scripts/check-naming-test.mjs --write');
console.log('RxJS 7.8.2 · 114 names · 23 changed · 91 retained · 110 distinct functions');

// The lesson cards and Markdown lists use the same readings as the naming test.
const lessons = JSON.parse(html.match(/const vocabulary = (\{[\s\S]*?\})\nconst groups =/)[1]);
const groups = JSON.parse(html.match(/const groups = (\{[\s\S]*?\})\nconst byId=/)[1]);
const questions = JSON.parse(html.match(/const questions = (\{[\s\S]*?\})\nlet part=/)[1]);
assert.deepEqual(Object.keys(questions), Object.values(lessons).flatMap(Object.keys));
assert.ok(Object.values(questions).every(s => s.includes('?')));
const guide = new URL('../naming-lessons.md', import.meta.url);
const originalGuide = readFileSync(guide, 'utf8');
let guideText = originalGuide;
assert.equal(Object.keys(groups).length, 9);
assert.deepEqual(Object.values(groups).flat(), Object.keys(lessons.root));

for (const [type, position, title, total] of [
  ['root', 1, 'Root', 62], ['modifier', 2, 'Modifier', 14], ['form', 3, 'Input form', 16],
]) {
  const terms = Object.keys(lessons[type]);
  const expected = new Set(rows.map(r => r[position]).filter(Boolean));
  assert.equal(terms.length, total);
  assert.deepEqual(new Set(terms), expected);
  const sets = type === 'root' ? Object.entries(groups) : [['', terms]];
  const tables = sets.map(([heading, keys], i) => [
    ...(heading ? ['### ' + (i + 1) + '. ' + heading, ''] : []),
    '| ' + title + ' | What it means | Example in RxJS | What to expect |',
    '| --- | --- | --- | --- |',
    ...keys.map(key => {
      const [meaning, call, result] = lessons[type][key];
      const row = rows.find(r => r[0] === call.split('(')[0]);
      assert.ok(row && row[position] === key, key + ' does not match ' + call);
      assert.ok(meaning && result && ![meaning, call, result].some(s => s.includes('|')));
      return '| `' + key + '` | ' + meaning + ' | [`' + call + '`](' + row[4] + ') | ' + result + ' |';
    }),
  ].join('\n')).join('\n\n');
  const marker = '<!-- ' + type + ':start -->';
  const finish = '<!-- ' + type + ':end -->';
  const i = guideText.indexOf(marker) + marker.length;
  const j = guideText.indexOf(finish);
  assert.ok(i >= marker.length && j > i);
  guideText = guideText.slice(0, i) + '\n\n' + tables + '\n\n' + guideText.slice(j);
}
if (process.argv.includes('--write')) writeFileSync(guide, guideText);
else assert.ok(guideText === originalGuide, 'Refresh the lists with node scripts/check-naming-test.mjs --write');
console.log('Verified 62 Behavioral Roots, 14 Modifiers and 16 Input Forms against the 114 names.');
