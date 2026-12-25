// Nouveau dossier : saisie guidée (calcul local) ou lecture des pièces par l'IA (si le serveur est là).
import { CIRCONSTANCES, cas, croquis, departager } from './bareme.js';
import { estimation, mad } from './regles.js';
import { circonstances, esc, partage, typo } from './vues.js';
import { INDICES, instruire } from './instruire.js';
import { normaliser } from './normaliser.js';
import * as E from './etat.js';

const VIDE = { a: 'circule', b: 'signal', nomA: '', plaqueA: '', nomB: '', plaqueB: '', ville: '', lieu: '', accident: '2026-12-10', recu: '2026-12-12', signe: true, debut: '2026-03-01', fin: '2027-02-28', impayee: false, echeance: '', miseEnDemeure: '', paiement: '', garantie: 'collision', effet: '2026-03-01', plafond: '30000', franchise: '2000', devis: '12000', indices: [] };
let f = structuredClone(VIDE), onglet = 'guide', fichiers = [], notes = '', serveur = null, enCours = null;
const COUV = { acquise: ['Acquise', 'bon'], verifier: ['À vérifier', 'alerte'], refusee: ['Non acquise', 'grave'] };
const VIGI = { faible: ['faible', 'bon'], moyen: ['moyenne', 'alerte'], eleve: ['élevée', 'grave'] };

async function detecter() {
  if (serveur !== null) return serveur;
  if (location.hostname.endsWith('github.io') || location.protocol === 'file:') return (serveur = false);
  try { const r = await fetch('api/analyze'); serveur = r.ok && (await r.json()).pret === true; } catch { serveur = false; }
  return serveur;
}

const champ = (n, l, type = 'text', x = '') => `<label class="champ"><span>${l}</span><input name="${n}" type="${type}" value="${esc(f[n])}" ${x}></label>`;
function guide() {
  return `<div class="corps"><form class="contenu saisie" id="saisie" autocomplete="off">
    <section class="bloc"><h2>Les circonstances</h2><p class="sourdine">Une case par véhicule, comme sur le constat. A est votre assuré.</p>
      <div class="circ" role="group" aria-label="Circonstances du constat">${circonstances(CIRCONSTANCES, f)}</div>
      <label class="coche"><input type="checkbox" name="signe"${f.signe ? ' checked' : ''}><span>Le constat est signé par les deux conducteurs</span></label></section>
    <section class="bloc"><h2>L’accident</h2><div class="grille">${champ('accident', 'Date de l’accident', 'date')}${champ('recu', 'Déclaration reçue le', 'date')}${champ('ville', 'Ville')}${champ('lieu', 'Lieu')}${champ('nomA', 'Assuré (A)')}${champ('plaqueA', 'Plaque de A')}${champ('nomB', 'Tiers (B)')}${champ('plaqueB', 'Plaque de B')}</div></section>
    <section class="bloc"><h2>Le contrat</h2><div class="grille">${champ('debut', 'Début de la période', 'date')}${champ('fin', 'Fin de la période', 'date')}</div>
      <label class="coche"><input type="checkbox" name="impayee"${f.impayee ? ' checked' : ''}><span>La prime n’a pas été réglée à l’échéance</span></label>
      <div class="grille" data-si="impayee"${f.impayee ? '' : ' hidden'}>${champ('echeance', 'Échéance de la prime', 'date')}${champ('miseEnDemeure', 'Mise en demeure envoyée le', 'date')}${champ('paiement', 'Prime réglée le', 'date')}</div>
      <div class="grille"><label class="champ"><span>Garantie dommages</span><select name="garantie">${[['aucune', 'Aucune'], ['collision', 'Dommages collision'], ['tous', 'Tous accidents']].map(([v, t]) => `<option value="${v}"${f.garantie === v ? ' selected' : ''}>${t}</option>`).join('')}</select></label>${champ('devis', 'Devis du garage, en MAD', 'number', 'min="0" step="100" inputmode="numeric"')}</div>
      <div class="grille" data-si="garantie"${f.garantie === 'aucune' ? ' hidden' : ''}>${champ('effet', 'Prise d’effet de la garantie', 'date')}${champ('plafond', 'Plafond, en MAD', 'number', 'min="0" step="500" inputmode="numeric"')}${champ('franchise', 'Franchise, en MAD', 'number', 'min="0" step="100" inputmode="numeric"')}</div></section>
    <section class="bloc"><h2>Ce que montrent les pièces</h2><p class="sourdine">Cochez ce que vous avez relevé. Les délais sont contrôlés tout seuls.</p>${INDICES.map(i => `<label class="coche"><input type="checkbox" name="indice" value="${i.id}"${f.indices.includes(i.id) ? ' checked' : ''}><span>${esc(i.t)}</span></label>`).join('')}</section>
  </form><aside class="decision" id="direct" aria-live="polite" aria-label="Pré-analyse en direct"></aside></div>`;
}
function direct() {
  const d = instruire(f), r = departager(f.a, f.b), c = cas(d.cas), t = E.taux0(d), v = E.score(d), X = d.y === 'A' ? 'B' : 'A', [ct, cc] = COUV[d.couv.statut], [vt, vc] = VIGI[v.niveau], e = estimation({ ...d.montants, tauxA: t ?? 0 });
  return `<h2>Pré-analyse en direct</h2><div class="cadre-croquis">${croquis(d.cas || 0, X, d.y)}</div>
    ${c ? `${partage(t)}<p><b>Cas ${c.n}. ${esc(c.titre)}</b></p><p class="petit">${esc(d._regle)}</p>` : `<p><b>Partage à déterminer</b></p><p class="petit">${esc(r.motif)}</p>`}
    <div class="ligne-d"><span>Couverture</span><span class="etat ${cc}">${ct}</span></div><p class="petit">${esc(d.couv.texte)}</p>
    <div class="ligne-d"><span>Vigilance</span><span class="etat ${vc}">${v.score} sur 100, ${vt}</span></div>${d.signaux.length ? `<ul class="petit signaux-d">${d.signaux.map(s => `<li><b class="num">+${s.pts}</b> ${esc(s.t)}</li>`).join('')}</ul>` : ''}
    <div class="ligne-d"><span>Indemnité estimée</span><b class="num">${t === null || !d.montants.devis ? 'À déterminer' : mad(e.total)}</b></div>
    <button class="btn plein" type="button" id="creer">Créer le dossier</button><button class="btn nu" type="button" id="vider">Repartir de zéro</button>`;
}

/* ---------- Lecture des pièces ---------- */
const TYPES = ['Constat amiable', 'Photos', 'Déclaration', 'Contrat', 'Autre'];
const deviner = n => /constat|croquis/i.test(n) ? TYPES[0] : /contrat|police|avenant|condition|attestation/i.test(n) ? TYPES[3] : /d[ée]clar/i.test(n) ? TYPES[2] : /\.(jpe?g|png|webp|heic)$/i.test(n) ? TYPES[1] : TYPES[4];
async function jpeg(src, max = 1568) { const b = await createImageBitmap(src), k = Math.min(1, max / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = Math.round(b.width * k); c.height = Math.round(b.height * k); c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); return new Promise(r => c.toBlob(r, 'image/jpeg', 0.85)); }
async function pdf(file, d) {
  const L = await import('../vendor/pdf.min.mjs'); L.GlobalWorkerOptions.workerSrc = new URL('../vendor/pdf.worker.min.mjs', import.meta.url).href;
  const doc = await L.getDocument({ data: await file.arrayBuffer(), isEvalSupported: false }).promise, n = Math.min(doc.numPages, 20); let t = '';
  for (let p = 1; p <= n; p++) { const c = await (await doc.getPage(p)).getTextContent(); t += `${c.items.map(i => i.str + (i.hasEOL ? '\n' : '')).join('')}\n`; }
  d.texte = t.slice(0, 60000).trim();
  if (d.texte.replace(/\s/g, '').length < 150) { for (let p = 1; p <= Math.min(doc.numPages, 3); p++) { const pg = await doc.getPage(p), v = pg.getViewport({ scale: 1.6 }), c = document.createElement('canvas'); c.width = v.width; c.height = v.height; await pg.render({ canvasContext: c.getContext('2d'), viewport: v }).promise; d.images.push(await jpeg(c)); } d.texte = ''; d.info = `Document scanné, ${d.images.length} page${d.images.length > 1 ? 's' : ''} lue${d.images.length > 1 ? 's' : ''} en image`; }
  else d.info = `${n} page${n > 1 ? 's' : ''} lue${n > 1 ? 's' : ''}`;
}
async function ajouterFichiers(liste, redessine) {
  for (const x of [...liste]) { const d = { nom: x.name, type: deviner(x.name), images: [], texte: '', info: 'Lecture en cours', erreur: false }; fichiers.push(d); redessine();
    try { if (/\.hei[cf]$/i.test(x.name)) throw new Error('Format HEIC non lu. Enregistrez la photo en JPEG.');
      if (x.type.startsWith('image/')) { d.images = [await jpeg(x)]; d.info = 'Image prête'; } else if (/\.pdf$/i.test(x.name)) await pdf(x, d); else if (/\.txt$/i.test(x.name)) { d.texte = (await x.text()).slice(0, 60000); d.info = 'Texte prêt'; } else throw new Error('Format non pris en charge. Utilisez un PDF ou une image.');
    } catch (e) { d.erreur = true; d.info = /HEIC|Format/.test(e.message) ? e.message : 'Fichier illisible. Essayez un autre export.'; }
    redessine(); }
}
const b64 = b => new Promise((ok, ko) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = ko; r.readAsDataURL(b); });
function lecture() {
  if (serveur === false) return `<div class="bloc seul"><h2>La lecture automatique n’est pas branchée ici</h2><p>Cette version publique fonctionne sans serveur : elle ne peut pas interroger l’IA qui lit les constats, les photos et les contrats. La saisie guidée, elle, instruit un dossier complet sur votre appareil.</p><button class="btn plein" type="button" data-onglet="guide">Passer à la saisie guidée</button></div>`;
  const bons = fichiers.filter(x => !x.erreur);
  return `<div class="bloc seul"><h2>Déposez les pièces du dossier</h2><p class="sourdine">Constat, photos, déclaration et contrat, en PDF ou en image. Les pièces sont envoyées à l’IA le temps de l’analyse, puis rien n’est conservé.</p>
    <label class="depot" id="depot"><b>Choisir des fichiers</b><span>ou les glisser ici</span><input class="invisible" type="file" id="fich" multiple accept="image/*,application/pdf,.txt"></label>
    <ul class="fichiers">${fichiers.map((x, i) => `<li><div><b>${esc(x.nom)}</b><span class="${x.erreur ? 'erreur' : 'sourdine'}">${esc(x.info)}</span></div><select data-t="${i}" aria-label="Type de ${esc(x.nom)}">${TYPES.map(t => `<option${t === x.type ? ' selected' : ''}>${t}</option>`).join('')}</select><button class="btn nu" type="button" data-ote="${i}" aria-label="Retirer ${esc(x.nom)}">Retirer</button></li>`).join('')}</ul>
    <label class="champ"><span>Note pour l’analyse (facultatif)</span><textarea id="notes" rows="2">${esc(notes)}</textarea></label>
    <label class="champ"><span>Code d’accès</span><input id="code" type="password" autocomplete="off" value="${esc(sessionStorage.getItem('mizan.code') || '')}"></label>
    <p class="erreur" id="err" role="alert" hidden></p>
    <button class="btn plein" type="button" id="lancer"${bons.length ? '' : ' disabled'}>Analyser ${bons.length || ''} pièce${bons.length > 1 ? 's' : ''}</button></div>`;
}
async function lancer(vue, outils) {
  const err = m => { const e = vue.querySelector('#err'); if (e) { e.textContent = m; e.hidden = false; } }, code = vue.querySelector('#code').value.trim();
  if (!code) return err('Saisissez le code d’accès.');
  try { sessionStorage.setItem('mizan.code', code); } catch { /* sans stockage, le code reste dans le champ */ }
  const bons = fichiers.filter(x => !x.erreur), imgs = bons.flatMap(x => x.images);
  if (imgs.length > 12) return err('Douze images au plus par analyse. Retirez quelques photos.');
  const btn = vue.querySelector('#lancer'), t0 = Date.now(); enCours = new AbortController(); btn.disabled = true;
  const tic = setInterval(() => { btn.textContent = `Lecture des pièces, ${Math.round((Date.now() - t0) / 1000)} s`; }, 500);
  try {
    const images = []; for (const i of imgs) images.push(await b64(i));
    const corps = JSON.stringify({ code, notes, pieces: bons.map((x, i) => ({ id: `P${i + 1}`, nom: x.nom, type: x.type, texte: x.texte, images: x.images.length })), images });
    if (corps.length > 4.2e6) throw new Error('Pièces trop lourdes : 4 Mo au plus. Retirez quelques photos.');
    const r = await fetch('api/analyze', { method: 'POST', headers: { 'content-type': 'application/json' }, body: corps, signal: enCours.signal }), j = await r.json().catch(() => ({}));
    if (!r.ok || !j.dossier) throw new Error(j.erreur || 'L’analyse n’a pas abouti. Relancez-la.');
    const pieces = bons.map((x, i) => ({ id: `P${i + 1}`, type: x.type, nom: x.nom, ...(x.texte ? { kind: 'texte', t: x.texte } : { kind: 'images', urls: x.images.map(b => URL.createObjectURL(b)) }) }));
    const d = normaliser(j.dossier, pieces, E.numero()); E.ajouter(d, { garder: false }); fichiers = []; notes = '';
    outils.annoncer('Pré-analyse prête'); location.hash = `#/dossier/${d.id}`;
  } catch (e) { if (e.name !== 'AbortError') { err(e.message); btn.disabled = false; btn.textContent = 'Relancer l’analyse'; } } finally { clearInterval(tic); enCours = null; }
}

export async function vueNouveau(vue, outils) {
  const dessine = () => {
    vue.innerHTML = `<div class="page"><div class="fil"><a href="#/dossiers">Dossiers</a><span>Nouveau</span></div><div class="tete-page"><div><h1>Nouveau dossier</h1><p class="sourdine">Le résultat se met à jour pendant la saisie. N’entrez pas de vraies données de clients.</p></div></div>
      <div class="onglets" role="group" aria-label="Mode de saisie"><button type="button" data-onglet="guide" aria-pressed="${onglet === 'guide'}">Saisie guidée</button><button type="button" data-onglet="pieces" aria-pressed="${onglet === 'pieces'}">Lecture des pièces</button></div><div id="zone">${onglet === 'guide' ? guide() : lecture()}</div></div>`;
    if (onglet === 'guide') majDirect(); else brancherLecture();
    typo(vue);
  };
  const majDirect = () => { const z = vue.querySelector('#direct'); z.innerHTML = direct(); typo(z); };
  const zone = () => { vue.querySelector('#zone').innerHTML = lecture(); typo(vue.querySelector('#zone')); brancherLecture(); };
  const brancherLecture = () => { const i = vue.querySelector('#fich'); if (!i) return; const z = vue.querySelector('#depot');
    i.onchange = () => ajouterFichiers(i.files, zone); vue.querySelector('#notes').oninput = e => { notes = e.target.value; };
    z.ondragover = e => { e.preventDefault(); z.classList.add('sur'); }; z.ondragleave = () => z.classList.remove('sur'); z.ondrop = e => { e.preventDefault(); ajouterFichiers(e.dataTransfer.files, zone); };
    vue.querySelectorAll('[data-t]').forEach(s => { s.onchange = () => { fichiers[+s.dataset.t].type = s.value; }; }); };
  dessine();
  vue.onclick = e => {
    const o = e.target.closest('[data-onglet]'); if (o) { onglet = o.dataset.onglet; dessine(); return; }
    const x = e.target.closest('[data-ote]'); if (x) { fichiers.splice(+x.dataset.ote, 1); zone(); return; }
    if (e.target.id === 'creer') { const d = instruire(f, E.numero()); delete d._regle; E.ajouter(d); f = structuredClone(VIDE); outils.annoncer('Dossier créé'); location.hash = `#/dossier/${d.id}`; }
    if (e.target.id === 'vider') { f = structuredClone(VIDE); dessine(); }
    if (e.target.id === 'lancer') lancer(vue, outils);
  };
  vue.oninput = e => { const F = vue.querySelector('#saisie'); if (!F || !F.contains(e.target)) return; const t = e.target;
    if (t.name === 'cA') f.a = t.value; else if (t.name === 'cB') f.b = t.value; else if (t.name === 'indice') f.indices = [...F.querySelectorAll('[name=indice]:checked')].map(i => i.value);
    else f[t.name] = t.type === 'checkbox' ? t.checked : t.value;
    F.querySelector('[data-si=impayee]').hidden = !f.impayee; F.querySelector('[data-si=garantie]').hidden = f.garantie === 'aucune';
    majDirect(); };
  if (serveur === null) { await detecter(); if (onglet === 'pieces' && vue.querySelector('#zone')) zone(); }
}
