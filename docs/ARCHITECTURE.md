# Architecture

## 1. Stack

| Couche           | Technologie                                  |
| ---------------- | -------------------------------------------- |
| Langage          | TypeScript                                   |
| Monorepo         | pnpm workspaces + Turborepo                  |
| Back-end         | NestJS (Node.js 22+, ESM)                    |
| Base de données  | PostgreSQL + Prisma (ORM, migrations)        |
| Validation       | Zod (schémas partagés entre API et web)      |
| Authentification | Mots de passe hachés (Argon2id) + jetons JWT |
| Web              | Next.js (App Router) + Tailwind CSS          |
| Desktop          | Tauri (réutilise l'interface web)            |
| Mobile           | React Native (Expo)                          |
| Temps réel       | WebSockets                                   |
| Qualité          | oxlint, Prettier, Vitest, GitHub Actions     |

## 2. Organisation du dépôt

Monorepo :

```
apps/
  api/        back-end
  web/        application web
  desktop/    application desktop (Tauri)
  mobile/     application mobile (Expo)
packages/
  shared/     types, logique métier, client API
  ui/         design system partagé
  platforms/  adaptateurs Spotify, Deezer, Apple Music
```

## 3. Catalogue et correspondance entre plateformes

Un même enregistrement est identifié par son **ISRC** (International Standard Recording Code). Le catalogue interne est indépendant des plateformes ; chaque morceau est lié à ses identifiants sur chaque plateforme.

```
Track (catalogue interne)
 ├─ isrc, titre, durée, artistes, mbid (MusicBrainz)
 └─ TrackPlatformLink
      ├─ spotify → id
      ├─ deezer  → id
      └─ apple   → id
```

L'export RGPD Spotify ne contient pas l'ISRC, uniquement l'identifiant Spotify du morceau (`spotify_track_uri`). L'ISRC est résolu ensuite via l'API Spotify ou MusicBrainz.

## 4. Adaptateurs de plateformes

Chaque plateforme est intégrée via un adaptateur qui implémente une interface commune :

- import d'un export d'historique ;
- recherche d'un morceau par ISRC ;
- génération d'un lien direct ;
- récupération d'un extrait audio, si disponible.

Ajouter une plateforme revient à écrire un nouvel adaptateur, sans modifier le reste du code.

## 5. Sources de données externes

| Source                               | Usage                                                           |
| ------------------------------------ | --------------------------------------------------------------- |
| MusicBrainz                          | Catalogue de référence, identifiants stables, ISRC, genres      |
| ListenBrainz / Last.fm               | Synchronisation continue des écoutes, données de recommandation |
| API Spotify                          | Résolution des identifiants, métadonnées, pochettes, liens      |
| API Deezer                           | Métadonnées, extraits, liens                                    |
| iTunes Search API / Apple Music API  | Métadonnées, extraits, liens                                    |
| Ticketmaster Discovery (à confirmer) | Concerts et événements                                          |

Les conditions d'accès de ces API doivent être vérifiées au moment de chaque intégration.

## 6. Sécurité et configuration

- Aucun secret (clé d'API, mot de passe, jeton) n'est versionné. La configuration passe par des variables d'environnement (`.env`, ignoré par Git).
- Un fichier `.env.example` documente les variables attendues, sans valeurs réelles.
