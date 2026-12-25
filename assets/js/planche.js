import { CAS, FAMILLES, croquis, regle } from './bareme.js';
import { esc, typo } from './vues.js';
const $ = id => document.getElementById(id);
$('planche').innerHTML = CAS.map(c => `<article class="fiche" id="cas-${c.n}" data-fam="${c.fam}">${croquis(c.n)}<h3><span>${c.n}</span>${esc(c.titre)}</h3><p>${esc(regle(c))}</p>${c.note ? `<p class="note">${esc(c.note)}</p>` : ''}
  <div class="part">${c.x === null ? 'Part calculée véhicule par véhicule' : `<span><i>X</i>${c.x} %</span><span><i class="y">Y</i>${c.y} %</span>`}</div></article>`).join('');
$('filtres').innerHTML = [['', `Tous les cas (${CAS.length})`], ...Object.entries(FAMILLES).map(([k, t]) => [k, `${t} (${CAS.filter(c => c.fam === k).length})`])].map(([k, t], i) => `<button type="button" data-f="${k}" aria-pressed="${!i}">${t}</button>`).join('');
$('filtres').onclick = e => { const b = e.target.closest('button'); if (!b) return;
  document.querySelectorAll('#filtres button').forEach(x => x.setAttribute('aria-pressed', x === b));
  document.querySelectorAll('.fiche').forEach(f => { f.hidden = !!b.dataset.f && f.dataset.fam !== b.dataset.f; }); };
typo(document.body);
// Le contenu arrive après le chargement : on rejoint l'ancre demandée.
if (location.hash) document.querySelector(CSS.escape ? `#${CSS.escape(location.hash.slice(1))}` : location.hash)?.scrollIntoView();
