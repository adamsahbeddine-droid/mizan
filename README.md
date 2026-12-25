# Mizan

Pré-analyse des sinistres automobiles au Maroc : partage de responsabilité, couverture du contrat, cohérence du dossier. Le gestionnaire décide.

![Mizan](assets/img/partage.png)

**Site : https://adamsahbeddine-droid.github.io/mizan/**

> Prototype. Les dossiers de démonstration sont fictifs : personnes, plaques, contrats et assureurs.

## Les pages

| Page | Contenu |
|---|---|
| `index.html` | Présentation, constat interactif, marché, simulateur, avancement |
| `app.html` | La démo : liste des dossiers, analyse sourcée, décision, nouveau dossier, rapport PDF |
| `bareme.html` | Les 19 cas du barème en croquis, les règles de preuve, les délais, les données |

## Le code

Pas de framework ni d'étape de construction : du HTML, du CSS et des modules JavaScript. Polices et lecteur PDF sont hébergés dans le dépôt.

| Fichier | Rôle |
|---|---|
| `assets/js/bareme.js` | Barème CID, choix du cas, croquis. Utilisé par le site **et** le serveur |
| `assets/js/regles.js` | Délais du code des assurances, estimation, points de vigilance |
| `assets/js/dossiers.js` | Les six dossiers fictifs |
| `assets/js/instruire.js` | Transforme une saisie guidée en dossier instruit, sans IA |
| `assets/js/normaliser.js` | Contrôle la réponse de l'IA : cas du barème, citations retrouvées dans les pièces |
| `assets/js/app.js`, `nouveau.js`, `pieces.js`, `etat.js` | Les écrans de la démo |
| `api/analyze.js` | Fonction serveur qui fait lire les pièces à l'IA (Vercel) |

```bash
npm start   # http://localhost:8000
npm test    # 25 tests : barème, délais, dossiers, serveur
```

Les tests vérifient notamment que chaque passage cité dans la démo existe mot pour mot dans la pièce.

## Brancher la lecture automatique des pièces

GitHub Pages n'héberge pas de serveur : la démo y fonctionne en entier, sauf l'onglet « Lecture des pièces ». Pour l'activer, déployez le dépôt sur Vercel.

1. Créez une clé API sur https://console.anthropic.com et ajoutez des crédits. Chaque analyse est facturée sur ce compte.
2. Sur https://vercel.com, **Add New > Project**, puis importez ce dépôt.
3. Dans **Environment Variables**, ajoutez :

| Nom | Valeur |
|---|---|
| `ANTHROPIC_API_KEY` | votre clé |
| `ACCESS_CODE` | le code à donner aux personnes qui testent (obligatoire) |
| `MODEL` | facultatif, `claude-sonnet-5-6` par défaut |

4. Cliquez sur **Deploy**. Sans clé ou sans code, l'analyse reste fermée.

Limites : 12 images et environ 4 Mo par analyse. Le plan gratuit de Vercel est réservé à un usage non commercial.

## Sources et limites

- Barème : [Convention d'Indemnisation Directe](https://www.icoral.ma/assets/front/docs/documentation/Convention-Indemnisation-directe.pdf), édition de juin 2006 et avenant 1/2008, résumée. Demander la version en vigueur à la Fédération Marocaine de l'Assurance avant tout usage réel.
- Délais : [loi 17-99 portant code des assurances](https://fanaf.org//article_ressources/file/maroc_code_des_assurances.pdf), articles 20 et 21.
- Les points de vigilance sont des repères de prototype, à calibrer avec un assureur.
- Avant de traiter de vrais dossiers : accord de l'assureur et formalités de la loi 09-08 auprès de la CNDP.
- Polices Barlow et Tajawal (licence OFL), PDF.js (licence Apache 2.0). Licences dans `assets/`.
