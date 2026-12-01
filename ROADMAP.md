# Roadmap

Règle : une étape n'est démarrée que lorsque la précédente est utilisable.

Les identifiants de fonctionnalités (F1.1, F2…) renvoient au [cahier des charges](docs/SPECIFICATIONS.md). Le suivi détaillé des tâches se fait dans les Issues et le GitHub Project du dépôt.

Légende : ⚪ À faire · 🟡 En cours · 🟢 Terminé

| Étape | Contenu                                                             | Fonctionnalités  | Statut     |
| ----- | ------------------------------------------------------------------- | ---------------- | ---------- |
| 0     | Fondations : monorepo, API, base de données, authentification       | —                | 🟢 Terminé |
| 1     | Import de l'historique et statistiques                              | F1.1, F1.3, F1.4 | ⚪ À faire |
| 2     | Synchronisation continue des écoutes                                | F1.2             | ⚪ À faire |
| 3     | Catalogue, notation, critiques, extraits et liens                   | F2, F6           | ⚪ À faire |
| 4     | Profil, social et communautés — **première mise en ligne publique** | F3, F4.1–F4.4    | ⚪ À faire |
| 5     | Application desktop et écoute en cours                              | F5.1, F5.2       | ⚪ À faire |
| 6     | Application mobile                                                  | F5.3             | ⚪ À faire |
| 7     | Concerts et événements                                              | F7               | ⚪ À faire |
| 8     | Recommandations                                                     | F8               | ⚪ À faire |
| 9     | Fonctionnalités communautaires en temps réel                        | F4.5             | ⚪ À faire |

## Étape 0 · Fondations

Objectif : disposer d'une base technique stable sur laquelle construire les étapes suivantes.

Livrables :

- [x] monorepo initialisé (pnpm, Turborepo, TypeScript, oxlint, Prettier) ;
- [x] application `api` (NestJS) connectée à PostgreSQL (Prisma) ;
- [x] schéma initial : utilisateurs, artistes, albums, morceaux, liens plateformes, écoutes ;
- [x] authentification : inscription, connexion, profil (`/auth/register`, `/auth/login`, `/auth/me`) ;
- [x] application `web` minimale (page d'accueil avec état de l'API) ;
- [x] intégration continue : formatage, lint, types, tests unitaires, tests end-to-end, build.

## Étape 1 · Import et statistiques

Objectif : premier produit utilisable. Un utilisateur importe son historique et consulte ses statistiques.

L'import d'un export RGPD est une opération ponctuelle et optionnelle : elle sert à récupérer le passé. La mise à jour automatique des écoutes fait l'objet de l'étape 2.

Livrables :

- import de l'export RGPD Spotify, puis Deezer et Apple Music ;
- résolution des morceaux vers le catalogue interne (ISRC) ;
- pages de statistiques et récapitulatif sur période libre.

## Étape 2 · Synchronisation continue

Objectif : les statistiques restent à jour sans action de l'utilisateur, une fois son compte connecté.

Livrables :

- connexion d'un compte Last.fm ou ListenBrainz, et récupération régulière des nouvelles écoutes ;
- évaluation des API des plateformes (Spotify, Deezer, Apple Music) pour une synchronisation directe ;
- dédoublonnage entre les écoutes importées et les écoutes synchronisées.
