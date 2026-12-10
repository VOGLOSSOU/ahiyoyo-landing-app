# Ahiyoyo — site vitrine

Site public d'Ahiyoyo. Ahiyoyo aide à acheter, vendre et expédier à l'international depuis l'Afrique : recherche de fournisseurs en Chine, vérification des produits, paiement des fournisseurs et transport groupé par bateau ou par avion.

Ce site présente le service, permet de suivre un envoi sans compte et affiche les offres de groupage ainsi que le blog. Tout ce qui demande un compte (devis, commandes, enregistrement de colis) se fait dans l'application principale, **https://app.ahiyoyo.com**.

## Stack

- [Next.js 16](https://nextjs.org) (App Router) avec React 19 et TypeScript
- Tailwind CSS v4
- `react-markdown`, `remark-gfm` et `remark-breaks` pour afficher les articles du blog
- Font Awesome 6, chargé par CDN dans [app/layout.tsx](app/layout.tsx)
- Thème clair/sombre, enregistré dans le `localStorage` sous la clé `ahiyoyo_theme`

Le site n'a pas de backend à lui : toutes les données viennent de l'API Ahiyoyo.

## Démarrage

Il faut Node.js **20.9 ou plus récent**.

```bash
npm install
cp .env.example .env.local   # puis ajuster si besoin
npm run dev                  # http://localhost:3000
```

### Variables d'environnement

| Variable | Rôle |
|---|---|
| `NEXT_PUBLIC_API_URL` | URL publique du backend Ahiyoyo, **sans slash final**. Si elle n'est pas définie, le site utilise l'URL de production écrite dans le code. |

### Scripts

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm run start` | Lance le build de production |
| `npm run lint` | ESLint |

Tests (Node test runner, sans dépendance en plus) :

```bash
node --experimental-vm-modules --test tests/shareOffer.test.mjs
```

## Pages

| Route | Contenu |
|---|---|
| `/` | Accueil : hero, corridors, partenaires, problème/solution, publics visés, tarifs, témoignages, 3 derniers articles, aperçu FAQ, contact |
| `/suivi` | Suivi public d'un colis (`AHY-…`) ou d'une commande (`CMD-…`), sans connexion. On peut ouvrir directement un suivi avec `?q=<référence>`. |
| `/tracking` | Ancienne URL, redirige vers `/suivi` (redirection permanente) |
| `/tarifs` | Offres de groupage ouvertes, maritimes (prix au CBM) et aériennes (prix au kg), avec adresse de dépôt, dates, partage et lien d'inscription |
| `/blog`, `/blog/[slug]` | Blog public : liste avec pagination et recherche, puis page de détail avec métadonnées SEO |
| `/comment-ca-marche` | Explication du service étape par étape |
| `/faq` | Questions fréquentes |
| `/cgu`, `/confidentialite` | Documents légaux |

## API utilisée

Toutes les routes sont publiques (pas de jeton).

| Endpoint | Utilisé par |
|---|---|
| `GET /api/tracking?q=<référence>` | `/suivi` ([components/PublicTracking.tsx](components/PublicTracking.tsx)) |
| `GET /api/maritime/containers` | `/tarifs` |
| `GET /api/air-groupage/offers` | `/tarifs` |
| `GET /api/blog/articles?page=&limit=&q=` | `/`, `/blog` ([lib/blog.ts](lib/blog.ts)) |
| `GET /api/blog/articles/:slugOrId` | `/blog/[slug]` |

Le détail du contrat de l'API du blog est dans [FRONTEND_GUIDE_BLOG_PUBLIC.md](FRONTEND_GUIDE_BLOG_PUBLIC.md).

## Organisation du code

```
app/                 Pages (App Router), layout, styles globaux, ThemeProvider
components/          Sections de la page d'accueil et composants des pages
components/blog/     Composants du blog
content/legal/       Texte des CGU et de la politique de confidentialité
lib/blog.ts          Client de l'API du blog
lib/groupageOffers.ts  Règles des offres de groupage (filtre, prix, liens, texte de partage)
public/documents/    PDF des CGU et de la politique de confidentialité (une version par date)
ressources/          Documents sources (docx/pdf) et logos des partenaires, non servis par le site
tests/               Tests Node
```

### Règles métier des offres ([lib/groupageOffers.ts](lib/groupageOffers.ts))

- Le site n'affiche que les offres au statut `OUVERT` qui ne sont pas masquées (`visiblePubliquement !== false`).
- Une offre ne peut être utilisée que si son corridor est complet, si son prix est valide et s'il reste de la place (CBM ou kg).
- Les liens mènent vers l'application : `/expedier-colis?offre=…` (maritime) ou `?offreAerienne=…` (aérien), et vers les fiches `/groupage-maritime/:id` ou `/groupage-aerien/:id`.
- Le texte de partage **n'invente jamais** une date, un délai ou un prix absent : il écrit « à confirmer » ou « Tarif à consulter ». C'est ce que vérifient les tests.

## Mettre à jour les documents légaux

1. Modifier le texte dans `content/legal/cgu.ts` ou `content/legal/privacy.ts`.
2. Ajouter le PDF daté dans `public/documents/` (format `cgu-ahiyoyo-<jour>-<mois>-<année>.pdf`).
3. Changer la constante `pdfUrl` dans `app/cgu/page.tsx` ou `app/confidentialite/page.tsx` pour qu'elle pointe vers le nouveau PDF.
4. Garder les anciennes versions pour l'historique.
