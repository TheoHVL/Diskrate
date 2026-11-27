# Diskrate

> Note, critique et suis ta musique, sur toutes tes plateformes de streaming.

**Statut : en conception.** Aucune fonctionnalité n'est encore disponible. Voir la [roadmap](ROADMAP.md).

---

## Présentation

Diskrate est une application web, desktop et mobile pour les passionnés d'écoute musicale. Elle réunit au même endroit :

- **un journal d'écoute** : noter et critiquer des morceaux, albums et artistes ;
- **des statistiques d'écoute** calculées sur tout l'historique, consultables à tout moment de l'année ;
- **un réseau social** : amis, fil d'activité, profil vitrine avec ses tops ;
- **des communautés** autour d'artistes, de genres et de scènes, y compris les plus confidentielles ;
- **de la découverte** : extraits audio, recommandations, concerts et événements à proximité.

Diskrate fonctionne avec **Spotify, Deezer et Apple Music**.

Le nom combine *disk* (le disque), *crate* (le bac à vinyles du *crate digging*, la recherche de pépites musicales) et *rate* (noter).

## Fonctionnalités principales

| Domaine | Fonctionnalités |
|---|---|
| Statistiques | Import de l'historique complet, tops par période, récapitulatif annuel disponible toute l'année |
| Journal | Notes, critiques, journal d'écoute daté, listes |
| Social | Profil vitrine, amis, fil d'activité, commentaires, recommandations entre amis, partage externe |
| Communautés | Espaces par artiste ou scène, forums, modération, pages artistes vérifiées |
| Écoute | Extraits de 30 secondes, liens directs vers la plateforme de l'utilisateur, écoute en cours (optionnelle) |
| Découverte | Concerts et événements à proximité, recommandations personnalisées |

Le détail est dans le [cahier des charges](docs/SPECIFICATIONS.md).

## Stack technique

TypeScript en monorepo : API Node.js, PostgreSQL, Next.js (web), Tauri (desktop), React Native / Expo (mobile).

Voir [l'architecture](docs/ARCHITECTURE.md).

## Documentation

| Document | Contenu |
|---|---|
| [ROADMAP.md](ROADMAP.md) | Étapes du projet et avancement |
| [docs/SPECIFICATIONS.md](docs/SPECIFICATIONS.md) | Cahier des charges : périmètre, hors périmètre, contraintes |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Stack, organisation du dépôt, modèle de données, sources externes |
| [docs/DESIGN.md](docs/DESIGN.md) | Principes d'interface et vocabulaire |
| [docs/DECISIONS.md](docs/DECISIONS.md) | Journal des décisions |

## Installation

Les instructions seront ajoutées à la fin de l'étape 0 (fondations).

## Licence

Copyright © 2026 TheoHVL. Tous droits réservés. Voir [LICENSE](LICENSE).

Le code source est consultable publiquement, mais aucune utilisation, copie, modification ou redistribution n'est autorisée sans accord écrit préalable.
