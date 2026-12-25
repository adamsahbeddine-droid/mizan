import { cas, croquis, regle } from './bareme.js';
import { estimation, jma, mad } from './regles.js';
import { esc, frise, mini, partage, typo } from './vues.js';
import * as E from './etat.js';
import { ouvrirPiece } from './pieces.js';
import { vueNouveau } from './nouveau.js';

const $ = id => document.getElementById(id), vue = $('vue');
const COUV = { acquise: ['Acquise', 'bon'], verifier: ['À vérifier', 'alerte'], refusee: ['Non acquise', 'grave'] };
const VIGI = { faible: ['Faible', 'bon'], moyen: ['Moyenne', 'alerte'], eleve: ['Élevée', 'grave'] };
const ETAT = { attente: ['À traiter', ''], complement: ['Complément demandé', 'alerte'], valide: ['Validé', 'bon'] };
const etat = ([t, c]) => `<span class="etat ${c}">${t}</span>`;
const quand = t => { const [j, h] = t.split('T'); return `${jma(j)}, ${h.replace(':', ' h ')}`; };

export function annoncer(m) { const a = $('annonce'); a.textContent = m; a.hidden = false; clearTimeout(annoncer.t); annoncer.t = setTimeout(() => { a.hidden = true; }, 3200); }

/* ---------- Liste ---------- */
const F = { etat: '', q: '', tri: 'afaire' };
const RANG = { attente: 0, complement: 1, valide: 2 };
const TRIS = { afaire: ['À traiter d’abord', (a, b) => RANG[E.decision(a).etat] - RANG[E.decision(b).etat] || b.recu.localeCompare(a.recu)], recu: ['Réception récente', (a, b) => b.recu.localeCompare(a.recu)], vigilance: ['Vigilance élevée', (a, b) => E.score(b).score - E.score(a).score], montant: ['Montant du devis', (a, b) => b.montants.devis - a.montants.devis] };
function lignes() {
  const q = F.q.trim().toLowerCase();
  return E.tous().filter(d => (!F.etat || E.decision(d).etat === F.etat) && (!q || `${d.id} ${d.titre} ${d.ville} ${d.lieu} ${d.vehicules.A.nom} ${d.vehicules.A.plaque} ${d.vehicules.B.nom} ${d.vehicules.B.plaque}`.toLowerCase().includes(q))).sort(TRIS[F.tri][1]);
}
function tableau() {
  const L = lignes();
  if (!L.length) return `<div class="vide"><h2>Aucun dossier ne correspond</h2><p>Modifiez la recherche ou affichez tous les états.</p><button class="btn" type="button" id="toutVoir">Afficher tous les dossiers</button></div>`;
  return `<table class="liste"><thead><tr><th>Dossier</th><th>Assuré</th><th>Part de l’assuré</th><th>Couverture</th><th>Vigilance</th><th class="d">Devis</th><th>État</th></tr></thead><tbody>${L.map(d => {
    const t = E.taux(d), v = E.score(d);
    return `<tr><td data-l="Dossier"><a href="#/dossier/${encodeURIComponent(d.id)}">${esc(d.titre)}</a><span class="sous">${esc(d.ville)}, ${jma(d.date)}</span></td>
      <td data-l="Assuré">${esc(d.vehicules.A.nom)}<span class="sous num">${esc(d.id)}</span></td>
      <td data-l="Part de l’assuré"><span class="part">${t === null ? 'À déterminer' : `<b class="num">${t} %</b>${mini(t)}`}</span></td>
      <td data-l="Couverture">${etat(COUV[d.couv.statut])}</td><td data-l="Vigilance">${etat(VIGI[v.niveau])}<span class="sous num">${v.score} sur 100</span></td>
      <td data-l="Devis" class="d num">${d.montants.devis ? mad(d.montants.devis) : 'Non fourni'}</td><td data-l="État">${etat(ETAT[E.decision(d).etat])}</td></tr>`; }).join('')}</tbody></table>`;
}
function vueListe() {
  const T = E.tous(), n = e => T.filter(d => E.decision(d).etat === e).length;
  const haute = T.filter(d => E.score(d).niveau === 'eleve' && E.decision(d).etat !== 'valide').length, non = T.filter(d => d.couv.statut === 'refusee' && E.decision(d).etat !== 'valide').length;
  const phr = [`${n('attente')} à traiter`, haute && `${haute} en vigilance élevée`, non && `${non} sans couverture`].filter(Boolean).join(', ');
  vue.innerHTML = `<div class="page"><div class="tete-page"><div><h1>Dossiers</h1><p class="sourdine">${phr}. Données fictives.</p></div><a class="btn plein" href="#/nouveau">Nouveau dossier</a></div>
    <div class="outils"><div class="onglets" role="group" aria-label="Filtrer par état">${[['', 'Tous', T.length], ...Object.entries(ETAT).map(([k, [t]]) => [k, t, n(k)])].map(([k, t, c]) => `<button type="button" data-e="${k}" aria-pressed="${F.etat === k}">${t} <span class="num">${c}</span></button>`).join('')}</div>
    <label class="cherche"><span class="invisible">Rechercher</span><input type="search" id="q" placeholder="Nom, plaque, ville, référence" value="${esc(F.q)}"></label>
    <label class="tri"><span>Trier par</span><select id="tri">${Object.entries(TRIS).map(([k, [t]]) => `<option value="${k}"${F.tri === k ? ' selected' : ''}>${t}</option>`).join('')}</select></label></div>
    <div id="tableau">${tableau()}</div></div>`;
  const maj = () => { $('tableau').innerHTML = tableau(); const b = $('toutVoir'); if (b) b.onclick = () => { F.etat = ''; F.q = ''; vueListe(); }; };
  $('q').oninput = e => { F.q = e.target.value; maj(); };
  $('tri').onchange = e => { F.tri = e.target.value; maj(); };
  vue.querySelectorAll('[data-e]').forEach(b => { b.onclick = () => { F.etat = b.dataset.e; vue.querySelectorAll('[data-e]').forEach(x => x.setAttribute('aria-pressed', x === b)); maj(); }; });
  $('tableau').onclick = e => { const tr = e.target.closest('tbody tr'); if (tr && !e.target.closest('a')) tr.querySelector('a').click(); };
}

/* ---------- Dossier ---------- */
const source = (d, s) => { const p = d.pieces.find(x => x.id === s.p); return p ? `<button type="button" class="source" data-p="${esc(p.id)}" data-q="${esc(s.q || '')}">${esc(p.type)}</button>` : ''; };
const lignesMontant = (d, t) => {
  const m = d.montants, r = estimation({ ...m, tauxA: t });
  if (!m.devis || t === null) return '<p class="sourdine">Pas d’estimation : devis ou partage manquant.</p>';
  const L = [['Devis du garage', mad(m.devis)]];
  if (m.couvert) {
    L.push([`Part du tiers, par la convention (${100 - t} %)`, mad(r.convention)]);
    if (m.garantie && t > 0) L.push(['Garantie dommages', mad(r.dommages + r.franchise)], ['Franchise', `− ${mad(r.franchise)}`]);
    L.push(['Reste à la charge de l’assuré', mad(r.assure)]);
  } else L.push(['Reste à la charge de l’assuré', mad(r.assure)], [`Recours direct possible contre le tiers (${100 - t} %)`, mad(r.recours)]);
  return `<dl class="montants">${L.map(([a, b]) => `<div><dt>${a}</dt><dd class="num">${b}</dd></div>`).join('')}<div class="total"><dt>Indemnité estimée</dt><dd class="num">${mad(r.total)}</dd></div></dl><p class="petit sourdine">${m.gel ? `${esc(m.gel)} ` : ''}Avant expertise.</p>`;
};
function panneau(d) {
  const x = E.decision(d), t = E.taux(d), t0 = E.taux0(d), faits = x.faits || [];
  const actions = x.etat === 'valide'
    ? `<p class="fait-ok">Dossier validé${t === null ? '' : `, part de l’assuré ${t} %`}.</p><button class="btn" type="button" data-act="rouvrir">Rouvrir le dossier</button>`
    : `<button class="btn plein" type="button" data-act="valider">${x.taux !== null && x.taux !== undefined ? `Valider avec ${t} %` : 'Valider la pré-analyse'}</button><button class="btn" type="button" data-act="corriger" aria-expanded="false" aria-controls="correction">Corriger la part de l’assuré</button><button class="btn" type="button" data-act="complement">${x.etat === 'complement' ? 'Complément reçu' : 'Demander un complément'}</button>`;
  return `<h2>Votre décision</h2><div class="deci-e">${etat(ETAT[x.etat])}</div><div class="deci-a">${actions}</div>
    <form id="correction" class="correction" hidden><fieldset><legend>Part de responsabilité de l’assuré</legend><div class="segments">${[0, 50, 100].map(v => `<label><input type="radio" name="taux" value="${v}"${v === t ? ' checked' : ''}><span>${v} %</span></label>`).join('')}</div></fieldset>
      <label for="motif">Motif de la correction</label><textarea id="motif" rows="3" placeholder="Ex. : le stop n’existe plus sur place, vu sur photo.">${esc(x.motif || '')}</textarea><p class="erreur" id="motif-e" hidden>Indiquez le motif : il reste au dossier avec la correction.</p>
      <div class="deci-b"><button class="btn plein" type="submit">Enregistrer la correction</button><button class="btn nu" type="button" data-act="fermer">Annuler</button></div></form>
    ${x.taux !== null && x.taux !== undefined && x.taux !== t0 ? `<p class="corrige">Proposition de Mizan : <s>${t0 === null ? 'non déterminée' : `${t0} %`}</s><br>Motif : ${esc(x.motif)}</p>` : ''}
    <h3>À vérifier</h3>${d.verifier.length ? `<ul class="verifs">${d.verifier.map((v, i) => `<li><label><input type="checkbox" data-v="${i}"${faits.includes(i) ? ' checked' : ''}><span>${esc(v)}</span></label></li>`).join('')}</ul>` : '<p class="sourdine petit">Rien à compléter.</p>'}
    <h3>Suite proposée</h3><p class="petit">${esc(d.suite)}</p>
    <h3>Historique</h3><ol class="histo">${x.log.map(l => `<li><span class="sourdine num">${quand(l.t)}</span>${esc(l.m)}</li>`).join('')}</ol>`;
}
function vueDossier(id) {
  const d = E.trouver(id);
  if (!d) { vue.innerHTML = '<div class="page"><div class="vide"><h1>Dossier introuvable</h1><p>Il a pu être effacé avec la réinitialisation de la démo.</p><a class="btn" href="#/dossiers">Voir les dossiers</a></div></div>'; return; }
  const c = cas(d.cas), t = E.taux(d), v = E.score(d), Y = d.y || 'B', X = Y === 'A' ? 'B' : 'A';
  const L = E.tous().filter(x => E.decision(x).etat !== 'valide' && x.id !== d.id), ordre = E.tous().map(x => x.id), suiv = L.find(x => ordre.indexOf(x.id) > ordre.indexOf(d.id)) || L[0];
  const veh = k => { const x = d.vehicules[k]; return `<div class="veh ${k.toLowerCase()}"><span class="plaque ${k.toLowerCase()}">${k}</span><div><b>${esc(x.nom)}</b><span>${esc(x.vehicule)}</span><span class="num">${esc(x.plaque)}</span><span>${esc(x.assureur)}</span></div></div>`; };
  vue.innerHTML = `<div class="page dossier">
    <div class="fil"><a href="#/dossiers">Dossiers</a><span class="num">${esc(d.id)}</span></div>
    <div class="tete-page"><div><h1>${esc(d.titre)}</h1><p class="sourdine">${esc(d.lieu)}, ${esc(d.ville)}. Accident du ${jma(d.date)}${d.heure ? ` à ${esc(d.heure)}` : ''}.</p></div>
      <div class="tete-a"><a class="btn plein vers-decision" href="#decision" data-vers="decision">Décider</a><button class="btn" type="button" id="pdf">Exporter en PDF</button>${suiv ? `<a class="btn" href="#/dossier/${encodeURIComponent(suiv.id)}">Dossier suivant</a>` : ''}</div></div>
    <section class="synthese" aria-label="Synthèse">
      <a href="#responsabilite" data-vers="responsabilite"><span>Part de l’assuré (A)</span><strong class="num">${t === null ? 'À déterminer' : `${t} %`}</strong>${t === null ? '' : partage(t)}</a>
      <a href="#couverture" data-vers="couverture"><span>Couverture</span><strong class="${COUV[d.couv.statut][1]}">${COUV[d.couv.statut][0]}</strong><em>${esc(d.couv.resume)}</em></a>
      <a href="#coherence" data-vers="coherence"><span>Vigilance</span><strong class="${VIGI[v.niveau][1]}">${VIGI[v.niveau][0]}</strong><div class="jauge" role="img" aria-label="${v.score} sur 100"><i class="${v.niveau}" style="width:${v.score}%"></i></div><em class="num">${v.score} sur 100, ${v.score ? `${d.signaux.length} ${d.signaux.length > 1 ? 'signaux' : 'signal'}` : 'aucun signal'}</em></a>
    </section>
    <div class="corps"><div class="contenu">
      <nav class="pieces" aria-label="Pièces du dossier"><h2>Pièces</h2><div>${d.pieces.length ? d.pieces.map(p => `<button type="button" data-p="${esc(p.id)}">${esc(p.nom)}</button>`).join('') : '<span class="sourdine">Dossier saisi à la main, sans pièce jointe.</span>'}</div></nav>
      <section class="bloc" id="faits"><h2>Les faits</h2><div class="faits"><div class="cadre-croquis">${croquis(d.dessin || d.cas || 0, X, Y, { rues: d.rues, extra: d.extra })}</div><div><p>${esc(d.resume)}</p><ul class="puces">${d.faits.map(f => `<li>${esc(f)}</li>`).join('')}</ul></div></div><div class="vehs">${veh('A')}${veh('B')}</div></section>
      ${d.chrono.length > 1 ? `<section class="bloc"><h2>Chronologie</h2><ol class="frise">${frise(d.chrono)}</ol></section>` : ''}
      <section class="bloc" id="responsabilite"><h2>Responsabilité</h2>
        ${t !== E.taux0(d) ? `<p class="note-corr"><b>Part corrigée par le gestionnaire : ${t} %.</b> L’analyse ci-dessous est celle proposée par Mizan.</p>` : ''}
        ${c ? `<div class="cas-retenu"><p><b>Cas ${c.n}. ${esc(c.titre)}</b></p><p>${esc(regle(c, X, Y))}</p><a href="bareme.html#cas-${c.n}">Voir ce cas dans le barème</a></div>` : ''}
        <p>${esc(d.resp.texte)}</p>
        ${d.resp.elements.length ? `<ul class="preuves">${d.resp.elements.map(e => `<li><span>${esc(e.t)}</span>${source(d, e)}</li>`).join('')}</ul>` : ''}
        ${d.resp.bascule ? `<div class="bascule"><b>Ce qui changerait la conclusion</b><p>${esc(d.resp.bascule)}</p></div>` : ''}
        <p class="petit sourdine">Confiance ${esc(d.confiance.toLowerCase())} : ${esc(d.confianceNote)}.</p></section>
      <section class="bloc" id="couverture"><h2>Couverture</h2><p>${esc(d.couv.texte)}</p>
        ${d.couv.garanties.length ? `<table class="garanties"><thead><tr><th>Garantie</th><th>Joue</th><th>Plafond</th><th>Franchise</th><th><span class="invisible">Source</span></th></tr></thead><tbody>${d.couv.garanties.map(g => `<tr><td data-l="Garantie"><b>${esc(g.nom)}</b></td><td data-l="Joue">${esc(g.joue)}</td><td data-l="Plafond" class="num">${esc(g.plafond)}</td><td data-l="Franchise" class="num">${esc(g.franchise)}</td><td>${source(d, g)}</td></tr>`).join('')}</tbody></table>` : ''}
        ${d.couv.exclusions.length ? `<h3>Exclusions et délais</h3><ul class="preuves">${d.couv.exclusions.map(x => `<li><span><b>${esc(x.nom)}</b><br>${esc(x.note)}</span>${etat([esc(x.statut), x.statut === 'Applicable' ? 'grave' : 'alerte'])}${source(d, x)}</li>`).join('')}</ul>` : ''}
        <h3>Estimation</h3>${lignesMontant(d, t)}</section>
      <section class="bloc" id="coherence"><h2>Cohérence du dossier</h2>
        ${d.signaux.length ? `<ul class="signaux">${d.signaux.map(s => `<li><span class="pts ${s.niv}">+${s.pts}</span><div><b>${esc(s.t)}</b><p>${esc(s.d)}</p></div>${source(d, s)}</li>`).join('')}</ul><p class="petit sourdine">Vigilance faible sous 30 points, moyenne de 30 à 59, élevée à partir de 60. Un signal appelle une vérification, il ne prouve pas une fraude.</p>` : '<p>Aucun signal relevé.</p>'}
        ${d.conformes.length ? `<h3>Points concordants</h3><ul class="puces ok">${d.conformes.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</section>
    </div><aside class="decision" id="decision" aria-label="Décision">${panneau(d)}</aside></div>
    <p class="mention-pdf">Pré-analyse Mizan, prototype. Document d’aide à la décision, sans valeur d’avis juridique. ${d.id.startsWith('SIN-20') ? 'Dossier fictif.' : ''}</p></div>`;
  typo(vue); brancher(d);
}
function brancher(d) {
  $('pdf').onclick = () => { const t = document.title; document.title = `Mizan ${d.id}`; window.print(); document.title = t; };
  vue.onclick = e => {
    const p = e.target.closest('[data-p]'); if (p) { ouvrirPiece(d, p.dataset.p, p.dataset.q || ''); return; }
    const v = e.target.closest('[data-vers]'); if (v) { e.preventDefault(); $(v.dataset.vers).scrollIntoView(); return; }
    const a = e.target.closest('[data-act]'); if (a) agir(d, a.dataset.act);
  };
  const box = $('decision');
  box.onchange = e => { if (e.target.dataset.v === undefined) return; const i = +e.target.dataset.v, f = new Set(E.decision(d).faits || []); e.target.checked ? f.add(i) : f.delete(i);
    E.decider(d, { faits: [...f] }, `${e.target.checked ? 'Vérifié' : 'Vérification annulée'} : ${d.verifier[i]}`); box.innerHTML = panneau(d); typo(box); box.querySelector(`[data-v="${i}"]`)?.focus(); };
  box.onsubmit = e => { e.preventDefault(); const v = +box.querySelector('[name=taux]:checked')?.value, m = $('motif').value.trim(), t0 = E.taux0(d);
    if (!m) { $('motif-e').hidden = false; $('motif').setAttribute('aria-invalid', 'true'); $('motif').focus(); return; }
    E.decider(d, { taux: v === t0 ? null : v, motif: v === t0 ? '' : m }, v === t0 ? `Part de l’assuré confirmée à ${v} %. Motif : ${m}` : `Part de l’assuré corrigée, de ${t0 === null ? '« à déterminer »' : `${t0} %`} à ${v} %. Motif : ${m}`);
    refaire(d); annoncer('Correction enregistrée'); };
}
function refaire(d) { const y = scrollY; vueDossier(d.id); scrollTo({ top: y, behavior: 'instant' }); }
function agir(d, a) {
  const f = $('correction'), b = vue.querySelector('[data-act=corriger]');
  if (a === 'corriger') { f.hidden = !f.hidden; b.setAttribute('aria-expanded', !f.hidden); if (!f.hidden) f.querySelector('input:checked, input')?.focus(); return; }
  if (a === 'fermer') { f.hidden = true; b.setAttribute('aria-expanded', 'false'); b.focus(); return; }
  if (a === 'valider') { const t = E.taux(d); E.decider(d, { etat: 'valide' }, `Validé par le gestionnaire${t === null ? '' : ` : A ${t} %`}`); annoncer('Dossier validé'); }
  if (a === 'rouvrir') { E.decider(d, { etat: 'attente' }, 'Dossier rouvert'); annoncer('Dossier rouvert'); }
  if (a === 'complement') { const r = E.decision(d).etat === 'complement'; E.decider(d, { etat: r ? 'attente' : 'complement' }, r ? 'Complément reçu' : `Complément demandé${d.verifier[0] ? ` : ${d.verifier[0].toLowerCase()}` : ''}`); annoncer(r ? 'Dossier de nouveau à traiter' : 'Complément demandé'); }
  refaire(d);
}

/* ---------- Navigation ---------- */
function router() {
  const [, r, id] = location.hash.split('/'); vue.onclick = null;
  if ($('piece').open) $('piece').close();
  if (r === 'dossier' && id) vueDossier(decodeURIComponent(id)); else if (r === 'nouveau') vueNouveau(vue, { annoncer }); else vueListe();
  document.querySelectorAll('[data-nav]').forEach(a => a.toggleAttribute('aria-current', a.dataset.nav === (r === 'nouveau' ? 'nouveau' : 'dossiers')));
  document.title = `${vue.querySelector('h1')?.textContent || 'Démo'}, Mizan`;
  scrollTo({ top: 0, behavior: 'instant' });
}
addEventListener('hashchange', () => { router(); vue.focus({ preventScroll: true }); });
$('reinit').onclick = () => { const c = $('confirme');
  c.innerHTML = '<h2 id="confirme-t">Réinitialiser la démo ?</h2><p>Vos décisions, vos motifs et les dossiers que vous avez saisis seront effacés de ce navigateur. Les six dossiers fictifs reviennent à leur état de départ.</p><form method="dialog" class="deci-b"><button class="btn plein" value="oui">Réinitialiser</button><button class="btn nu" value="">Annuler</button></form>';
  typo(c); c.returnValue = ''; c.showModal(); c.onclose = () => { if (c.returnValue === 'oui') { E.reinitialiser(); F.etat = ''; F.q = ''; if (location.hash === '#/dossiers' || !location.hash) router(); else location.hash = '#/dossiers'; annoncer('Démo réinitialisée'); } }; };
router();
