// Transforme une saisie guidée en dossier instruit. Calcul local, sans IA.
import { cas, departager, partA, regle, CIRCONSTANCES } from './bareme.js';
import { court, declaration, enVigueur, iso, jours, date, jma, suspension } from './regles.js';

export const INDICES = [
  { id: 'lien', niv: 'eleve', pts: 26, t: 'Même nom ou même adresse pour les deux conducteurs', d: 'Un lien est possible entre les conducteurs. À faire préciser.' },
  { id: 'ancien', niv: 'eleve', pts: 20, t: 'Dégâts d’apparence ancienne', d: 'Rouille, poussière ou peinture ternie sur les zones touchées.' },
  { id: 'heure', niv: 'moyen', pts: 14, t: 'Heures ou lieux contradictoires entre les pièces', d: 'Le constat et la déclaration ne concordent pas.' },
  { id: 'inegal', niv: 'moyen', pts: 10, t: 'Dégâts très inégaux entre les véhicules', d: 'L’ampleur des dégâts ne correspond pas à un même choc.' },
  { id: 'nuit', niv: 'faible', pts: 4, t: 'De nuit et sans témoin', d: 'Rien ne vient confirmer les faits.' },
];
const lib = id => CIRCONSTANCES.find(c => c.id === id)?.t || 'non renseignée';
const maj = s => s.charAt(0).toUpperCase() + s.slice(1);

export function instruire(f, id = 'BROUILLON') {
  const r = departager(f.a, f.b), y = r.y || 'B', t = r.cas ? partA(r.cas, y) : null, X = y === 'A' ? 'B' : 'A';
  const garantie = f.garantie !== 'aucune', verifier = [], signaux = [], conformes = [];
  const decl = declaration(f.accident, f.recu), vig = enVigueur(f.debut, f.fin, f.accident);
  const s = f.impayee ? suspension({ echeance: f.echeance, miseEnDemeure: f.miseEnDemeure, paiement: f.paiement, accident: f.accident }) : { suspendue: false };

  // Couverture
  let statut = 'acquise', resume = 'Contrat en vigueur, prime réglée', texte = '';
  if (!date(f.accident) || !date(f.debut)) { statut = 'verifier'; resume = 'Dates à compléter'; texte = 'Indiquez la date de l’accident et le début du contrat pour vérifier la couverture.'; }
  else if (!vig) { statut = 'refusee'; resume = 'Contrat hors période'; texte = `L’accident du ${jma(f.accident)} n’entre pas dans la période du contrat, du ${jma(f.debut)} au ${jma(f.fin)}.`; }
  else if (s.suspendue && s.prematuree) { statut = 'verifier'; resume = 'Suspension contestable'; texte = 'La mise en demeure est partie moins de dix jours après l’échéance. Le code des assurances (article 21) prévoit ce délai : la suspension est à faire valider par le service juridique.'; verifier.push('Régularité de la mise en demeure'); }
  else if (s.suspendue) { statut = 'refusee'; resume = `Garantie suspendue depuis le ${court(s.debut)}`; texte = `Mise en demeure le ${jma(f.miseEnDemeure)} : la garantie est suspendue vingt jours plus tard, soit le ${jma(s.debut)} (article 21 du code des assurances). L’accident du ${jma(f.accident)} tombe dans cette période.${s.reprise ? ` Le paiement ne rétablit le contrat que le ${jma(s.reprise)} à midi, sans effet rétroactif.` : ''}`; verifier.push('Accusé de réception de la mise en demeure'); }
  else if (s.heureADire) { statut = 'verifier'; resume = 'Accident le jour de la reprise'; texte = `Le contrat reprend le ${jma(s.reprise)} à midi. L’accident a eu lieu ce jour-là : l’heure exacte décide de la couverture.`; verifier.push('Heure exacte de l’accident'); }
  else if (f.impayee && !date(f.miseEnDemeure)) { statut = 'verifier'; resume = 'Prime impayée, sans mise en demeure'; texte = 'Sans mise en demeure, la garantie n’est pas suspendue. L’envoi est à vérifier avant de conclure.'; verifier.push('Preuve d’envoi d’une mise en demeure'); }
  else { texte = `Le contrat était en vigueur le ${jma(f.accident)}.`; texte += t === 0 ? ' L’assuré n’étant pas responsable, son assureur l’indemnise par la convention, puis exerce le recours.' : garantie ? ' La garantie dommages prend en charge la part qui revient à l’assuré, après déduction de la franchise.' : ' Aucune garantie de dommages n’est souscrite : la part qui revient à l’assuré reste à sa charge.'; }
  if (decl?.horsDelai && statut !== 'refusee') { statut = 'verifier'; resume = `Déclaration au ${decl.jours}e jour`; texte += ' La déclaration dépasse le délai légal de cinq jours (article 20) : le motif du retard est à recueillir.'; }

  // Cohérence
  if (decl?.horsDelai) { signaux.push({ niv: 'moyen', pts: 8, t: `Déclaration au ${decl.jours}e jour`, d: 'Le délai légal est de cinq jours.' }); verifier.push('Motif du retard de déclaration'); }
  else if (decl && !decl.anterieure) conformes.push(`Déclaration reçue en ${decl.jours} jour${decl.jours > 1 ? 's' : ''}, dans le délai légal.`);
  if (decl?.anterieure) verifier.push('Dates : la déclaration précède l’accident');
  const nb = d => date(d) && date(f.accident) ? jours(d, f.accident) : null;
  const nc = nb(f.debut), ng = garantie ? nb(f.effet) : null;
  if (nc !== null && nc >= 0 && nc < 30) signaux.push({ niv: 'moyen', pts: 10, t: `Contrat souscrit ${nc} jour${nc > 1 ? 's' : ''} avant l’accident`, d: `Début du contrat le ${jma(f.debut)}.` });
  if (ng !== null && ng >= 0 && ng < 30 && f.effet !== f.debut) signaux.push({ niv: 'moyen', pts: 20, t: `Garantie dommages ajoutée ${ng} jour${ng > 1 ? 's' : ''} avant l’accident`, d: `Prise d’effet le ${jma(f.effet)}.` });
  if (f.impayee && date(f.paiement) && date(f.accident)) { const n = jours(f.accident, f.paiement); if (n >= 0 && n <= 7) signaux.push({ niv: 'eleve', pts: 28, t: n ? `Prime réglée ${n} jour${n > 1 ? 's' : ''} après l’accident` : 'Prime réglée le jour de l’accident', d: 'Le paiement suit de près le sinistre.' }); }
  for (const i of INDICES) if (f.indices.includes(i.id)) signaux.push({ niv: i.niv, pts: i.pts, t: i.t, d: i.d });
  if (f.indices.includes('ancien')) verifier.push('Expertise contradictoire des véhicules');
  if (f.indices.includes('lien')) verifier.push('Lien entre les conducteurs');
  if (f.signe) conformes.push('Le constat est signé par les deux conducteurs.'); else verifier.unshift('Procès-verbal, faute de constat signé par les deux conducteurs');
  if (!r.cas) verifier.unshift('Croquis et observations, pour choisir le cas du barème');
  signaux.sort((p, q) => q.pts - p.pts);

  const chrono = [[f.debut, 'Début du contrat'], garantie && f.effet !== f.debut && [f.effet, 'Garantie dommages', ng !== null && ng >= 0 && ng < 30], f.impayee && [f.echeance, 'Prime échue'], f.impayee && [f.miseEnDemeure, 'Mise en demeure'], s.debut && [s.debut, 'Garantie suspendue', true], [f.accident, 'Accident', false, true], f.impayee && [f.paiement, 'Prime réglée', true], [f.recu, 'Déclaration', decl?.horsDelai]]
    .filter(e => e && date(e[0])).map(([d, tt, alerte, acc]) => ({ d, t: tt, ...(alerte && { alerte: 1 }), ...(acc && { acc: 1 }) })).sort((p, q) => p.d.localeCompare(q.d));
  const suite = statut === 'refusee' ? 'Notifier la non-garantie à l’assuré, après contrôle des pièces.' : signaux.reduce((n, x) => n + x.pts, 0) >= 60 ? 'Transmettre au référent fraude et missionner un expert avant toute décision.' : !r.cas ? 'Compléter les éléments du constat avant de proposer un partage.' : verifier.length ? 'Obtenir les éléments manquants, puis valider le partage proposé.' : t === 0 ? 'Indemniser l’assuré par la convention et ouvrir le recours.' : 'Valider le partage et informer l’assuré de la part qui lui revient.';
  return {
    id, saisi: true, titre: r.cas ? r.cas.titre : 'Circonstances à préciser', ville: f.ville || 'Ville non précisée', lieu: f.lieu || 'Lieu non précisé', date: f.accident || iso(new Date()), heure: '', recu: f.recu || f.accident || iso(new Date()),
    cas: r.cas?.n ?? null, y, confiance: !f.signe ? 'Faible' : r.cas ? 'Moyenne' : 'Faible', confianceNote: f.signe ? 'saisie guidée, sans lecture des pièces' : 'constat non signé par les deux conducteurs',
    resume: `Le véhicule A ${lib(f.a)}. Le véhicule B ${lib(f.b)}.`, faits: [maj(`A ${lib(f.a)}.`), maj(`B ${lib(f.b)}.`)],
    vehicules: { A: { nom: f.nomA || 'Assuré', vehicule: 'Véhicule A', plaque: f.plaqueA || 'Plaque non précisée', assureur: 'Votre compagnie' }, B: { nom: f.nomB || 'Tiers', vehicule: 'Véhicule B', plaque: f.plaqueB || 'Plaque non précisée', assureur: 'Assureur du tiers' } },
    pieces: [], rues: [],
    resp: { texte: r.cas ? `Les circonstances cochées mènent au cas ${r.cas.n} du barème.` : r.motif, elements: [], bascule: '' },
    couv: { statut, resume, texte, garanties: [], exclusions: [] },
    montants: { devis: Number(f.devis) || 0, couvert: statut !== 'refusee', garantie, plafond: Number(f.plafond) || 0, franchise: Number(f.franchise) || 0 },
    signaux, conformes, chrono, verifier: [...new Set(verifier)], suite,
    _regle: r.cas ? regle(cas(r.cas.n), X, y) : r.motif,
  };
}
