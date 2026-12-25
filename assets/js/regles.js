// Règles déterministes : délais du code des assurances (loi 17-99) et estimation.
const JOUR = 864e5;
export const date = s => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])) : null; };
export const iso = d => d.toISOString().slice(0, 10);
export const plus = (s, n) => iso(new Date(date(s).getTime() + n * JOUR));
export const jours = (a, b) => Math.round((date(b) - date(a)) / JOUR);

const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
export const jma = s => { const d = date(s); return d ? `${d.getUTCDate()} ${MOIS[d.getUTCMonth()]} ${d.getUTCFullYear()}` : '—'; };
export const court = s => { const d = date(s); return d ? `${String(d.getUTCDate()).padStart(2, '0')}/${String(d.getUTCMonth() + 1).padStart(2, '0')}/${d.getUTCFullYear()}` : '—'; };
export const mad = n => `${Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f')}\u00a0MAD`;

/** Article 20 : déclaration au plus tard dans les cinq jours de la survenance. */
export function declaration(accident, recue) {
  if (!date(accident) || !date(recue)) return null;
  const n = jours(accident, recue);
  return { jours: n, horsDelai: n > 5, anterieure: n < 0 };
}

/**
 * Article 21 : prime impayée dix jours après l'échéance, mise en demeure, puis suspension
 * vingt jours plus tard. Le contrat reprend pour l'avenir à midi le lendemain du paiement.
 */
export function suspension({ echeance, miseEnDemeure, paiement, accident }) {
  if (!date(miseEnDemeure) || !date(accident)) return { suspendue: false, debut: null, reprise: null };
  const debut = plus(miseEnDemeure, 20), reprise = date(paiement) ? plus(paiement, 1) : null;
  const prematuree = !!date(echeance) && jours(echeance, miseEnDemeure) < 10;
  if (date(paiement) && date(paiement) < date(debut)) return { suspendue: false, debut: null, reprise: null, prematuree };
  const apres = date(accident) >= date(debut), avant = !reprise || date(accident) < date(reprise);
  return { suspendue: apres && avant, debut, reprise, prematuree, heureADire: !!reprise && accident === reprise };
}

export const enVigueur = (debut, fin, accident) => !!date(debut) && !!date(accident) && date(accident) >= date(debut) && (!date(fin) || date(accident) <= date(fin));

/** Estimation avant expertise. La part du tiers passe par la convention, le reste par la garantie dommages. */
export function estimation({ devis = 0, tauxA = 0, couvert = true, garantie = false, plafond = Infinity, franchise = 0 }) {
  const tiers = devis * (1 - tauxA / 100), reste = devis - tiers;
  if (!couvert) return { convention: 0, dommages: 0, franchise: 0, total: 0, assure: devis, recours: tiers };
  const base = garantie ? Math.min(reste, plafond) : 0, f = Math.min(base, franchise), dommages = base - f;
  return { convention: tiers, dommages, franchise: f, total: tiers + dommages, assure: devis - tiers - dommages, recours: tiers };
}

export function vigilance(signaux) {
  const score = Math.min(100, (signaux || []).reduce((s, x) => s + (Number(x.pts) || 0), 0));
  return { score, niveau: score >= 60 ? 'eleve' : score >= 30 ? 'moyen' : 'faible' };
}
