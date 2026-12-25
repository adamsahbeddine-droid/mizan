// Barème de responsabilité de la Convention d'Indemnisation Directe (CID),
// édition juin 2006 et avenant 1/2008. Formulations résumées.
// X et Y désignent les deux véhicules ; x et y leur part de responsabilité en %.
// Module sans dépendance au navigateur : il sert au site, au serveur et aux tests.

export const FAMILLES = {
  meme: 'Même sens de circulation',
  inverse: 'Sens inverses',
  carrefour: 'Intersections et signalisation',
  arret: 'Arrêt et stationnement',
  autres: 'Manœuvres et cas particuliers',
};

export const CAS = [
  { n: 1, fam: 'meme', titre: 'Choc arrière sur la même file', x: 0, y: 100,
    regle: '{Y} heurte l’arrière de {X}, qui le précède sur la même file. {Y} est responsable en totalité.',
    note: 'Un recul de X n’est retenu que si X le reconnaît ou si un témoin le confirme.' },
  { n: 2, fam: 'meme', titre: 'Choc latéral entre deux files', x: 50, y: 50,
    regle: '{X} et {Y} roulent dans le même sens sur deux files et se touchent par le côté, sans que le changement de file de l’un soit établi. La responsabilité est partagée.',
    note: 'Vaut aussi quand les deux changent de file en même temps.' },
  { n: 3, fam: 'meme', titre: 'Changement de file', x: 0, y: 100,
    regle: '{Y} change de file et heurte {X}, qui reste sur la sienne. {Y} est responsable en totalité.' },
  { n: 4, fam: 'meme', titre: 'Changement de file et dépassement par la gauche de l’axe', x: 50, y: 50,
    regle: '{Y} change de file pour tourner dans une rue latérale pendant que {X} franchit l’axe médian. La responsabilité est partagée.' },
  { n: 5, fam: 'inverse', titre: 'Franchissement de l’axe médian', x: 0, y: 100,
    regle: '{Y} empiète sur la voie de {X}, qui circule normalement en sens inverse. {Y} est responsable en totalité.',
    note: 'Vaut aussi quand Y tourne à gauche.' },
  { n: 6, fam: 'inverse', titre: 'Position impossible à établir', x: 50, y: 50,
    regle: '{X} et {Y} se croisent. Les deux empiètent, ou rien ne permet de situer leur position par rapport à l’axe. La responsabilité est partagée.' },
  { n: 7, fam: 'carrefour', titre: 'Priorité à droite', x: 0, y: 100,
    regle: '{X} vient de droite et roule sur sa voie. {Y} devait lui céder le passage : il est responsable en totalité.' },
  { n: 8, fam: 'carrefour', titre: 'Prioritaire circulant à gauche', x: 50, y: 50,
    regle: '{X} vient de droite mais empiète sur l’axe médian. La responsabilité est partagée avec {Y}.',
    note: 'Si les deux véhicules empiètent, le cas 7 s’applique.' },
  { n: 9, fam: 'arret', titre: 'Véhicule à l’arrêt régulier', x: 0, y: 100,
    regle: '{Y} heurte {X}, arrêté ou stationné régulièrement. {Y} est responsable en totalité.' },
  { n: 10, fam: 'arret', titre: 'Véhicule en arrêt irrégulier', x: 50, y: 50,
    regle: '{Y} heurte {X}, stationné en double file ou à un endroit qui gêne la circulation. La responsabilité est partagée.' },
  { n: 11, fam: 'autres', titre: 'Chute d’un objet transporté', x: 0, y: 100,
    regle: 'Un objet transporté par {Y}, ou un élément de son véhicule, tombe sur {X}. {Y} est responsable en totalité.',
    note: 'Un objet déjà immobile sur la chaussée est un obstacle : la convention ne s’applique pas.' },
  { n: 12, fam: 'autres', titre: 'Marche arrière ou demi-tour', x: 0, y: 100,
    regle: '{Y} recule, fait demi-tour ou se met en travers et heurte {X}. {Y} est responsable en totalité.' },
  { n: 13, fam: 'arret', titre: 'Sortie de stationnement ou de lieu privé', x: 0, y: 100,
    regle: '{Y} quitte un stationnement, un lieu privé ou un chemin de terre et heurte {X}. {Y} est responsable en totalité.' },
  { n: 14, fam: 'arret', titre: 'Ouverture de portière', x: 0, y: 100,
    regle: 'Une portière de {Y} s’ouvre au passage de {X}. {Y} est responsable en totalité, que le mouvement soit terminé ou non.' },
  { n: 15, fam: 'carrefour', titre: 'Signalisation non respectée', x: 0, y: 100,
    regle: '{Y} n’a pas respecté un stop, un feu, un sens interdit ou une interdiction de dépasser ou de tourner. Il est responsable en totalité.' },
  { n: 16, fam: 'arret', titre: 'Face-à-face à l’entrée d’un parking', x: 50, y: 50,
    regle: '{Y} sort d’une aire de stationnement pendant que {X} y entre. La responsabilité est partagée.' },
  { n: 17, fam: 'autres', titre: 'Accident en chaîne', x: null, y: null,
    regle: 'Si la projection est établie, le véhicule projeteur répond de tous ceux qui le précèdent. Sinon, chacun répond du véhicule qu’il a heurté.',
    note: 'Pas de pourcentage fixe : la part se calcule véhicule par véhicule.' },
  { n: 18, fam: 'autres', titre: 'Carambolage', x: 50, y: 50,
    regle: 'L’ordre des chocs ne peut pas être reconstitué. Chaque véhicule est indemnisé à hauteur de la moitié de ses dommages.',
    note: 'Le montant total est arrêté par la commission de la convention.' },
  { n: 19, fam: 'carrefour', titre: 'Feu tricolore, versions contradictoires', x: 50, y: 50,
    regle: '{X} et {Y} affirment tous deux être passés au vert et rien ne permet de trancher. La responsabilité est partagée.' },
];

export const cas = n => CAS.find(c => c.n === Number(n)) || null;
export const regle = (c, X = 'X', Y = 'Y') => c.regle.replaceAll('{X}', X).replaceAll('{Y}', Y);
/** Part de responsabilité de A quand le véhicule fautif (Y) est `y`. */
export const partA = (c, y) => (c.x === null ? null : y === 'A' ? c.y : c.x);

/* ---------- Circonstances du constat ---------- */
// `faute` : cas appliqué quand un seul des deux véhicules est dans cette situation.
export const CIRCONSTANCES = [
  { id: 'circule', t: 'circulait normalement' },
  { id: 'arret', t: 'était à l’arrêt ou stationné' },
  { id: 'droite', t: 'venait de droite, à un carrefour' },
  { id: 'arriere', t: 'a heurté l’arrière, même file', faute: 1 },
  { id: 'file', t: 'changeait de file', faute: 3 },
  { id: 'empiete', t: 'empiétait sur la voie inverse', faute: 5 },
  { id: 'signal', t: 'n’a pas respecté un stop ou un feu', faute: 15 },
  { id: 'recule', t: 'reculait ou faisait demi-tour', faute: 12 },
  { id: 'quitte', t: 'quittait un stationnement', faute: 13 },
  { id: 'portiere', t: 'ouvrait une portière', faute: 14 },
];
const circ = id => CIRCONSTANCES.find(c => c.id === id);

/**
 * Propose un cas du barème à partir d'une circonstance par véhicule.
 * Renvoie { cas, y } où y est le véhicule placé en position Y, ou { cas: null, motif }.
 */
export function departager(a, b) {
  const A = circ(a), B = circ(b);
  if (!A || !B) return { cas: null, motif: 'Choisissez une circonstance pour chaque véhicule.' };
  if (A.faute && B.faute) {
    if (a === 'file' && b === 'file') return { cas: cas(2), y: 'B' };
    if (a === 'empiete' && b === 'empiete') return { cas: cas(6), y: 'B' };
    return { cas: null, motif: 'Deux manœuvres en conflit. Le barème demande de comparer l’ensemble des éléments : le dossier part en examen par le gestionnaire.' };
  }
  if (A.faute || B.faute) return { cas: cas((A.faute ? A : B).faute), y: A.faute ? 'A' : 'B' };
  if (a === 'arret' && b === 'arret') return { cas: null, motif: 'Deux véhicules à l’arrêt ne peuvent pas entrer en collision. Le constat est à faire préciser.' };
  if (a === 'arret' || b === 'arret') return { cas: cas(9), y: a === 'arret' ? 'B' : 'A' };
  if (a === 'droite' && b === 'droite') return { cas: null, motif: 'Les deux conducteurs disent venir de droite. Le croquis doit trancher.' };
  if (a === 'droite' || b === 'droite') return { cas: cas(7), y: a === 'droite' ? 'B' : 'A' };
  return { cas: cas(6), y: 'B' };
}

/* ---------- Croquis ---------- */
const STYLE = {
  A: ['var(--a,#2450b8)', '#fff'], B: ['var(--b,#ffce3a)', 'var(--ink,#101b33)'],
  X: ['#fff', 'var(--ink,#101b33)'], Y: ['var(--ink,#101b33)', '#fff'],
};
const INK = 'var(--ink,#101b33)', ROUTE = 'var(--route,#fff)', BORD = 'var(--bord,#b9c7e0)', AXE = 'var(--axe,#8da0c4)';

function voiture(x, y, r, lettre, k = 1) {
  const [f, t] = STYLE[lettre] || ['#d5ddec', INK];
  return `<g transform="translate(${x} ${y}) scale(${k})"><g transform="rotate(${r})"><rect x="-27" y="-13" width="54" height="26" rx="7" fill="${f}" stroke="${INK}" stroke-width="1.4"/>`
    + `<path d="M10 -10.5 17 -8V8L10 10.5Z" fill="${lettre === 'Y' || lettre === 'A' ? '#fff' : INK}" opacity=".8"/><path d="M-18 -8.5 -14 -10V10L-18 8.5Z" fill="${lettre === 'Y' || lettre === 'A' ? '#fff' : INK}" opacity=".45"/></g>`
    + `${lettre ? `<text y="5.2" text-anchor="middle" font-size="15" font-weight="700" fill="${t}">${lettre}</text>` : ''}</g>`;
}
const fleche = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${INK}" stroke-width="2" fill="none"/><path d="M0 0-8-4.5V4.5Z" transform="translate(${x2} ${y2}) rotate(${a})" fill="${INK}"/>`; };
const choc = (x, y) => { let p = ''; for (let i = 0; i < 16; i++) { const r = i % 2 ? 5.5 : 12, a = i * Math.PI / 8; p += `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)} `; }
  return `<polygon class="choc" points="${p}" fill="var(--rouge,#c8102e)" stroke="#fff" stroke-width="1.6"/>`; };
const horiz = (y = 58, h = 84) => `<rect x="-10" y="${y}" width="340" height="${h}" fill="${ROUTE}" stroke="${BORD}" stroke-width="2"/>`;
const vert = (x, w, y0 = -10, y1 = 210) => `<rect x="${x}" y="${y0}" width="${w}" height="${y1 - y0}" fill="${ROUTE}" stroke="${BORD}" stroke-width="2"/>`;
const axe = (y = 100, x1 = 0, x2 = 320, plein) => `<path d="M${x1} ${y}H${x2}" stroke="${AXE}" stroke-width="2.4" ${plein ? '' : 'stroke-dasharray="14 10"'}/>`;
const axeV = (x, y1, y2) => `<path d="M${x} ${y1}V${y2}" stroke="${AXE}" stroke-width="2.4" stroke-dasharray="12 9"/>`;
const carrefour = () => `${horiz()}${vert(130, 84)}<rect x="131" y="59" width="82" height="82" fill="${ROUTE}"/>${axe(100, 0, 124)}${axe(100, 220, 320)}${axeV(172, 0, 52)}${axeV(172, 148, 200)}`;
const stop = (x, y) => `<g transform="translate(${x} ${y})"><polygon points="-5.8,-14 5.8,-14 14,-5.8 14,5.8 5.8,14 -5.8,14 -14,5.8 -14,-5.8" fill="var(--rouge,#c8102e)" stroke="#fff" stroke-width="1.5"/><text y="3.4" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">STOP</text></g>`;
const feu = (x, y, rouge = true) => `<g transform="translate(${x} ${y})"><rect x="-8" y="-19" width="16" height="38" rx="4" fill="${INK}"/><circle cy="-11" r="4.2" fill="${rouge ? 'var(--rouge,#c8102e)' : '#5b6785'}"/><circle r="4.2" fill="#5b6785"/><circle cy="11" r="4.2" fill="${rouge ? '#5b6785' : 'var(--vert,#0e7a54)'}"/></g>`;
const doute = (x, y) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="26" font-weight="700" fill="var(--rouge,#c8102e)">?</text>`;

const DESSINS = {
  1: (X, Y) => horiz() + axe() + fleche(40, 121, 100, 121) + voiture(204, 121, 0, X) + voiture(140, 121, 0, Y) + choc(172, 121),
  2: (X, Y) => horiz() + axe() + fleche(60, 79, 112, 79) + fleche(60, 121, 112, 121) + voiture(178, 78, 4, X) + voiture(166, 118, -4, Y) + choc(172, 98),
  3: (X, Y) => horiz() + axe() + fleche(70, 79, 130, 79) + `<path d="M50 121C90 121 96 118 112 112" stroke="${INK}" stroke-width="2" fill="none"/>` + voiture(196, 79, 0, X) + voiture(148, 104, -20, Y) + choc(177, 93),
  4: (X, Y) => horiz() + vert(180, 60, -10, 60) + `<rect x="181" y="55" width="58" height="8" fill="${ROUTE}"/>` + axe(100) + fleche(40, 80, 92, 80) + voiture(134, 80, 0, X) + voiture(184, 100, -48, Y) + fleche(204, 74, 210, 30) + choc(163, 88),
  5: (X, Y) => horiz() + axe() + fleche(300, 79, 250, 79) + voiture(206, 79, 180, X) + `<path d="M40 121C80 121 90 112 106 103" stroke="${INK}" stroke-width="2" fill="none"/>` + voiture(144, 92, -18, Y) + choc(175, 83),
  6: (X, Y) => horiz() + axe() + fleche(300, 84, 244, 88) + fleche(24, 116, 80, 112) + voiture(202, 93, 174, X) + voiture(124, 107, -6, Y) + choc(163, 100) + doute(163, 48),
  7: (X, Y) => carrefour() + fleche(30, 121, 82, 121) + fleche(193, 204, 193, 178) + voiture(143, 121, 0, Y) + voiture(193, 146, -90, X) + choc(174, 123),
  8: (X, Y) => carrefour() + fleche(20, 121, 66, 121) + fleche(152, 202, 152, 178) + voiture(106, 121, 0, Y) + voiture(154, 144, -90, X) + choc(138, 121),
  9: (X, Y) => horiz(50, 104) + axe(86) + `<path d="M0 126H320" stroke="${AXE}" stroke-width="1.6"/>` + fleche(40, 112, 98, 118) + voiture(206, 140, 0, X) + voiture(146, 124, 10, Y) + choc(176, 134),
  10: (X, Y) => horiz(50, 104) + axe(80) + `<path d="M0 126H320" stroke="${AXE}" stroke-width="1.6"/>` + voiture(140, 140, 0, '') + voiture(204, 140, 0, '') + voiture(268, 140, 0, '') + fleche(36, 107, 92, 107) + voiture(206, 110, 0, X) + voiture(142, 107, 0, Y) + choc(174, 108),
  11: (X, Y) => horiz() + axe() + fleche(262, 121, 302, 121) + voiture(226, 121, 0, Y) + voiture(110, 121, 0, X) + `<g transform="translate(160 120) rotate(18)"><rect x="-10" y="-9" width="20" height="18" fill="#c99b5d" stroke="${INK}" stroke-width="1.4"/><path d="M-10 0H10" stroke="${INK}" stroke-width="1"/></g>` + `<path d="M196 108C186 92 172 94 165 104" stroke="${INK}" stroke-width="1.8" stroke-dasharray="4 4" fill="none"/>`,
  12: (X, Y) => horiz() + axe() + voiture(130, 121, 0, X) + voiture(196, 121, 0, Y) + fleche(284, 121, 234, 121) + choc(163, 121),
  13: (X, Y) => horiz(50, 104) + axe(80) + `<path d="M0 126H320" stroke="${AXE}" stroke-width="1.6"/>` + voiture(268, 140, 0, '') + voiture(82, 140, 0, '') + fleche(40, 104, 100, 104) + voiture(148, 104, 0, X) + voiture(200, 126, -28, Y) + choc(178, 111),
  14: (X, Y) => horiz(50, 104) + axe(80) + `<path d="M0 126H320" stroke="${AXE}" stroke-width="1.6"/>` + fleche(40, 103, 104, 103) + voiture(200, 140, 0, Y) + `<path d="M204 127 190 109" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>` + voiture(150, 103, 0, X) + choc(183, 107),
  15: (X, Y) => carrefour() + `<path d="M172 146H212" stroke="${INK}" stroke-width="4"/>` + stop(236, 164) + fleche(30, 121, 90, 121) + fleche(193, 204, 193, 184) + voiture(146, 121, 0, X) + voiture(193, 152, -90, Y) + choc(178, 126),
  16: (X, Y) => horiz(14, 66) + axe(47) + vert(118, 84, 78, 210) + `<rect x="119" y="74" width="82" height="8" fill="${ROUTE}"/>` + voiture(160, 98, 90, X) + voiture(160, 162, -90, Y) + choc(160, 130) + fleche(92, 52, 128, 66),
  17: (X, Y) => horiz() + axe() + fleche(8, 121, 40, 121) + voiture(78, 121, 0, Y) + voiture(142, 121, 0, X) + voiture(206, 121, 0, X) + choc(110, 121) + choc(174, 121),
  18: (X, Y) => horiz() + axe() + voiture(84, 88, 24, X) + voiture(142, 112, -34, Y) + voiture(196, 82, 62, '') + voiture(242, 116, -12, '') + choc(114, 104) + choc(172, 98) + choc(218, 104),
  19: (X, Y) => carrefour() + feu(112, 164, false) + feu(232, 164, false) + fleche(30, 121, 86, 121) + fleche(193, 204, 193, 184) + voiture(140, 121, 0, X) + voiture(193, 152, -90, Y) + choc(175, 127) + doute(260, 48),
  virage: (X, Y) => `<path d="M-20 190C90 190 150 40 340 40" fill="none" stroke="${BORD}" stroke-width="90"/><path d="M-20 190C90 190 150 40 340 40" fill="none" stroke="${ROUTE}" stroke-width="86"/>` + voiture(196, 82, 154, X) + voiture(130, 124, -40, Y) + choc(162, 102) + doute(110, 62),
  attente: () => horiz() + axe() + voiture(90, 121, 0, 'A') + voiture(236, 79, 180, 'B'),
};

/** Dessine un cas en SVG. `rues` : [{ x, y, t, fin }] pour nommer les voies. */
export function croquis(n, X = 'X', Y = 'Y', { rues = [], extra = '', titre = '' } = {}) {
  const c = cas(n), d = DESSINS[n] || DESSINS.attente;
  const desc = titre || (c ? `Croquis du cas ${c.n} : ${regle(c, X, Y)}` : 'Croquis de la situation');
  const plus = extra === 'feu' ? feu(250, 164) : '';
  return `<svg class="croquis" viewBox="0 14 320 176" role="img" aria-label="${desc.replace(/"/g, '')}">${d(X, Y)}${plus}${rues.map(r => `<text x="${r.x}" y="${r.y}" font-size="11.5" font-weight="600" fill="var(--sourdine,#53617f)" ${r.fin ? 'text-anchor="end"' : ''}>${r.t}</text>`).join('')}</svg>`;
}
