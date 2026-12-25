import { CIRCONSTANCES, croquis, departager, partA, regle } from './bareme.js';
import { DOSSIERS } from './dossiers.js';
import { vigilance } from './regles.js';
import { circonstances, esc, frise, partage, typo } from './vues.js';

const $ = id => document.getElementById(id);
const EXEMPLES = [['droite', 'signal'], ['quitte', 'circule'], ['arret', 'arriere'], ['file', 'file'], ['circule', 'portiere'], ['circule', 'droite'], ['recule', 'arret'], ['empiete', 'circule']];
let sel = { a: 'circule', b: 'signal' }, tour = -1;

$('circ').innerHTML = circonstances(CIRCONSTANCES, sel);
function dessine() {
  const r = departager(sel.a, sel.b), X = r.y === 'A' ? 'B' : 'A', Y = r.y || 'B';
  $('scene').innerHTML = r.cas ? croquis(r.cas.n, X, Y) : croquis(0);
  $('verdict').innerHTML = r.cas
    ? `${partage(partA(r.cas, r.y))}<h3>Cas ${r.cas.n}. ${esc(r.cas.titre)}</h3><p>${esc(regle(r.cas, X, Y))}</p>`
    : `<h3>Le gestionnaire doit trancher</h3><p>${esc(r.motif)}</p>`;
  typo($('verdict'));
}
$('circ').addEventListener('change', e => { sel = { ...sel, [e.target.name === 'cA' ? 'a' : 'b']: e.target.value }; dessine(); });
$('hasard').onclick = () => { tour = (tour + 1) % EXEMPLES.length; sel = { a: EXEMPLES[tour][0], b: EXEMPLES[tour][1] };
  for (const [n, v] of [['cA', sel.a], ['cB', sel.b]]) document.querySelector(`input[name=${n}][value=${v}]`).checked = true; dessine(); };
dessine();

$('frise').innerHTML = frise(DOSSIERS.find(d => d.prime).chrono.filter(e => e.t !== 'Déclaration'));
const s = DOSSIERS.find(d => d.id.endsWith('0912')), v = vigilance(s.signaux);
$('signaux').innerHTML = s.signaux.slice(0, 4).map(x => `<div class="ligne"><span class="pts">+${x.pts}</span><span>${esc(x.t)}</span><span class="src">${esc(x.d)}</span></div>`).join('')
  + `<div class="conclu"><b>Vigilance ${v.score} sur 100, élevée.</b> Six signaux au total. Mizan recommande une expertise avant toute indemnisation.</div>`;

const nb = n => Math.round(n).toLocaleString('fr-FR');
function simule() {
  const N = +$('sN').value, T = +$('sT').value, M = +$('sM').value, h = N * (T - M) / 60;
  $('oN').textContent = nb(N); $('oT').textContent = `${T} min`; $('oM').textContent = `${M} min`;
  $('rH').textContent = `${nb(Math.max(0, h))} h`;
  $('rL').textContent = h > 0 ? 'libérées chaque mois' : 'de gain avec ces hypothèses';
  $('rP').textContent = h > 0 ? `Soit ${nb(N)} dossiers × ${T - M} minutes. À raison de 191 heures par mois, la durée légale au Maroc, cela représente ${(h / 191).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} temps plein.` : 'La relecture prendrait autant de temps que l’analyse actuelle.';
}
typo(document.body);
['sN', 'sT', 'sM'].forEach(i => $(i).addEventListener('input', simule)); simule();
