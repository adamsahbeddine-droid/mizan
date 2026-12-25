# Mizan : pré-analyse des sinistres auto (Maroc)

> Prototype de démonstration. Tous les dossiers d'exemple sont fictifs.

**Démo en ligne (version Claude) :** https://claude.ai/artifact/Wm3s1Th9MVvvEcCJYCxqiH

## Contenu du dépôt
| Fichier | Rôle |
|---|---|
| `index.html` | Le site : file de dossiers, pré-analyse, dépôt de pièces, validation |
| `api/analyze.js` | Fonction serveur qui envoie les pièces à l'IA d'Anthropic et renvoie l'analyse |
| `vercel.json` | Délai maximal de la fonction (60 s) |

Site web autonome : une page (`index.html`) et une fonction serveur (`api/analyze.js`) qui envoie les pièces à l'IA d'Anthropic et renvoie la pré-analyse (faits, responsabilité, couverture, fraude).

- **Dossier exemple** : fonctionne pour tout le monde, sans code ni coût.
- **Analyse en direct** : demande le code d'accès que tu choisis. Chaque analyse est facturée sur ton compte Anthropic (quelques centimes).

## Mise en ligne sur Vercel (gratuit, environ 15 minutes)

### 1. Créer la clé API
1. Crée un compte sur https://console.anthropic.com
2. Dans **Billing**, ajoute des crédits (le minimum suffit pour des dizaines de démos).
3. Dans **API Keys**, crée une clé et copie-la (elle commence par `sk-ant-`). Ne la partage jamais.

### 2. Le code est déjà sur GitHub
Ce dépôt contient tout le site, il n'y a rien à téléverser.

### 3. Déployer sur Vercel
1. Crée un compte sur https://vercel.com avec ton compte GitHub.
2. Clique sur **Add New → Project** puis importe ce dépôt (`mizan`). Si Vercel ne le voit pas, autorise-le dans les réglages GitHub de Vercel.
3. Avant de cliquer sur **Deploy**, ouvre **Environment Variables** et ajoute :
   | Nom | Valeur |
   |---|---|
   | `ANTHROPIC_API_KEY` | ta clé `sk-ant-…` |
   | `ACCESS_CODE` | le code d'accès choisi, à donner aux personnes qui testent |
   | `MODEL` (facultatif) | `claude-opus-5-5` pour plus de précision (plus lent et plus cher). Par défaut : `claude-sonnet-5-5` |
4. Clique sur **Deploy**. Ton site sera à une adresse du type `mizan-xxx.vercel.app`, et tu pourras la partager.

Pour modifier le site, change un fichier sur GitHub : Vercel republie tout seul.

## Bon à savoir
- **Code d'accès** : sans lui, n'importe qui ayant le lien pourrait consommer tes crédits. Change-le dans Vercel quand tu veux.
- **Limites** : 12 images et environ 4 Mo par analyse. Les PDF texte sont lus dans le navigateur, et les PDF scannés sont envoyés en images (3 pages).
- **Barème** : les 20 cas sont une version de travail reconstituée. Remplace le tableau `CASES` dans `index.html` **et** dans `api/analyze.js` par le barème officiel.
- **Données** : rien n'est stocké par le site. Avant d'utiliser de vrais dossiers clients, il faut un accord avec l'assureur et une déclaration à la CNDP (loi 09-08).
- **Usage commercial** : le plan gratuit de Vercel est réservé à un usage non commercial. Il convient pour une démo. Pour un pilote payant, il faudra passer au plan Pro.
