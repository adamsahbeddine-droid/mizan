// Lecteur de pièces : affiche le document et surligne le passage cité.
import { croquis } from './bareme.js';
import { esc, insecable, typo } from './vues.js';

const ZONES = { av: [60, 14, 90], ar: [60, 106, -90], avd: [88, 24, 135], avg: [32, 24, 45], ard: [88, 98, -135], arg: [32, 98, -45], dr: [94, 60, 180], ga: [26, 60, 0] };
const impact = z => { const [x, y, r] = ZONES[z] || [60, 60, 0];
  return `<svg class="impact" viewBox="0 0 120 120" role="img" aria-label="Point de choc"><rect x="42" y="20" width="36" height="80" rx="11" fill="#fff" stroke="var(--ink)" stroke-width="2"/><path d="M47 42 50 34H70L73 42Z" fill="var(--ink)" opacity=".75"/><path d="M48 84 50 90H70L72 84Z" fill="var(--ink)" opacity=".4"/>${ZONES[z] ? `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-20 0H-2" stroke="var(--rouge)" stroke-width="4"/><path d="M4 0-8-7V7Z" fill="var(--rouge)"/></g>` : ''}</svg>`; };
const col = (k, v) => `<div class="cst-${k}"><h3>Véhicule ${k.toUpperCase()}</h3><dl><dt>Conducteur</dt><dd>${esc(v.nom)}</dd><dt>Véhicule</dt><dd>${esc(v.vehicule)}</dd><dt>Immatriculation</dt><dd>${esc(v.plaque)}</dd><dt>Assurance</dt><dd>${esc(v.assureur)}</dd></dl>
  <div class="cst-choc">${impact(v.choc)}<dl><dt>Dégâts apparents</dt><dd>${esc(v.degats)}</dd></dl></div><dl><dt>Observations</dt><dd>${esc(v.obs)}</dd></dl></div>`;
function constat(d, c) {
  const toutes = [...new Set([...c.A.cases, ...c.B.cases, 'Circulait', 'Venait de droite', 'Changeait de file', 'Reculait'])].slice(0, 6), Y = d.y || 'B', X = Y === 'A' ? 'B' : 'A';
  const x = (l, t) => `<i class="cst-x${l.includes(t) ? ' oui' : ''}"></i>`;
  return `<div class="cst"><dl class="cst-t"><div><dt>Date</dt><dd>${esc(c.date)}</dd></div><div><dt>Heure</dt><dd>${esc(c.heure)}</dd></div><div><dt>Blessés</dt><dd>${esc(c.blesses)}</dd></div><div><dt>Témoins</dt><dd>${esc(c.temoins)}</dd></div><div class="large"><dt>Lieu</dt><dd>${esc(c.lieu)}</dd></div></dl>
    <div class="cst-c">${col('a', c.A)}${col('b', c.B)}</div>
    <div class="cst-m"><h3>Circonstances</h3><ul>${toutes.map(t => `<li>${x(c.A.cases, t)}<span>${esc(t)}</span>${x(c.B.cases, t)}</li>`).join('')}</ul></div>
    <div class="cst-d"><h3>Croquis</h3>${croquis(d.dessin || d.cas, X, Y, { rues: d.rues, extra: d.extra })}<p>${esc(c.croquis)}</p></div><p class="cst-s">${esc(c.signe)}</p></div>`;
}
const corps = (d, p) => p.kind === 'constat' ? constat(d, p.c)
  : p.kind === 'liste' ? `<ol class="cliches">${p.items.map(t => `<li>${esc(t)}</li>`).join('')}</ol><p class="petit sourdine">Description des clichés. Le dossier étant fictif, il n’y a pas de photo réelle.</p>`
  : p.kind === 'images' ? p.urls.map(u => `<img src="${u}" alt="${esc(p.nom)}">`).join('') : esc(p.t).split('\n').map(l => l ? `<p>${l}</p>` : '').join('');

export function surligner(racine, q) {
  if (!q) return null;
  const w = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) { const i = n.data.indexOf(q); if (i < 0) continue;
    const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + q.length); const m = document.createElement('mark'); r.surroundContents(m); return m; }
  return null;
}
export function ouvrirPiece(d, id, q) {
  const dlg = document.getElementById('piece'), p = d.pieces.find(x => x.id === id); if (!p) return;
  dlg.innerHTML = `<header><h2 id="piece-t">${esc(p.nom)}</h2><button class="btn nu" type="button" data-fermer>Fermer</button></header>
    <nav aria-label="Autres pièces">${d.pieces.map(x => `<button type="button" data-autre="${esc(x.id)}" aria-pressed="${x.id === id}">${esc(x.type)}</button>`).join('')}</nav><div class="document" tabindex="0">${corps(d, p)}</div>`;
  if (!dlg.open) dlg.showModal();
  typo(dlg);
  const m = surligner(dlg.querySelector('.document'), insecable(q));
  m ? m.scrollIntoView({ block: 'center', behavior: 'instant' }) : dlg.querySelector('.document').scrollTo(0, 0);
  dlg.onclick = e => { if (e.target === dlg || e.target.closest('[data-fermer]')) dlg.close(); const a = e.target.closest('[data-autre]'); if (a) ouvrirPiece(d, a.dataset.autre, ''); };
}
