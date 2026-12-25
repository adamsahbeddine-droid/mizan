// Fragments partagés par l'accueil et l'application.
import { jma, jours } from './regles.js';
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Typographie française : pas de retour à la ligne avant : ; ? ! » % ni après «.
export const insecable = s => s.replace(/ ([:;?!»%])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
export function typo(racine) { const w = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const t = insecable(n.data); if (t !== n.data) n.data = t; } }
export const partage = a => a === null ? '' : `<div class="partage" role="img" aria-label="A ${a} %, B ${100 - a} %"><span class="pa${a ? '' : ' nul'}" style="flex:0 1 ${a}%">${a ? `A ${a} %` : ''}</span><span class="pb${a < 100 ? '' : ' nul'}" style="flex:0 1 ${100 - a}%">${a < 100 ? `B ${100 - a} %` : ''}</span></div>`;
export const mini = a => a === null ? '' : `<span class="partage mini" aria-hidden="true"><span class="pa nul" style="flex:0 0 ${a}%"></span><span class="pb nul" style="flex:0 0 ${100 - a}%"></span></span>`;
const ecart = n => n < 60 ? `${n} j` : `${Math.round(n / 30.4)} mois`;
export const frise = L => L.map((e, i) => `<li class="${e.acc ? 'acc' : ''}${e.alerte ? ' al' : ''}">${L[i + 1] ? `<em>${ecart(jours(e.d, L[i + 1].d))}</em>` : ''}<b>${jma(e.d)}</b><span>${esc(e.t)}</span></li>`).join('');
export const circonstances = (liste, sel) => `<span class="tete ca">A</span><span class="tete lib">Circonstances</span><span class="tete cb">B</span>`
  + liste.map(c => `<span class="ca"><input class="case" type="radio" name="cA" value="${c.id}" aria-label="Véhicule A ${esc(c.t)}"${sel.a === c.id ? ' checked' : ''}></span><span class="lib">${esc(c.t)}</span><span class="cb"><input class="case" type="radio" name="cB" value="${c.id}" aria-label="Véhicule B ${esc(c.t)}"${sel.b === c.id ? ' checked' : ''}></span>`).join('');
