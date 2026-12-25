// Dossiers de démonstration. Personnes, plaques, assureurs et contrats fictifs.
// Chaque source { p, q } renvoie à une pièce (p) et au passage exact cité (q) ;
// tests/dossiers.test.mjs vérifie que chaque passage existe bien dans la pièce.

export const DOSSIERS = [
{
  id: 'SIN-2026-11-0847', titre: 'Collision à une intersection', ville: 'Casablanca', lieu: 'Boulevard Ghandi, angle rue des Orangers',
  date: '2026-11-14', heure: '21 h 40', recu: '2026-11-18', cas: 15, y: 'B', confiance: 'Élevée', confianceNote: 'croquis signé par les deux conducteurs',
  rues: [{ x: 8, y: 50, t: 'Bd Ghandi' }, { x: 122, y: 184, t: 'Rue des Orangers', fin: 1 }],
  resume: 'L’assuré roule sur le boulevard Ghandi. Le véhicule B sort de la rue des Orangers et le heurte à l’avant droit. B invoque la priorité à droite, mais le croquis signé montre un stop sur sa voie.',
  faits: ['A circulait tout droit sur le boulevard.', 'B débouchait d’une voie équipée d’un stop.', 'Choc entre l’avant de B et l’avant droit de A.', 'Aucun blessé, aucun témoin.'],
  vehicules: {
    A: { nom: 'Youssef Alaoui', vehicule: 'Dacia Logan 2021', plaque: '48213-A-6', assureur: 'Votre compagnie' },
    B: { nom: 'Nadia Berrada', vehicule: 'Peugeot 208 2019', plaque: '77102-B-6', assureur: 'Rif Assurances' },
  },
  pieces: [
    { id: 'constat', type: 'Constat amiable', nom: 'Constat amiable, recto', kind: 'constat', c: {
      date: '14/11/2026', heure: '21 h 40', lieu: 'Casablanca, bd Ghandi, angle rue des Orangers', blesses: 'Non', temoins: 'Aucun',
      A: { nom: 'Youssef Alaoui', vehicule: 'Dacia Logan 2021', plaque: '48213-A-6', assureur: 'Votre compagnie, police AUT-2026-118452', cases: ['Circulait'], choc: 'avd', degats: 'Aile et portière avant droites, rétroviseur droit', obs: 'Néant' },
      B: { nom: 'Nadia Berrada', vehicule: 'Peugeot 208 2019', plaque: '77102-B-6', assureur: 'Rif Assurances, police RA-55-09311', cases: ['Venait de droite'], choc: 'av', degats: 'Pare-chocs avant, capot', obs: 'Je venais de droite, A ne m’a pas laissé passer.' },
      croquis: 'Panneau stop dessiné à l’entrée du carrefour, côté B.', signe: 'Signé par A et B' } },
    { id: 'photos', type: 'Photos', nom: 'Photos des dégâts (4)', kind: 'liste', items: ['Vue d’ensemble du côté droit de A : aile et portière avant enfoncées.', 'Rétroviseur droit arraché.', 'Rayures horizontales à 45 cm du sol, avec des traces de peinture blanche.', 'Compteur : 61 240 km.', 'Les quatre photos sont prises en plein jour.'] },
    { id: 'declaration', type: 'Déclaration', nom: 'Déclaration de l’assuré', kind: 'texte', t: 'Déclaration reçue le 18/11/2026.\n\nJe soussigné Youssef Alaoui déclare avoir été percuté le 14/11/2026 vers 19 h 30, alors que je circulais sur le boulevard Ghandi. Une Peugeot 208 blanche est sortie de la rue des Orangers sans marquer l’arrêt au stop et m’a heurté du côté droit.\n\nDevis du garage joint : 14 800 MAD TTC.' },
    { id: 'contrat', type: 'Contrat', nom: 'Conditions particulières et avenants', kind: 'texte', t: 'Police AUT-2026-118452. Assuré : Youssef Alaoui.\nVéhicule : Dacia Logan 2021, 48213-A-6. Usage : tourisme et trajet travail.\n\nPériode : du 01/03/2026 au 28/02/2027. Prime annuelle réglée le 01/03/2026.\n\nGaranties : responsabilité civile ; défense et recours, plafond 20 000 MAD ; bris de glace, plafond 6 000 MAD.\n\nAvenant n° 2 du 02/11/2026 : ajout de la garantie Dommages collision.\n\nArticle 7.4. L’assureur garantit les dommages subis par le véhicule assuré en cas de collision avec un véhicule identifié, dans la limite de 30 000 MAD, sous déduction d’une franchise de 2 000 MAD.\n\nArticle 7.6. La franchise n’est pas appliquée lorsque la responsabilité de l’assuré n’est pas engagée et que le tiers est identifié et assuré.\n\nArticle 12. Sont exclus les dommages survenus lorsque le conducteur n’est pas titulaire d’un permis de conduire en état de validité.' },
  ],
  resp: {
    texte: 'B se fonde sur la priorité à droite (cas 7). Cette règle ne joue pas ici : la voie de B est réglée par un stop, figuré sur le croquis que les deux conducteurs ont signé. Le cas 15, signalisation non respectée, s’applique.',
    elements: [
      { t: 'Un stop figure sur le croquis, du côté de B.', p: 'constat', q: 'Panneau stop dessiné à l’entrée du carrefour, côté B.' },
      { t: 'A circulait, sans aucune manœuvre cochée.', p: 'constat', q: 'Circulait' },
      { t: 'B invoque la priorité à droite.', p: 'constat', q: 'Je venais de droite, A ne m’a pas laissé passer.' },
    ],
    bascule: 'Sans stop, le cas 7 s’appliquerait et l’assuré serait responsable à 100 %. La présence du panneau est donc le point à confirmer.',
  },
  couv: {
    statut: 'acquise', resume: 'Contrat en vigueur, prime réglée',
    texte: 'Le contrat court du 1er mars 2026 au 28 février 2027 et la prime est payée. L’assuré n’étant pas responsable, son propre assureur l’indemnise par la convention, puis exerce le recours contre Rif Assurances.',
    garanties: [
      { nom: 'Dommages collision', joue: 'En réserve', plafond: '30 000 MAD', franchise: 'Non appliquée', p: 'contrat', q: 'La franchise n’est pas appliquée lorsque la responsabilité de l’assuré n’est pas engagée et que le tiers est identifié et assuré.' },
      { nom: 'Défense et recours', joue: 'Oui', plafond: '20 000 MAD', franchise: 'Aucune', p: 'contrat', q: 'défense et recours, plafond 20 000 MAD' },
    ],
    exclusions: [{ nom: 'Permis de conduire non valide', statut: 'À vérifier', note: 'La copie du permis n’est pas au dossier.', p: 'contrat', q: 'Sont exclus les dommages survenus lorsque le conducteur n’est pas titulaire d’un permis de conduire en état de validité.' }],
  },
  montants: { devis: 14800, couvert: true, garantie: true, plafond: 30000, franchise: 2000 },
  signaux: [
    { niv: 'moyen', pts: 20, t: 'Garantie collision ajoutée 12 jours avant l’accident', d: 'Effet limité : l’assuré n’étant pas responsable, l’indemnisation passe par la convention et non par cette garantie.', p: 'contrat', q: 'Avenant n° 2 du 02/11/2026 : ajout de la garantie Dommages collision.' },
    { niv: 'moyen', pts: 14, t: 'Deux heures d’écart entre le constat et la déclaration', d: '21 h 40 sur le constat, « vers 19 h 30 » dans la déclaration.', p: 'declaration', q: 'vers 19 h 30' },
    { niv: 'faible', pts: 4, t: 'Photos de jour pour un accident de nuit', d: 'Sans doute prises le lendemain. À faire confirmer.', p: 'photos', q: 'Les quatre photos sont prises en plein jour.' },
  ],
  conformes: ['Les dégâts de A correspondent au point de choc.', 'La peinture blanche relevée sur A correspond au véhicule B.', 'Déclaration reçue en 4 jours, dans le délai légal de 5 jours.'],
  chrono: [{ d: '2026-03-01', t: 'Début du contrat' }, { d: '2026-11-02', t: 'Garantie collision ajoutée', alerte: 1 }, { d: '2026-11-14', t: 'Accident', acc: 1 }, { d: '2026-11-18', t: 'Déclaration' }],
  verifier: ['Photo du stop rue des Orangers', 'Copie du permis de l’assuré', 'Heure exacte de l’accident'],
  suite: 'Indemniser l’assuré par la convention et ouvrir le recours contre Rif Assurances.',
},
{
  id: 'SIN-2026-11-0912', titre: 'Choc arrière à un feu rouge', ville: 'Rabat', lieu: 'Avenue des Palmiers',
  date: '2026-11-03', heure: '23 h 15', recu: '2026-11-14', cas: 1, y: 'B', confiance: 'Élevée', confianceNote: 'les deux conducteurs décrivent la même scène', extra: 'feu',
  rues: [{ x: 8, y: 50, t: 'Avenue des Palmiers' }],
  resume: 'L’assuré est arrêté au feu quand B le percute à l’arrière. Le partage de responsabilité ne fait pas débat. C’est la réalité de l’accident qui pose question : les deux conducteurs partagent nom et adresse, et les dégâts paraissent anciens.',
  faits: ['A était arrêté au feu rouge.', 'B reconnaît avoir heurté l’arrière de A.', 'Accident de nuit, sans témoin.', 'Déclaration reçue onze jours plus tard.'],
  vehicules: {
    A: { nom: 'Mehdi Kettani', vehicule: 'Hyundai i10 2017', plaque: '30551-A-1', assureur: 'Votre compagnie' },
    B: { nom: 'Omar Kettani', vehicule: 'Renault Clio 2015', plaque: '10984-D-1', assureur: 'Horizon Mutuelle' },
  },
  pieces: [
    { id: 'constat', type: 'Constat amiable', nom: 'Constat amiable, recto', kind: 'constat', c: {
      date: '03/11/2026', heure: '23 h 15', lieu: 'Rabat, avenue des Palmiers, au feu tricolore', blesses: 'Non', temoins: 'Aucun',
      A: { nom: 'Mehdi Kettani, 14 rue Ibn Khaldoun, Rabat', vehicule: 'Hyundai i10 2017', plaque: '30551-A-1', assureur: 'Votre compagnie, police AUT-2026-131907', cases: ['En stationnement ou à l’arrêt'], choc: 'ar', degats: 'Pare-chocs arrière et hayon', obs: 'Néant' },
      B: { nom: 'Omar Kettani, 14 rue Ibn Khaldoun, Rabat', vehicule: 'Renault Clio 2015', plaque: '10984-D-1', assureur: 'Horizon Mutuelle, police HM-7781-02', cases: ['Heurtait l’arrière, même sens et même file'], choc: 'av', degats: 'Une rayure', obs: 'Néant' },
      croquis: 'A arrêté au feu, B derrière lui sur la même file.', signe: 'Signé par A et B' } },
    { id: 'photos', type: 'Photos', nom: 'Photos des dégâts (3)', kind: 'liste', items: ['Véhicule A : pare-chocs arrière enfoncé, hayon éraflé.', 'Gros plan du hayon de A : traces de rouille au fond des éraflures.', 'Véhicule B : pare-chocs avant presque intact, une rayure légère.'] },
    { id: 'declaration', type: 'Déclaration', nom: 'Déclaration de l’assuré', kind: 'texte', t: 'Déclaration reçue le 14/11/2026.\n\nJe soussigné Mehdi Kettani déclare avoir été percuté à l’arrière le 03/11/2026 alors que j’étais arrêté au feu rouge. Je déclare tardivement car j’étais en déplacement.\n\nDevis du garage Al Amal : 23 500 MAD TTC (pare-chocs, hayon, feux arrière, peinture).' },
    { id: 'contrat', type: 'Contrat', nom: 'Conditions particulières', kind: 'texte', t: 'Police AUT-2026-131907. Assuré : Mehdi Kettani.\nVéhicule : Hyundai i10 2017, 30551-A-1. Formule tous risques.\n\nPériode : du 25/10/2026 au 24/10/2027. Souscription et règlement de la prime le 25/10/2026.\n\nGaranties : responsabilité civile ; défense et recours ; dommages tous accidents, franchise 5 000 MAD, plafond 62 000 MAD (valeur vénale).\n\nArticle 12. Sont exclus les dommages existant avant la prise d’effet du contrat, ainsi que leurs conséquences.\n\nArticle 15. L’assuré déclare tout sinistre dès qu’il en a connaissance et au plus tard dans les cinq jours de sa survenance.' },
  ],
  resp: {
    texte: 'Les cases cochées et le croquis concordent : B a heurté l’arrière de A, à l’arrêt sur la même file. Le cas 1 met toute la responsabilité à la charge de B.',
    elements: [
      { t: 'B a coché le choc arrière.', p: 'constat', q: 'Heurtait l’arrière, même sens et même file' },
      { t: 'Le croquis place B derrière A.', p: 'constat', q: 'A arrêté au feu, B derrière lui sur la même file.' },
    ],
    bascule: 'Si l’accident est arrangé, le barème n’a plus d’objet. La réalité du choc est à établir avant toute indemnisation.',
  },
  couv: {
    statut: 'verifier', resume: 'Contrat récent, deux réserves',
    texte: 'Le contrat était en vigueur depuis neuf jours. Deux réserves : la déclaration dépasse le délai légal de cinq jours, et les dégâts pourraient dater d’avant la souscription.',
    garanties: [
      { nom: 'Dommages tous accidents', joue: 'En réserve', plafond: '62 000 MAD', franchise: '5 000 MAD', p: 'contrat', q: 'dommages tous accidents, franchise 5 000 MAD, plafond 62 000 MAD (valeur vénale)' },
      { nom: 'Défense et recours', joue: 'Oui', plafond: 'Non précisé', franchise: 'Aucune', p: 'contrat', q: 'défense et recours' },
    ],
    exclusions: [
      { nom: 'Dommages antérieurs au contrat', statut: 'À vérifier', note: 'De la rouille est visible au fond des éraflures.', p: 'contrat', q: 'Sont exclus les dommages existant avant la prise d’effet du contrat, ainsi que leurs conséquences.' },
      { nom: 'Déclaration hors délai', statut: 'À vérifier', note: 'Reçue au 11e jour. L’assuré invoque un déplacement.', p: 'contrat', q: 'au plus tard dans les cinq jours de sa survenance' },
    ],
  },
  montants: { devis: 23500, couvert: true, garantie: true, plafond: 62000, franchise: 5000, gel: 'À ne pas engager avant l’expertise.' },
  signaux: [
    { niv: 'eleve', pts: 26, t: 'Même nom et même adresse pour les deux conducteurs', d: 'Un lien familial est probable. À faire préciser.', p: 'constat', q: 'Omar Kettani, 14 rue Ibn Khaldoun, Rabat' },
    { niv: 'eleve', pts: 20, t: 'Dégâts d’apparence ancienne', d: 'La rouille au fond des éraflures suggère un choc antérieur.', p: 'photos', q: 'traces de rouille au fond des éraflures' },
    { niv: 'moyen', pts: 10, t: 'Dégâts très inégaux', d: 'Une rayure sur B, 23 500 MAD de réparations sur A.', p: 'photos', q: 'pare-chocs avant presque intact, une rayure légère' },
    { niv: 'moyen', pts: 10, t: 'Contrat souscrit 9 jours avant l’accident', d: 'Formule tous risques prise le 25/10/2026.', p: 'contrat', q: 'Souscription et règlement de la prime le 25/10/2026.' },
    { niv: 'moyen', pts: 8, t: 'Déclaration au 11e jour', d: 'Le délai légal est de cinq jours.', p: 'declaration', q: 'Je déclare tardivement car j’étais en déplacement.' },
    { niv: 'faible', pts: 4, t: 'De nuit et sans témoin', d: 'Rien ne vient confirmer les faits.', p: 'constat', q: 'Aucun' },
  ],
  conformes: ['Les points de choc correspondent au croquis.', 'Le constat est signé par les deux conducteurs.'],
  chrono: [{ d: '2026-10-25', t: 'Souscription tous risques', alerte: 1 }, { d: '2026-11-03', t: 'Accident', acc: 1 }, { d: '2026-11-08', t: 'Fin du délai de déclaration' }, { d: '2026-11-14', t: 'Déclaration', alerte: 1 }],
  verifier: ['Expertise contradictoire des deux véhicules', 'Lien entre les deux conducteurs', 'Sinistres antérieurs et photos à la souscription', 'Justificatif du déplacement'],
  suite: 'Transmettre au référent fraude et missionner un expert avant toute décision.',
},
{
  id: 'SIN-2026-11-0955', titre: 'Collision dans un virage', ville: 'Al Haouz', lieu: 'Route d’Ourika, sortie de Tnine Ourika',
  date: '2026-11-21', heure: '16 h 05', recu: '2026-11-23', cas: 6, y: 'B', dessin: 'virage', confiance: 'Moyenne', confianceNote: 'versions contradictoires, aucun témoin',
  rues: [{ x: 312, y: 182, t: 'Route d’Ourika, sans ligne médiane', fin: 1 }],
  resume: 'A et B se croisent dans un virage sans marquage et se heurtent par l’avant gauche. Chacun accuse l’autre d’avoir mordu sur sa voie. La prime de l’assurée était impayée : elle l’a réglée le lendemain de l’accident.',
  faits: ['Route en virage, sans ligne médiane.', 'Les deux conducteurs ont coché « circulait ».', 'Les observations se contredisent.', 'Prime payée le lendemain de l’accident.'],
  vehicules: {
    A: { nom: 'Leila Bennani', vehicule: 'Toyota Yaris 2020', plaque: '61220-B-26', assureur: 'Votre compagnie' },
    B: { nom: 'Hamza Idrissi', vehicule: 'Kia Picanto 2022', plaque: '55870-A-26', assureur: 'Rif Assurances' },
  },
  pieces: [
    { id: 'constat', type: 'Constat amiable', nom: 'Constat amiable, recto', kind: 'constat', c: {
      date: '21/11/2026', heure: '16 h 05', lieu: 'Route d’Ourika, sortie de Tnine Ourika', blesses: 'Non', temoins: 'Aucun',
      A: { nom: 'Leila Bennani', vehicule: 'Toyota Yaris 2020', plaque: '61220-B-26', assureur: 'Votre compagnie, police AUT-2025-099314', cases: ['Circulait'], choc: 'avg', degats: 'Avant gauche, phare gauche', obs: 'B a coupé le virage.' },
      B: { nom: 'Hamza Idrissi', vehicule: 'Kia Picanto 2022', plaque: '55870-A-26', assureur: 'Rif Assurances, police RA-61-22870', cases: ['Circulait'], choc: 'avg', degats: 'Avant gauche', obs: 'A roulait au milieu de la route.' },
      croquis: 'Virage sans ligne médiane. Position des véhicules sur la chaussée non cotée.', signe: 'Signé par A et B' } },
    { id: 'photos', type: 'Photos', nom: 'Photos (2)', kind: 'liste', items: ['Véhicule A : avant gauche enfoncé, phare gauche cassé.', 'Vue de la route : virage sans marquage au sol.'] },
    { id: 'declaration', type: 'Déclaration', nom: 'Déclaration de l’assurée', kind: 'texte', t: 'Déclaration reçue le 23/11/2026.\n\nJe soussignée Leila Bennani déclare que le 21/11/2026, dans un virage de la route d’Ourika, le véhicule B a mordu sur ma voie.\n\nDevis : 9 200 MAD TTC.\n\nJe précise avoir réglé ma prime d’assurance en ligne le 22/11/2026.' },
    { id: 'contrat', type: 'Contrat', nom: 'Contrat et historique de paiement', kind: 'texte', t: 'Police AUT-2025-099314. Assurée : Leila Bennani.\nVéhicule : Toyota Yaris 2020, 61220-B-26. Contrat annuel à tacite reconduction, échéance au 01/10.\n\nGaranties : responsabilité civile ; défense et recours ; dommages collision, franchise 1 500 MAD, plafond 40 000 MAD.\n\nHistorique. Prime 2026-2027 échue le 01/10/2026 : impayée.\nMise en demeure envoyée en recommandé le 12/10/2026.\nPaiement reçu le 22/11/2026.\n\nArticle 9. À défaut de paiement de la prime dans les dix jours de son échéance, la garantie est suspendue vingt jours après la mise en demeure. Le contrat reprend ses effets pour l’avenir à midi, le lendemain du paiement.' },
  ],
  resp: {
    texte: 'Les véhicules se croisaient. Sans ligne médiane, sans témoin et sans cote sur le croquis, l’empiètement de l’un ou de l’autre ne peut pas être établi. Le cas 6 partage la responsabilité par moitié.',
    elements: [
      { t: 'Le croquis ne situe pas les véhicules sur la chaussée.', p: 'constat', q: 'Virage sans ligne médiane. Position des véhicules sur la chaussée non cotée.' },
      { t: 'A accuse B.', p: 'constat', q: 'B a coupé le virage.' },
      { t: 'B accuse A.', p: 'constat', q: 'A roulait au milieu de la route.' },
    ],
    bascule: 'Des traces au sol, un témoin ou un procès-verbal situant B sur la voie de A mèneraient au cas 5 : B responsable à 100 %.',
  },
  couv: {
    statut: 'refusee', resume: 'Garantie suspendue du 1er au 23 novembre',
    texte: 'Prime échue le 1er octobre, mise en demeure le 12 octobre : la garantie est suspendue depuis le 1er novembre (vingt jours, article 21 du code des assurances). L’accident du 21 novembre tombe dans cette période. Le paiement du 22 novembre ne rétablit le contrat que le 23 à midi, sans effet rétroactif.',
    garanties: [
      { nom: 'Dommages collision', joue: 'Non', plafond: '40 000 MAD', franchise: '1 500 MAD', p: 'contrat', q: 'la garantie est suspendue vingt jours après la mise en demeure' },
      { nom: 'Responsabilité civile', joue: 'À examiner', plafond: 'Légal', franchise: 'Aucune', p: 'contrat', q: 'Le contrat reprend ses effets pour l’avenir à midi, le lendemain du paiement.' },
    ],
    exclusions: [{ nom: 'Suspension pour prime impayée', statut: 'Applicable', note: 'L’accusé de réception de la mise en demeure est à joindre au dossier.', p: 'contrat', q: 'Mise en demeure envoyée en recommandé le 12/10/2026.' }],
  },
  prime: { echeance: '2026-10-01', miseEnDemeure: '2026-10-12', paiement: '2026-11-22' },
  montants: { devis: 9200, couvert: false, garantie: true, plafond: 40000, franchise: 1500 },
  signaux: [
    { niv: 'eleve', pts: 28, t: 'Prime réglée le lendemain de l’accident', d: 'Après sept semaines d’impayé. L’assurée le signale elle-même dans sa déclaration.', p: 'declaration', q: 'Je précise avoir réglé ma prime d’assurance en ligne le 22/11/2026.' },
    { niv: 'faible', pts: 4, t: 'Aucun témoin', d: 'Fréquent sur une route de montagne.', p: 'constat', q: 'Aucun' },
  ],
  conformes: ['Les dégâts à l’avant gauche correspondent à un croisement en virage.', 'Déclaration reçue en 2 jours.', 'Le constat est signé par les deux conducteurs.'],
  chrono: [{ d: '2026-10-01', t: 'Prime échue' }, { d: '2026-10-12', t: 'Mise en demeure' }, { d: '2026-11-01', t: 'Garantie suspendue', alerte: 1 }, { d: '2026-11-21', t: 'Accident', acc: 1 }, { d: '2026-11-22', t: 'Prime réglée', alerte: 1 }, { d: '2026-11-23', t: 'Déclaration' }],
  verifier: ['Accusé de réception de la mise en demeure', 'Avis juridique sur la responsabilité civile envers B', 'Traces, témoin ou procès-verbal situant les véhicules'],
  suite: 'Notifier la non-garantie à l’assurée et transmettre le volet responsabilité civile au service juridique.',
},
{
  id: 'SIN-2026-11-0988', titre: 'Sortie de stationnement', ville: 'Marrakech', lieu: 'Avenue Mohammed V',
  date: '2026-11-28', heure: '12 h 20', recu: '2026-11-30', cas: 13, y: 'A', confiance: 'Élevée', confianceNote: 'l’assurée a coché elle-même la manœuvre',
  rues: [{ x: 8, y: 42, t: 'Avenue Mohammed V' }],
  resume: 'L’assurée quitte sa place de stationnement et accroche B, qui circulait sur l’avenue. Elle est entièrement responsable. Son contrat ne couvre pas ses propres dégâts.',
  faits: ['A quittait un stationnement.', 'B circulait sur sa file.', 'Choc entre l’avant gauche de A et le côté droit de B.', 'Aucun blessé.'],
  vehicules: {
    A: { nom: 'Samira Ouazzani', vehicule: 'Renault Kangoo 2018', plaque: '22904-D-26', assureur: 'Votre compagnie' },
    B: { nom: 'Karim Tazi', vehicule: 'Volkswagen Golf 2020', plaque: '40177-B-26', assureur: 'Horizon Mutuelle' },
  },
  pieces: [
    { id: 'constat', type: 'Constat amiable', nom: 'Constat amiable, recto', kind: 'constat', c: {
      date: '28/11/2026', heure: '12 h 20', lieu: 'Marrakech, avenue Mohammed V', blesses: 'Non', temoins: 'Aucun',
      A: { nom: 'Samira Ouazzani', vehicule: 'Renault Kangoo 2018', plaque: '22904-D-26', assureur: 'Votre compagnie, police AUT-2024-071260', cases: ['Quittait un stationnement'], choc: 'avg', degats: 'Aile avant gauche, clignotant', obs: 'Je ne l’ai pas vu arriver.' },
      B: { nom: 'Karim Tazi', vehicule: 'Volkswagen Golf 2020', plaque: '40177-B-26', assureur: 'Horizon Mutuelle, police HM-8120-44', cases: ['Circulait'], choc: 'dr', degats: 'Portière avant droite', obs: 'Néant' },
      croquis: 'A sort de sa place en marche avant. B sur la file de droite.', signe: 'Signé par A et B' } },
    { id: 'photos', type: 'Photos', nom: 'Photos des dégâts (3)', kind: 'liste', items: ['Véhicule A : aile avant gauche froissée, clignotant cassé.', 'Véhicule B : portière avant droite enfoncée.', 'Vue des deux véhicules après le choc, prise de jour.'] },
    { id: 'declaration', type: 'Déclaration', nom: 'Déclaration de l’assurée', kind: 'texte', t: 'Déclaration reçue le 30/11/2026.\n\nJe soussignée Samira Ouazzani déclare avoir accroché un véhicule le 28/11/2026 vers 12 h 20 en quittant ma place de stationnement.\n\nDevis : 6 400 MAD TTC.' },
    { id: 'contrat', type: 'Contrat', nom: 'Conditions particulières', kind: 'texte', t: 'Police AUT-2024-071260. Assurée : Samira Ouazzani.\nVéhicule : Renault Kangoo 2018, 22904-D-26.\n\nPériode : du 15/06/2026 au 14/06/2027. Prime réglée le 12/06/2026.\n\nGaranties : responsabilité civile ; défense et recours. Aucune garantie de dommages au véhicule assuré n’est souscrite.' },
  ],
  resp: {
    texte: 'L’assurée a coché « quittait un stationnement » et le reconnaît dans ses observations. Le cas 13 met toute la responsabilité à sa charge.',
    elements: [
      { t: 'A a coché la sortie de stationnement.', p: 'constat', q: 'Quittait un stationnement' },
      { t: 'A reconnaît ne pas avoir vu B.', p: 'constat', q: 'Je ne l’ai pas vu arriver.' },
      { t: 'La déclaration confirme le constat.', p: 'declaration', q: 'en quittant ma place de stationnement' },
    ],
    bascule: 'Aucun élément du dossier ne pointe vers un autre cas.',
  },
  couv: {
    statut: 'acquise', resume: 'Responsabilité civile seule',
    texte: 'Le contrat est en vigueur. La responsabilité civile couvre les dommages causés à B, indemnisé par son assureur, qui exercera son recours. Les dégâts de l’assurée restent à sa charge.',
    garanties: [
      { nom: 'Responsabilité civile', joue: 'Oui', plafond: 'Légal', franchise: 'Aucune', p: 'contrat', q: 'responsabilité civile' },
      { nom: 'Dommages au véhicule assuré', joue: 'Non', plafond: 'Sans objet', franchise: 'Sans objet', p: 'contrat', q: 'Aucune garantie de dommages au véhicule assuré n’est souscrite.' },
    ],
    exclusions: [],
  },
  montants: { devis: 6400, couvert: true, garantie: false, plafond: 0, franchise: 0 },
  signaux: [],
  conformes: ['Constat, déclaration et photos concordent.', 'Déclaration reçue en 2 jours.', 'Contrat en cours depuis plusieurs mois.', 'Le constat est signé par les deux conducteurs.'],
  chrono: [{ d: '2026-06-15', t: 'Début de la période' }, { d: '2026-11-28', t: 'Accident', acc: 1 }, { d: '2026-11-30', t: 'Déclaration' }],
  verifier: [],
  suite: 'Informer l’assurée que ses dégâts ne sont pas couverts et attendre le recours d’Horizon Mutuelle.',
},
{
  id: 'SIN-2026-12-0014', titre: 'Changement de file', ville: 'Casablanca', lieu: 'Boulevard Zerktouni',
  date: '2026-12-02', heure: '08 h 35', recu: '2026-12-04', cas: 3, y: 'B', confiance: 'Faible', confianceNote: 'constat non signé par B',
  rues: [{ x: 8, y: 50, t: 'Bd Zerktouni' }],
  resume: 'L’assuré déclare que B s’est rabattu sur sa file sans prévenir. B est reparti sans signer le constat. La version de l’assuré mène au cas 3, mais le constat n’est pas recevable en l’état.',
  faits: ['Circulation dense, deux files dans le même sens.', 'B aurait changé de file.', 'B n’a pas signé le constat.', 'La plaque de B est relevée.'],
  vehicules: {
    A: { nom: 'Rachid Benjelloun', vehicule: 'Skoda Octavia 2023', plaque: '15508-E-6', assureur: 'Votre compagnie' },
    B: { nom: 'Conducteur non identifié', vehicule: 'Fiat Doblo', plaque: '69341-A-6', assureur: 'À identifier' },
  },
  pieces: [
    { id: 'constat', type: 'Constat amiable', nom: 'Constat rempli par l’assuré seul', kind: 'constat', c: {
      date: '02/12/2026', heure: '08 h 35', lieu: 'Casablanca, boulevard Zerktouni', blesses: 'Non', temoins: 'Aucun',
      A: { nom: 'Rachid Benjelloun', vehicule: 'Skoda Octavia 2023', plaque: '15508-E-6', assureur: 'Votre compagnie, police AUT-2024-088015', cases: ['Circulait'], choc: 'avd', degats: 'Aile avant droite, optique, pare-chocs', obs: 'B s’est rabattu sans clignotant puis est reparti.' },
      B: { nom: 'Non renseigné', vehicule: 'Fiat Doblo', plaque: '69341-A-6', assureur: 'Non renseigné', cases: [], choc: 'arg', degats: 'Non renseigné', obs: 'Néant' },
      croquis: 'Deux files dans le même sens. B se rabat de la file de droite vers la file de gauche.', signe: 'Signé par A uniquement' } },
    { id: 'photos', type: 'Photos', nom: 'Photos des dégâts (2)', kind: 'liste', items: ['Véhicule A : aile avant droite et optique cassées.', 'Plaque du véhicule B photographiée au moment de son départ.'] },
    { id: 'declaration', type: 'Déclaration', nom: 'Déclaration de l’assuré', kind: 'texte', t: 'Déclaration reçue le 04/12/2026.\n\nJe soussigné Rachid Benjelloun déclare que le 02/12/2026 à 08 h 35, un Fiat Doblo a changé de file sans clignotant et a heurté mon véhicule à l’avant droit. Le conducteur est reparti sans signer.\n\nDevis : 31 200 MAD TTC.' },
    { id: 'contrat', type: 'Contrat', nom: 'Conditions particulières', kind: 'texte', t: 'Police AUT-2024-088015. Assuré : Rachid Benjelloun.\nVéhicule : Skoda Octavia 2023, 15508-E-6. Formule tous risques.\n\nPériode : du 10/02/2026 au 09/02/2027. Prime réglée le 05/02/2026.\n\nGaranties : responsabilité civile ; défense et recours ; dommages tous accidents, franchise 3 000 MAD, plafond 180 000 MAD (valeur vénale).' },
  ],
  resp: {
    texte: 'Si la version de l’assuré est confirmée, le cas 3 met toute la responsabilité à la charge de B. Mais la convention ne retient que les informations remplies par les deux conducteurs : ce constat n’est signé que par A.',
    elements: [
      { t: 'Le croquis montre B changeant de file.', p: 'constat', q: 'Deux files dans le même sens. B se rabat de la file de droite vers la file de gauche.' },
      { t: 'Le constat ne porte qu’une signature.', p: 'constat', q: 'Signé par A uniquement' },
      { t: 'La plaque de B est disponible.', p: 'photos', q: 'Plaque du véhicule B photographiée au moment de son départ.' },
    ],
    bascule: 'Sans procès-verbal ni reconnaissance de B, un choc latéral dont l’origine n’est pas établie relève du cas 2 : responsabilité partagée.',
  },
  couv: {
    statut: 'acquise', resume: 'Tous risques, prime réglée',
    texte: 'Le contrat est en vigueur. Si le recours contre B n’aboutit pas, la garantie dommages tous accidents prend le relais, après déduction de la franchise de 3 000 MAD.',
    garanties: [
      { nom: 'Dommages tous accidents', joue: 'En réserve', plafond: '180 000 MAD', franchise: '3 000 MAD', p: 'contrat', q: 'dommages tous accidents, franchise 3 000 MAD, plafond 180 000 MAD (valeur vénale)' },
      { nom: 'Défense et recours', joue: 'Oui', plafond: 'Non précisé', franchise: 'Aucune', p: 'contrat', q: 'défense et recours' },
    ],
    exclusions: [],
  },
  montants: { devis: 31200, couvert: true, garantie: true, plafond: 180000, franchise: 3000, gel: 'Sous réserve d’identifier l’assureur de B.' },
  signaux: [
    { niv: 'moyen', pts: 12, t: 'Une seule version des faits', d: 'B n’a rien signé et n’a pas été entendu.', p: 'constat', q: 'Signé par A uniquement' },
  ],
  conformes: ['Déclaration reçue en 2 jours.', 'Les dégâts correspondent à la version de l’assuré.', 'Contrat ancien, sans modification récente.'],
  chrono: [{ d: '2026-02-10', t: 'Début de la période' }, { d: '2026-12-02', t: 'Accident', acc: 1 }, { d: '2026-12-04', t: 'Déclaration' }],
  verifier: ['Procès-verbal ou dépôt de plainte', 'Assureur de B à partir de la plaque', 'Version du conducteur de B'],
  suite: 'Demander un procès-verbal à l’assuré et identifier l’assureur de B à partir de la plaque.',
},
{
  id: 'SIN-2026-12-0031', titre: 'Marche arrière sur un parking', ville: 'Fès', lieu: 'Parking d’un supermarché, route d’Imouzzer',
  date: '2026-12-05', heure: '17 h 10', recu: '2026-12-07', cas: 12, y: 'B', confiance: 'Élevée', confianceNote: 'versions concordantes',
  rues: [{ x: 8, y: 50, t: 'Allée du parking' }],
  resume: 'B recule dans l’allée du parking et heurte l’avant de A, qui attendait derrière lui. Les deux conducteurs donnent la même version. Le barème s’applique aussi sur un lieu privé.',
  faits: ['A était arrêté dans l’allée.', 'B reculait.', 'Choc entre l’arrière de B et l’avant de A.', 'Accident sur un parking privé.'],
  vehicules: {
    A: { nom: 'Hajar Fassi', vehicule: 'Citroën C3 2022', plaque: '33861-A-15', assureur: 'Votre compagnie' },
    B: { nom: 'Driss Lahlou', vehicule: 'Dacia Duster 2019', plaque: '18450-B-15', assureur: 'Rif Assurances' },
  },
  pieces: [
    { id: 'constat', type: 'Constat amiable', nom: 'Constat amiable, recto', kind: 'constat', c: {
      date: '05/12/2026', heure: '17 h 10', lieu: 'Fès, parking d’un supermarché, route d’Imouzzer', blesses: 'Non', temoins: 'Aucun',
      A: { nom: 'Hajar Fassi', vehicule: 'Citroën C3 2022', plaque: '33861-A-15', assureur: 'Votre compagnie, police AUT-2025-104478', cases: ['En stationnement ou à l’arrêt'], choc: 'av', degats: 'Pare-chocs avant, plaque', obs: 'Néant' },
      B: { nom: 'Driss Lahlou', vehicule: 'Dacia Duster 2019', plaque: '18450-B-15', assureur: 'Rif Assurances, police RA-47-10092', cases: ['Reculait'], choc: 'ar', degats: 'Pare-chocs arrière', obs: 'Je reculais, je ne l’ai pas vue.' },
      croquis: 'A arrêté dans l’allée, B recule vers lui.', signe: 'Signé par A et B' } },
    { id: 'photos', type: 'Photos', nom: 'Photos des dégâts (2)', kind: 'liste', items: ['Véhicule A : pare-chocs avant fendu, plaque tordue.', 'Véhicule B : pare-chocs arrière enfoncé.'] },
    { id: 'declaration', type: 'Déclaration', nom: 'Déclaration de l’assurée', kind: 'texte', t: 'Déclaration reçue le 07/12/2026.\n\nJe soussignée Hajar Fassi déclare avoir été heurtée le 05/12/2026 par un véhicule qui reculait sur le parking.\n\nDevis : 3 900 MAD TTC.' },
    { id: 'contrat', type: 'Contrat', nom: 'Conditions particulières', kind: 'texte', t: 'Police AUT-2025-104478. Assurée : Hajar Fassi.\nVéhicule : Citroën C3 2022, 33861-A-15.\n\nPériode : du 20/04/2026 au 19/04/2027. Prime réglée le 18/04/2026.\n\nGaranties : responsabilité civile ; défense et recours.' },
  ],
  resp: {
    texte: 'B a coché « reculait » et le confirme dans ses observations. Le cas 12 met toute la responsabilité à sa charge.',
    elements: [
      { t: 'B a coché la marche arrière.', p: 'constat', q: 'Reculait' },
      { t: 'B reconnaît la manœuvre.', p: 'constat', q: 'Je reculais, je ne l’ai pas vue.' },
    ],
    bascule: 'Aucun élément du dossier ne pointe vers un autre cas.',
  },
  couv: {
    statut: 'acquise', resume: 'Contrat en vigueur, prime réglée',
    texte: 'Le contrat est en vigueur. L’assurée n’étant pas responsable, son assureur l’indemnise par la convention, puis exerce le recours contre Rif Assurances.',
    garanties: [{ nom: 'Défense et recours', joue: 'Oui', plafond: 'Non précisé', franchise: 'Aucune', p: 'contrat', q: 'défense et recours' }],
    exclusions: [],
  },
  montants: { devis: 3900, couvert: true, garantie: false, plafond: 0, franchise: 0 },
  signaux: [],
  conformes: ['Constat, déclaration et photos concordent.', 'Déclaration reçue en 2 jours.', 'Le constat est signé par les deux conducteurs.'],
  chrono: [{ d: '2026-04-20', t: 'Début de la période' }, { d: '2026-12-05', t: 'Accident', acc: 1 }, { d: '2026-12-07', t: 'Déclaration' }],
  verifier: [],
  suite: 'Régler l’assurée par la convention et ouvrir le recours contre Rif Assurances.',
  decision: { etat: 'valide', taux: null, motif: '', log: [{ t: '2026-12-08T10:12', m: 'Pré-analyse validée : A 0 %' }, { t: '2026-12-08T10:04', m: 'Dossier ouvert' }] },
},
];
