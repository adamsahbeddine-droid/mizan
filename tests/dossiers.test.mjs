import test from 'node:test';
import assert from 'node:assert/strict';
import { DOSSIERS } from '../assets/js/dossiers.js';
import { cas } from '../assets/js/bareme.js';
import { suspension, vigilance } from '../assets/js/regles.js';

const textes = o => typeof o === 'string' ? [o] : o && typeof o === 'object' ? Object.values(o).flatMap(textes) : [];
const contenu = p => textes(p.kind === 'constat' ? p.c : p.kind === 'liste' ? p.items : p.t.split('\n'));

for (const d of DOSSIERS) test(`${d.id} : chaque source citée existe dans la pièce`, () => {
  const sources = [...d.resp.elements, ...d.couv.garanties, ...d.couv.exclusions, ...d.signaux];
  for (const s of sources) {
    const p = d.pieces.find(x => x.id === s.p);
    assert.ok(p, `pièce ${s.p}`);
    assert.ok(contenu(p).some(t => t.includes(s.q)), `« ${s.q} » introuvable dans ${p.nom}`);
  }
  assert.ok(cas(d.cas));
  const devis = d.pieces.find(p => p.id === 'declaration').t.replace(/\s/g, '');
  assert.ok(devis.includes(`${d.montants.devis}MAD`), 'devis cohérent avec la déclaration');
  for (let i = 1; i < d.chrono.length; i++) assert.ok(d.chrono[i].d > d.chrono[i - 1].d, 'chronologie ordonnée');
});

test('le dossier de la route d’Ourika suit la règle de suspension', () => {
  const d = DOSSIERS.find(x => x.prime);
  assert.equal(suspension({ ...d.prime, accident: d.date }).suspendue, true);
  assert.equal(d.couv.statut, 'refusee');
});

test('les scores affichés sont la somme des points', () => {
  assert.deepEqual(DOSSIERS.map(d => vigilance(d.signaux).score), [38, 78, 32, 0, 12, 0]);
});
