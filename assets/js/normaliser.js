// Contrôle la réponse de l'IA avant affichage : types, cas du barème et citations.
// La part de responsabilité est toujours calculée depuis le barème, jamais reprise de l'IA.
import { cas } from './bareme.js';
import { date } from './regles.js';
const S = (x, d = '') => (typeof x === 'string' && x.trim() ? x.trim() : typeof x === 'number' ? String(x) : d);
const T = x => (Array.isArray(x) ? x : []);
const N = x => Math.max(0, Number(x) || 0);
const parmi = (x, l, d) => (l.includes(x) ? x : d);
const plat = s => s.toLowerCase().replace(/[’‘]/g, '\'').replace(/\s+/g, ' ');

export function normaliser(j, pieces, id) {
  let fausses = 0;
  const cite = e => { const p = pieces.find(x => x.id === e?.p); if (!p) return { p: '', q: '' };
    const q = S(e.q); if (!q || p.kind !== 'texte') return { p: p.id, q: '' };
    const i = p.t.indexOf(q); if (i >= 0) return { p: p.id, q };
    if (!plat(p.t).includes(plat(q))) fausses++; return { p: p.id, q: '' }; };
  const c = cas(j.cas), couv = j.couverture || {}, resp = j.responsabilite || {}, m = j.montants || {}, v = j.vehicules || {};
  const veh = (x, k) => ({ nom: S(x?.nom, 'Non renseigné'), vehicule: S(x?.vehicule, `Véhicule ${k}`), plaque: S(x?.plaque, 'Plaque non lue'), assureur: S(x?.assureur, 'Non renseigné') });
  const statut = parmi(couv.statut, ['acquise', 'verifier', 'refusee'], 'verifier');
  const jour = x => (date(S(x)) ? S(x) : '');
  const auj = new Date().toISOString().slice(0, 10);
  const d = {
    id, saisi: true, titre: S(j.titre, 'Sinistre automobile'), ville: S(j.ville, 'Ville non lue'), lieu: S(j.lieu, 'Lieu non lu'), date: jour(j.date) || auj, heure: S(j.heure), recu: jour(j.recu) || jour(j.date) || auj,
    cas: c ? c.n : null, y: parmi(j.y, ['A', 'B'], 'B'), confiance: c ? parmi(j.confiance, ['Élevée', 'Moyenne', 'Faible'], 'Faible') : 'Faible', confianceNote: S(j.confianceNote, 'à apprécier par le gestionnaire'),
    resume: S(j.resume), faits: T(j.faits).map(x => S(x)).filter(Boolean), vehicules: { A: veh(v.A, 'A'), B: veh(v.B, 'B') }, pieces, rues: [],
    resp: { texte: S(resp.texte, 'Le cas du barème reste à déterminer.'), elements: T(resp.elements).filter(e => S(e?.t)).map(e => ({ t: S(e.t), ...cite(e) })), bascule: S(resp.bascule) },
    couv: { statut, resume: S(couv.resume), texte: S(couv.texte), garanties: T(couv.garanties).filter(g => S(g?.nom)).map(g => ({ nom: S(g.nom), joue: S(g.joue, 'À vérifier'), plafond: S(g.plafond, 'Non précisé'), franchise: S(g.franchise, 'Non précisée'), ...cite(g) })), exclusions: T(couv.exclusions).filter(g => S(g?.nom)).map(g => ({ nom: S(g.nom), statut: S(g.statut, 'À vérifier'), note: S(g.note), ...cite(g) })) },
    montants: { devis: N(m.devis), couvert: statut !== 'refusee', garantie: !!m.garantie, plafond: N(m.plafond) || Infinity, franchise: N(m.franchise) },
    signaux: T(j.signaux).filter(s => S(s?.t)).map(s => ({ niv: parmi(s.niv, ['eleve', 'moyen', 'faible'], 'faible'), pts: Math.min(30, Math.round(N(s.pts))), t: S(s.t), d: S(s.d), ...cite(s) })).sort((a, b) => b.pts - a.pts),
    conformes: T(j.conformes).map(x => S(x)).filter(Boolean),
    chrono: T(j.chrono).filter(e => jour(e?.d) && S(e.t)).map(e => ({ d: e.d, t: S(e.t), ...(e.alerte && { alerte: 1 }), ...(e.acc && { acc: 1 }) })).sort((a, b) => a.d.localeCompare(b.d)),
    verifier: T(j.verifier).map(x => S(x)).filter(Boolean), suite: S(j.suite, 'À définir par le gestionnaire.'),
  };
  if (fausses) d.verifier.unshift(`${fausses} citation${fausses > 1 ? 's' : ''} introuvable${fausses > 1 ? 's' : ''} dans les pièces, à relire`);
  return d;
}
