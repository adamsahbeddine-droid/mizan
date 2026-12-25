// Mizan — fonction serveur : reçoit les pièces, interroge Claude (API Anthropic), renvoie la pré-analyse en JSON.
// Variables d'environnement : ANTHROPIC_API_KEY (obligatoire), ACCESS_CODE (recommandé), MODEL (facultatif).

const CASES=[
['C01','Même sens, même file','Choc à l’arrière','Le véhicule qui heurte l’arrière d’un autre circulant dans le même sens et sur la même file est responsable.','100 % heurtant'],
['C02','Même sens, files différentes','Changement de file','Le véhicule qui change de file et heurte (ou est heurté par) un véhicule circulant sur la file qu’il rejoint est responsable.','100 % changeant'],
['C03','Même sens, files différentes','Changements de file simultanés','Deux véhicules changent de file en même temps et se heurtent.','50 / 50'],
['C04','Même sens','Dépassement','Le véhicule qui dépasse et heurte le véhicule dépassé, sans que celui-ci ait changé de file, est responsable.','100 % dépassant'],
['C05','Même sens','Dépassement d’un véhicule tournant à gauche','Le dépassé tourne à gauche pendant que l’autre le dépasse ; faute partagée.','50 / 50'],
['C06','Stationnement','Sortie de stationnement','Le véhicule qui quitte un stationnement et heurte un véhicule en circulation est responsable.','100 % sortant'],
['C07','Stationnement','Manœuvre pour se garer','Le véhicule qui manœuvre pour se garer et heurte un véhicule en circulation est responsable.','100 % manœuvrant'],
['C08','Stationnement','Véhicule en stationnement heurté','Le véhicule qui heurte un véhicule à l’arrêt ou en stationnement régulier est responsable.','100 % heurtant'],
['C09','Stationnement','Ouverture de portière','Le conducteur ou passager qui ouvre une portière sur un véhicule en circulation engage la responsabilité de son véhicule.','100 % ouvrant'],
['C10','Sens inverses','Empiétement sur l’axe médian','Le véhicule qui empiète sur la moitié gauche de la chaussée est responsable.','100 % empiétant'],
['C11','Sens inverses','Empiétement non établi ou des deux','Position des véhicules sur la chaussée non prouvée, ou empiétement réciproque.','50 / 50'],
['C12','Sens inverses','Virage à gauche','Le véhicule qui tourne à gauche et coupe la trajectoire d’un véhicule venant en sens inverse est responsable.','100 % tournant'],
['C13','Intersection','Priorité à droite non respectée','À une intersection sans signalisation, le véhicule venant de gauche est responsable.','100 % venant de gauche'],
['C14','Intersection','Stop ou cédez-le-passage non respecté','Le véhicule soumis à un STOP ou à un cédez-le-passage qui s’engage et heurte un véhicule prioritaire est responsable.','100 % non prioritaire'],
['C15','Intersection','Feu rouge contesté','Chaque conducteur affirme être passé au vert, sans témoin ni élément objectif.','50 / 50'],
['C16','Intersection','Feu rouge établi','Le véhicule qui franchit un feu rouge (établi par témoin, PV ou aveu) est responsable.','100 % franchissant'],
['C17','Giratoire','Entrée dans un giratoire','Le véhicule qui entre dans un giratoire signalé et heurte un véhicule circulant sur l’anneau est responsable.','100 % entrant'],
['C18','Accès','Sortie d’un lieu non ouvert à la circulation','Le véhicule qui sort d’un parking, d’une station-service ou d’un chemin privé est responsable.','100 % sortant'],
['C19','Manœuvres','Marche arrière','Le véhicule effectuant une marche arrière est responsable.','100 % reculant'],
['C20','Manœuvres','Demi-tour','Le véhicule effectuant un demi-tour est responsable.','100 % manœuvrant']
];
const SCHEMA=`{
 "ref": "référence du dossier si présente, sinon \\"Nouveau dossier\\"",
 "resume": {"titre": "", "date": "", "lieu": "", "texte": "3 à 5 phrases factuelles",
   "vehicules": [{"role": "A (assuré) | B (tiers)", "conducteur": "", "vehicule": "", "assureur": "", "degats": ""}],
   "faits": ["faits établis, un par ligne"]},
 "responsabilite": {"cas_id": "C01..C20 ou HORS_BAREME", "cas_titre": "", "verdict": "non_responsable | partiel | responsable",
   "taux_A": 0, "confiance": 0, "justification": "", "elements": [{"source": "pièce + zone", "constat": ""}], "alternative": "cas concurrent et ce qui ferait basculer"},
 "couverture": {"statut": "couvert | non_couvert | indetermine", "periode": "", "synthese": "",
   "garanties": [{"nom": "", "applicable": true, "plafond": "", "franchise": "", "clause": "citation exacte du contrat"}],
   "exclusions": [{"exclusion": "", "statut": "non_applicable | a_verifier | applicable", "clause": "citation exacte", "note": ""}]},
 "fraude": {"score": 0, "niveau": "faible | moyen | eleve", "signaux": [{"gravite": "faible | moyen | eleve", "signal": "", "source": "", "detail": ""}],
   "conformes": ["contrôles de cohérence réussis"], "recommandation": ""},
 "chronologie": [{"date": "AAAA-MM-JJ", "evenement": "souscription, avenants, accident, déclaration, paiements…", "alerte": false}],
 "a_verifier": ["pièces ou points à obtenir / confirmer"],
 "prochaine_etape": ""
}`;

function buildPrompt(docs, notes) {
  let k = 0;
  const parts = docs.map(d => {
    const n = Math.max(0, Math.min(12, Number(d.nImages) || 0));
    const im = Array.from({ length: n }, () => `Image ${++k}`).join(', ');
    return `### Pièce : ${String(d.name).slice(0, 200)} (type : ${String(d.role).slice(0, 40)})${im ? `\nImages jointes : ${im}` : ''}${d.text ? `\nContenu texte :\n${String(d.text).slice(0, 60000)}` : ''}`;
  }).join('\n\n');
  return `Tu es un analyste sinistres automobile expert du marché marocain (constat amiable, convention d'indemnisation directe, code de la route marocain). Tu prépares une PRÉ-ANALYSE pour un gestionnaire, qui gardera la décision finale.

Règles :
- Le véhicule A est celui de l'assuré du gestionnaire (celui dont le contrat est fourni). Si ce n'est pas clair, prends le véhicule A du constat et signale-le dans a_verifier.
- Responsabilité : choisis le cas du barème ci-dessous qui correspond le mieux, en t'appuyant d'abord sur les cases cochées et le croquis, puis sur les observations. taux_A vaut 0, 50 ou 100. Si aucun cas ne convient, cas_id = "HORS_BAREME" et explique.
- Couverture : vérifie la période de validité à la date du sinistre, les garanties mobilisables, franchises, plafonds et exclusions. Les clauses doivent être des citations EXACTES du contrat fourni. N'invente jamais une clause : si le contrat est absent ou illisible, statut = "indetermine", garanties = [] et ajoute la demande dans a_verifier.
- Fraude : compare dates, heures, lieux, dégâts, points de choc, croquis, déclarations et historique du contrat. Score de 0 à 100 (faible < 30, moyen 30-60, élevé > 60). Liste aussi les contrôles réussis.
- Chaque affirmation cite sa source (nom de la pièce + zone). Sois factuel, concis, en français.

Barème de référence (20 cas) :
${CASES.map(c => `${c[0]} [${c[1]}] ${c[2]} : ${c[3]} → ${c[4]}`).join('\n')}

Pièces du dossier :
${parts || '(aucune pièce)'}
${notes ? `\n### Notes du gestionnaire\n${String(notes).slice(0, 10000)}` : ''}

Réponds UNIQUEMENT par un objet JSON valide, sans texte autour, au format :
${SCHEMA}`;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Méthode non autorisée.' });
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(500).json({ error: 'Le serveur n’est pas configuré (clé API manquante).' });
  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  if (process.env.ACCESS_CODE && body.code !== process.env.ACCESS_CODE)
    return res.status(401).json({ error: 'Code d’accès incorrect.' });

  const docs = Array.isArray(body.docs) ? body.docs.slice(0, 30) : [];
  const images = Array.isArray(body.images) ? body.images.slice(0, 12).filter(x => typeof x === 'string') : [];
  if (!docs.length && !String(body.notes || '').trim()) return res.status(400).json({ error: 'Dossier vide.' });

  const content = [
    ...images.map(data => ({ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data } })),
    { type: 'text', text: buildPrompt(docs, body.notes) }
  ];

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({ model: process.env.MODEL || 'claude-sonnet-5-5', max_tokens: 8000, messages: [{ role: 'user', content }] })
    });
    const j = await r.json();
    if (!r.ok) {
      console.error('Anthropic', r.status, j);
      const msg = r.status === 429 ? 'Trop de demandes, réessayez dans une minute.' : 'L’IA n’a pas pu traiter le dossier.';
      return res.status(502).json({ error: msg });
    }
    const text = (j.content || []).filter(c => c.type === 'text').map(c => c.text).join('');
    const a = text.indexOf('{'), b = text.lastIndexOf('}');
    if (a < 0 || b < a) return res.status(502).json({ error: 'Réponse illisible, relancez l’analyse.' });
    return res.status(200).json({ result: JSON.parse(text.slice(a, b + 1)) });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'L’analyse a échoué. Réessayez.' });
  }
}
