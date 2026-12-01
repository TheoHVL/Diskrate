# Cahier des charges

Ce document définit le périmètre fonctionnel de Diskrate. Chaque fonctionnalité porte un identifiant utilisé dans la [roadmap](../ROADMAP.md).

## 1. Objectif

Fournir une application web, desktop et mobile centrée sur l'**écoute** de musique (et non sa production), qui réunit journal d'écoute, statistiques, réseau social, communautés et découverte, indépendamment de la plateforme de streaming utilisée.

## 2. Périmètre fonctionnel

### F1 · Import et statistiques

- **F1.1** Import de l'historique depuis les exports RGPD Spotify, Deezer et Apple Music.
- **F1.2** Synchronisation continue des écoutes via Last.fm et ListenBrainz.
- **F1.3** Statistiques : tops morceaux, artistes, albums et genres par période ; temps d'écoute ; évolution des goûts.
- **F1.4** Récapitulatif annuel consultable à tout moment et sur n'importe quelle période.

### F2 · Journal et critiques

- **F2.1** Catalogue unifié de morceaux, albums et artistes.
- **F2.2** Notation et critique de morceaux, albums et artistes.
- **F2.3** Journal d'écoute daté, avec notes personnelles.
- **F2.4** Listes personnalisées.

### F3 · Profil et social

- **F3.1** Profil vitrine : tops morceaux, artistes et genres, critiques mises en avant.
- **F3.2** Système d'amis et d'abonnements.
- **F3.3** Fil d'activité, commentaires et réactions.
- **F3.4** Recommandation d'un morceau à un ami, avec message, reçue sous forme de notification.
- **F3.5** Partage externe : lien universel par morceau, artiste ou critique ; aperçus enrichis (Open Graph) ; cartes visuelles au format story.

### F4 · Communautés

- **F4.1** Espaces communautaires par artiste, genre ou scène.
- **F4.2** Forums et fils de discussion par espace.
- **F4.3** Rôles de modération, signalements, bannissements.
- **F4.4** Pages artistes vérifiées.
- **F4.5** Discussion en temps réel dans les espaces communautaires.

### F5 · Écoute en cours

- **F5.1** Fonction optionnelle, désactivée par défaut, activée explicitement par l'utilisateur.
- **F5.2** Desktop : détection du morceau en cours.
- **F5.3** Mobile : détection du morceau en cours, dans la limite de ce que permet le système d'exploitation.

### F6 · Écoute d'extraits

- **F6.1** Lecture instantanée d'un extrait de 30 secondes depuis n'importe quel morceau affiché, via un mini-lecteur persistant.
- **F6.2** Bouton "Écouter sur…" ouvrant le morceau dans la plateforme choisie par l'utilisateur.

### F7 · Concerts et événements

- **F7.1** Concerts et événements des artistes écoutés, à proximité de l'utilisateur.
- **F7.2** Alertes personnalisées.
- **F7.3** Journal des concerts auxquels l'utilisateur a assisté.

### F8 · Recommandations

- **F8.1** Recommandations personnalisées à partir des statistiques d'écoute.
- **F8.2** Découverte d'artistes peu exposés proches des goûts de l'utilisateur.

## 3. Hors périmètre

Les éléments suivants ont été volontairement écartés. Chacun peut être réévalué si les raisons indiquées ne tiennent plus.

| Élément                              | Raison                                                                                                                                                                                              |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Messagerie privée entre utilisateurs | Coût élevé (temps réel, modération, prévention du harcèlement) pour une valeur faible face aux messageries existantes. Le besoin est couvert par le partage externe (F3.5) et les communautés (F4). |
| Lecture intégrale des morceaux       | Impossible sans licences de diffusion. Remplacée par les extraits et les liens vers les plateformes (F6).                                                                                           |
| Reconnaissance musicale par le micro | Hors du cœur du projet. Pourrait être ajoutée via un service tiers.                                                                                                                                 |

## 4. Plateformes prises en charge

| Plateforme  | Import d'historique                                | Extraits | Liens directs |
| ----------- | -------------------------------------------------- | -------- | ------------- |
| Spotify     | Export RGPD (JSON, historique de streaming étendu) | Non      | Oui           |
| Deezer      | Export RGPD (XLSX)                                 | Oui      | Oui           |
| Apple Music | Export RGPD (CSV, Play Activity)                   | Oui      | Oui           |

Les extraits des morceaux écoutés sur Spotify sont fournis via Deezer ou Apple, grâce à la correspondance entre plateformes (voir [architecture](ARCHITECTURE.md)).

L'export RGPD sert uniquement à importer le passé, une seule fois. Les nouvelles écoutes sont ensuite récupérées automatiquement (F1.2) : via Last.fm ou ListenBrainz, via les API des plateformes lorsque leur accès le permet, et via l'application desktop (F5.2).

### Plateformes envisagées ultérieurement

| Plateforme           | Intérêt                                  | Obstacle actuel                                                      |
| -------------------- | ---------------------------------------- | -------------------------------------------------------------------- |
| YouTube Music        | Très utilisée                            | Pas d'API officielle d'historique (export Google Takeout uniquement) |
| SoundCloud           | Artistes émergents et scènes underground | Pas d'historique d'écoute accessible par API                         |
| Bandcamp             | Artistes indépendants                    | Pas d'API publique d'historique                                      |
| Tidal, Amazon, Qobuz | Audiences plus restreintes               | À évaluer                                                            |

Une partie de ces plateformes peut être couverte pour la synchronisation via Last.fm ou ListenBrainz, sans intégration dédiée.

## 5. Contraintes

- **Dépendance aux API tierces** : les conditions d'accès des plateformes évoluent et peuvent être restreintes. Aucune fonctionnalité essentielle ne doit dépendre d'une seule plateforme.
- **Droits musicaux** : aucune diffusion intégrale ; uniquement les extraits fournis officiellement par les plateformes.
- **RGPD** : les historiques d'écoute sont des données personnelles. Sont requis : politique de confidentialité, consentement explicite pour l'écoute en cours, export et suppression des données, suppression de compte.
- **Modération** : tout contenu public (critiques, forums, discussions) doit pouvoir être signalé et modéré.
- **Fiabilité** : chaque étape doit être stable avant de passer à la suivante.
