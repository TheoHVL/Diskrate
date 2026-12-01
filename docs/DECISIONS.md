# Journal des décisions

Chaque décision structurante est consignée ici, avec sa date et sa justification. Une décision peut être remplacée par une nouvelle entrée ; les anciennes ne sont pas supprimées.

| Date       | Décision                                                                         | Justification                                                                                                              |
| ---------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| 2026-11-27 | Nom du projet : **Diskrate**                                                     | Combine _disk_, _crate_ (crate digging) et _rate_ (noter).                                                                 |
| 2026-11-27 | Plateformes prises en charge : Spotify, Deezer, Apple Music                      | Couvre la majorité des utilisateurs ; évite la dépendance à une seule plateforme.                                          |
| 2026-11-27 | Modèle de données indépendant des plateformes, basé sur l'ISRC                   | Permet de relier un même morceau entre plateformes et d'en ajouter de nouvelles.                                           |
| 2026-11-27 | Messagerie privée exclue                                                         | Coût élevé, valeur faible ; besoin couvert par le partage externe et les communautés.                                      |
| 2026-11-27 | Lecture limitée aux extraits de 30 s et aux liens vers les plateformes           | Contrainte de droits de diffusion.                                                                                         |
| 2026-11-27 | Stack TypeScript en monorepo (web, desktop, mobile, API)                         | Un seul langage, code partagé entre toutes les applications.                                                               |
| 2026-11-27 | Licence propriétaire, dépôt public                                               | Code consultable (portfolio) mais protégé pendant la construction. Ouverture possible plus tard.                           |
| 2026-11-27 | Documents stratégiques conservés hors du dépôt public                            | Positionnement, fonctionnalités non annoncées et modèle économique ne doivent pas être publics.                            |
| 2026-11-30 | Back-end en NestJS                                                               | Architecture structurée (modules, injection de dépendances), adaptée à un projet de long terme.                            |
| 2026-11-30 | Accès à la base avec Prisma                                                      | Schéma lisible, migrations versionnées, client typé.                                                                       |
| 2026-11-30 | Monorepo avec pnpm et Turborepo                                                  | Code partagé entre applications, tâches mises en cache et ordonnées.                                                       |
| 2026-11-30 | Validation avec Zod, schémas dans `packages/shared`                              | Les mêmes règles de validation côté API et côté web.                                                                       |
| 2026-11-30 | Authentification par mot de passe (Argon2id) et jeton JWT                        | Standard, sans dépendance à un service tiers. Le stockage du jeton côté web sera décidé avec les pages de connexion.       |
| 2026-12-01 | Slogan : "Rate what you hear. Dig what you don't."                               | En anglais comme le nom ; reprend _rate_ et le _digging_, et met en avant la découverte d'artistes.                        |
| 2026-12-01 | Synchronisation continue avancée à l'étape 2                                     | Sans elle, les statistiques cessent d'évoluer après l'import initial. L'export RGPD reste un import ponctuel et optionnel. |
| 2026-12-01 | YouTube Music, SoundCloud, Bandcamp et autres reportés après la première version | Pas d'accès officiel à l'historique d'écoute. Réévaluation ultérieure, notamment via Last.fm et ListenBrainz.              |
