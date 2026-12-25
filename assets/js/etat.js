// État de la démo : décisions et dossiers saisis, gardés dans ce navigateur uniquement.
import { DOSSIERS } from './dossiers.js';
import { cas, partA } from './bareme.js';
import { vigilance } from './regles.js';

const CLE = 'mizan.v3';
const vide = () => ({ decisions: {}, saisis: [] });
let S = vide();
try { S = { ...vide(), ...JSON.parse(localStorage.getItem(CLE) || '{}') }; } catch { S = vide(); }
// Les dossiers issus de pièces réelles restent en mémoire : ils ne sont jamais enregistrés.
const volatils = [];

const ecrire = () => { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch { /* stockage indisponible : la démo continue en mémoire */ } };
export const maintenant = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 16); };

export const tous = () => [...volatils, ...S.saisis, ...DOSSIERS];
export const trouver = id => tous().find(d => d.id === id);
const depart = d => d.decision || { etat: 'attente', taux: null, motif: '', faits: [], log: [{ t: `${d.recu}T09:00`, m: `Pré-analyse établie${taux0(d) === null ? '' : ` : A ${taux0(d)} %`}` }] };
export const decision = d => S.decisions[d.id] || depart(d);
export function decider(d, chg, message) {
  const x = structuredClone(decision(d));
  Object.assign(x, chg); if (message) x.log.unshift({ t: maintenant(), m: message });
  S.decisions[d.id] = x; ecrire(); return x;
}
export const taux0 = d => (d.taux !== undefined ? d.taux : cas(d.cas) ? partA(cas(d.cas), d.y) : null);
export const taux = d => decision(d).taux ?? taux0(d);
export const score = d => vigilance(d.signaux);
export function ajouter(d, { garder = true } = {}) { if (garder) { S.saisis.unshift(d); ecrire(); } else volatils.unshift(d); }
export function reinitialiser() { S = vide(); volatils.length = 0; try { localStorage.removeItem(CLE); } catch { /* rien à effacer */ } }
export const numero = () => `SIN-DEMO-${String(S.saisis.length + volatils.length + 1).padStart(3, '0')}`;
