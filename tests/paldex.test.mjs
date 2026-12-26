import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const pals = JSON.parse(readFileSync(new URL('../pals.json', import.meta.url)));
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

// Pull the shipped pure functions out of index.html so the tests exercise
// the real code without needing a browser or a build step.
function extract(name) {
  const match = html.match(new RegExp(`function ${name}\\([\\s\\S]*?\\n}`));
  assert.ok(match, `${name} not found in index.html`);
  return match[0];
}
const iconUrl = new Function(`${extract('iconUrl')}; return iconUrl;`)();
const breedingResult = new Function('PALS', `${extract('breedingResult')}; return breedingResult;`)(pals);

test('dataset has 132 records with unique IDs and tribe names', () => {
  assert.equal(pals.length, 132);
  assert.equal(new Set(pals.map(p => p.paldeckId)).size, pals.length);
  assert.equal(new Set(pals.map(p => p.tribeName)).size, pals.length);
});

test('every record has the fields the UI renders', () => {
  const elements = new Set(['Normal','Fire','Water','Leaf','Electricity','Ice','Earth','Dark','Dragon']);
  for (const pal of pals) {
    assert.ok(pal.name && pal.tribeName && pal.description, pal.paldeckId);
    assert.ok(elements.has(pal.element1), `${pal.name} element1`);
    assert.ok(pal.element2 === null || elements.has(pal.element2), `${pal.name} element2`);
    for (const key of ['meleeAttack','shotAttack','defense','rarity','breedingRank']) {
      assert.ok(Number.isFinite(pal[key]), `${pal.name} ${key}`);
    }
    assert.ok(pal.workSuitability && typeof pal.workSuitability === 'object', pal.name);
  }
});

test('icon URLs use the current PalDB CDN pattern', () => {
  assert.equal(
    iconUrl('SheepBall'),
    'https://cdn.paldb.cc/image/Pal/Texture/PalIcon/Normal/T_SheepBall_icon_normal.webp'
  );
  // Fuack's tribeName is lowercase-p in the data but capital-P on the CDN.
  assert.match(iconUrl('Blueplatypus'), /T_BluePlatypus_icon_normal\.webp$/);
});

test('breeding averages ranks and picks the closest record', () => {
  const lamball = pals.find(p => p.name === 'Lamball');
  const { average, result } = breedingResult(lamball, lamball);
  assert.equal(average, lamball.breedingRank);
  assert.equal(result.name, 'Lamball');
});

test('breeding ties break toward the lower Paldeck ID', () => {
  const fake = [
    { id: 9, suffix: null, breedingRank: 100 },
    { id: 3, suffix: null, breedingRank: 200 },
  ];
  const fn = new Function('PALS', `${extract('breedingResult')}; return breedingResult;`)(fake);
  const { average, result } = fn({ breedingRank: 150 }, { breedingRank: 150 });
  assert.equal(average, 150);
  assert.equal(result.id, 3);
});
