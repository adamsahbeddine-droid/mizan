import test from 'node:test';
import assert from 'node:assert/strict';
import { CAS, CIRCONSTANCES, cas, croquis, departager, partA } from '../assets/js/bareme.js';
import { declaration, enVigueur, estimation, suspension, vigilance } from '../assets/js/regles.js';

test('le barème compte 19 cas dont les parts totalisent 100 %', () => {
  assert.equal(CAS.length, 19);
  CAS.forEach((c, i) => { assert.equal(c.n, i + 1); if (c.x !== null) assert.equal(c.x + c.y, 100); assert.match(croquis(c.n), /^<svg/); });
});

test('les circonstances mènent au bon cas', () => {
  const v = (a, b) => { const r = departager(a, b); return r.cas ? [r.cas.n, partA(r.cas, r.y)] : null; };
  assert.deepEqual(v('circule', 'signal'), [15, 0]);
  assert.deepEqual(v('signal', 'droite'), [15, 100]);
  assert.deepEqual(v('circule', 'droite'), [7, 100]);
  assert.deepEqual(v('arret', 'arriere'), [1, 0]);
  assert.deepEqual(v('quitte', 'circule'), [13, 100]);
  assert.deepEqual(v('file', 'file'), [2, 50]);
  assert.deepEqual(v('circule', 'circule'), [6, 50]);
  assert.deepEqual(v('circule', 'arret'), [9, 100]);
  assert.equal(v('recule', 'portiere'), null);
  assert.equal(v('arret', 'arret'), null);
});

test('inverser A et B inverse le partage', () => {
  for (const a of CIRCONSTANCES) for (const b of CIRCONSTANCES) {
    const r = departager(a.id, b.id), s = departager(b.id, a.id);
    assert.equal(!!r.cas, !!s.cas);
    if (r.cas) { assert.equal(r.cas.n, s.cas.n); assert.equal(partA(r.cas, r.y) + partA(s.cas, s.y), 100); }
  }
});

test('déclaration : cinq jours, cinquième jour inclus', () => {
  assert.equal(declaration('2026-11-03', '2026-11-08').horsDelai, false);
  assert.equal(declaration('2026-11-03', '2026-11-09').horsDelai, true);
});

test('suspension : vingt jours après la mise en demeure, reprise le lendemain du paiement', () => {
  const p = { echeance: '2026-10-01', miseEnDemeure: '2026-10-12', paiement: '2026-11-22' };
  const s = suspension({ ...p, accident: '2026-11-21' });
  assert.equal(s.debut, '2026-11-01'); assert.equal(s.reprise, '2026-11-23'); assert.equal(s.suspendue, true);
  assert.equal(suspension({ ...p, accident: '2026-10-31' }).suspendue, false);
  assert.equal(suspension({ ...p, accident: '2026-11-23' }).heureADire, true);
  assert.equal(suspension({ ...p, paiement: '2026-10-25', accident: '2026-11-21' }).suspendue, false);
  assert.equal(suspension({ ...p, miseEnDemeure: '2026-10-05', accident: '2026-11-21' }).prematuree, true);
});

test('contrat en vigueur, bornes incluses', () => {
  assert.equal(enVigueur('2026-03-01', '2027-02-28', '2027-02-28'), true);
  assert.equal(enVigueur('2026-03-01', '2027-02-28', '2026-02-28'), false);
});

test('estimation', () => {
  assert.equal(estimation({ devis: 14800, tauxA: 0, garantie: true, plafond: 30000, franchise: 2000 }).total, 14800);
  assert.equal(estimation({ devis: 10000, tauxA: 50, garantie: true, plafond: 30000, franchise: 2000 }).total, 8000);
  assert.equal(estimation({ devis: 10000, tauxA: 100, garantie: false }).total, 0);
  const n = estimation({ devis: 9200, tauxA: 50, couvert: false });
  assert.equal(n.total, 0); assert.equal(n.recours, 4600);
});

test('vigilance : somme des points et seuils', () => {
  assert.deepEqual(vigilance([{ pts: 20 }, { pts: 9 }]), { score: 29, niveau: 'faible' });
  assert.equal(vigilance([{ pts: 30 }]).niveau, 'moyen');
  assert.equal(vigilance([{ pts: 60 }]).niveau, 'eleve');
});
