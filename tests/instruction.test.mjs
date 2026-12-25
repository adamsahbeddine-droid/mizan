import test from 'node:test';
import assert from 'node:assert/strict';
import { instruire } from '../assets/js/instruire.js';
import { normaliser } from '../assets/js/normaliser.js';
import { vigilance } from '../assets/js/regles.js';
import handler, { consigne } from '../api/analyze.js';

const F = { a: 'circule', b: 'signal', accident: '2026-12-10', recu: '2026-12-12', signe: true, debut: '2026-03-01', fin: '2027-02-28', impayee: false, garantie: 'collision', effet: '2026-03-01', plafond: '30000', franchise: '2000', devis: '12000', indices: [] };

test('saisie simple : couverture acquise, aucun signal', () => {
  const d = instruire(F); assert.equal(d.cas, 15); assert.equal(d.couv.statut, 'acquise'); assert.equal(vigilance(d.signaux).score, 0);
});
test('contrat hors période', () => assert.equal(instruire({ ...F, fin: '2026-11-30' }).couv.statut, 'refusee'));
test('prime impayée puis suspendue, réglée après l’accident', () => {
  const d = instruire({ ...F, impayee: true, echeance: '2026-10-01', miseEnDemeure: '2026-10-15', paiement: '2026-12-11' });
  assert.equal(d.couv.statut, 'refusee'); assert.ok(d.signaux.some(s => s.pts === 28)); assert.equal(d.montants.couvert, false);
});
test('mise en demeure trop tôt : à vérifier', () => assert.equal(instruire({ ...F, impayee: true, echeance: '2026-10-01', miseEnDemeure: '2026-10-05', paiement: '' }).couv.statut, 'verifier'));
test('déclaration tardive et garantie récente', () => {
  const d = instruire({ ...F, recu: '2026-12-18', effet: '2026-12-01' }); assert.equal(d.couv.statut, 'verifier'); assert.equal(vigilance(d.signaux).score, 28);
});
test('des champs vides ne font pas échouer l’instruction', () => assert.equal(instruire({ ...F, accident: '', recu: '', debut: '', fin: '', devis: '' }).couv.statut, 'verifier'));

test('la réponse de l’IA est contrôlée', () => {
  const P = [{ id: 'P1', type: 'Contrat', nom: 'c', kind: 'texte', t: 'Franchise de 2 000 MAD.' }];
  const d = normaliser({ cas: 99, y: 'Z', taux: 100, couverture: { statut: 'oui', garanties: [{ nom: 'Collision', p: 'P1', q: 'Franchise de 2 000 MAD.' }, { nom: 'Vol', p: 'P1', q: 'clause inventée' }] }, signaux: [{ t: 'x', pts: 900 }], chrono: 'non' }, P, 'T');
  assert.equal(d.cas, null); assert.equal(d.couv.statut, 'verifier'); assert.equal(d.couv.garanties[0].q, 'Franchise de 2 000 MAD.'); assert.equal(d.couv.garanties[1].q, ''); assert.match(d.verifier[0], /1 citation introuvable/); assert.equal(d.signaux[0].pts, 30);
  assert.doesNotThrow(() => normaliser({}, [], 'T'));
});

const appel = async (req, env = {}) => { const avant = { ...process.env }; Object.assign(process.env, env); const r = { status(c) { r.code = c; return r; }, json(j) { r.corps = j; return r; }, setHeader() {} }; await handler(req, r); process.env = avant; return r; };
test('serveur : fermé sans clé, protégé par le code', async () => {
  assert.equal((await appel({ method: 'GET' })).corps.pret, false);
  assert.equal((await appel({ method: 'POST', body: {} })).code, 503);
  const env = { ANTHROPIC_API_KEY: 'x', ACCESS_CODE: 'bon' };
  assert.equal((await appel({ method: 'POST', body: { code: 'faux', pieces: [{}] } }, env)).code, 401);
  assert.equal((await appel({ method: 'POST', body: { code: 'bon', pieces: [] } }, env)).code, 400);
});
test('serveur : la consigne contient les 19 cas et le texte des pièces', () => {
  const c = consigne([{ id: 'P1', type: 'Contrat', nom: 'a"<b>', texte: 'Article 9' }], ''); assert.match(c, /19\. Feu tricolore/); assert.match(c, /Article 9/); assert.doesNotMatch(c, /<b>/);
});
