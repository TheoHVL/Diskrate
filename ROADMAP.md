# Roadmap

Règle : une étape n'est démarrée que lorsque la précédente est utilisable.

Les identifiants de fonctionnalités (F1.1, F2…) renvoient au [cahier des charges](docs/SPECIFICATIONS.md). Le suivi détaillé des tâches se fait dans les Issues et le GitHub Project du dépôt.

Légende : ⚪ À faire · 🟡 En cours · 🟢 Terminé

| Étape | Contenu                                                             | Fonctionnalités  | Statut     |
| ----- | ------------------------------------------------------------------- | ---------------- | ---------- |
| 0     | Fondations : monorepo, API, base de données, authentification       | —                | 🟢 Terminé |
| 1     | Import de l'historique et statistiques                              | F1.1, F1.3, F1.4 | ⚪ À faire |
| 2     | Catalogue, notation, critiques, extraits et liens                   | F2, F6           | ⚪ À faire |
| 3     | Profil, social et communautés — **première mise en ligne publique** | F3, F4.1–F4.4    | ⚪ À faire |
| 4     | Application desktop et écoute en cours                              | F5.1, F5.2       | ⚪ À faire |
| 5     | Application mobile                                                  | F5.3             | ⚪ À faire |
| 6     | Concerts et événements                                              | F7               | ⚪ À faire |
| 7     | Synchronisation continue et recommandations                         | F1.2, F8         | ⚪ À faire |
| 8     | Fonctionnalités communautaires en temps réel                        | F4.5             | ⚪ À faire |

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

Livrables :

- import de l'export RGPD Spotify, puis Deezer et Apple Music ;
- résolution des morceaux vers le catalogue interne (ISRC) ;
- pages de statistiques et récapitulatif sur période libre.
