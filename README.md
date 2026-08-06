# LEONARDCARS

Site multilingue de location de voitures au Maroc construit avec Next.js, App Router, TypeScript et Tailwind CSS. L’interface couvre la découverte de la flotte, les services de livraison aux aéroports et l’envoi d’une demande de réservation. Elle est disponible en français, anglais et arabe avec prise en charge du RTL.

Les tarifs, disponibilités, coordonnées et caractéristiques non confirmés ne sont pas inventés : l’interface les signale comme données à confirmer.

## Prérequis

- Node.js 20.9 ou une version plus récente compatible avec Next.js 16 ;
- npm 10 ou une version plus récente recommandée.

Le projet a été validé avec Node.js 24.14.0 et npm 11.9.0.

## Installation et lancement

```bash
npm install
copy .env.example .env.local
npm run dev
```

Ouvrir `http://localhost:3000`. La racine redirige vers `/fr`; `/en` et `/ar` sont également disponibles.

## Commandes

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Variables d’environnement

| Variable | Usage |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL canonique officielle, sans slash final |

Le fichier `.env.example` contient uniquement des emplacements vides. Les vraies valeurs doivent rester dans `.env.local` ou dans les variables du service d’hébergement.

## Routes publiques

Toutes les routes existent sous `/fr`, `/en` et `/ar` :

- accueil, flotte et fiches véhicules ;
- aéroports et pages par aéroport ;
- services et pages de services ;
- fonctionnement, à propos, FAQ et contact ;
- demande de réservation ;
- guides et articles ;
- conditions de location et politique de confidentialité.

Les slugs métier restent identiques entre les langues afin de conserver une structure simple et stable.

## Structure principale

```text
src/
  app/[locale]/          # routes App Router localisées
  components/            # présentation par domaine
  data/                  # flotte, aéroports, médias et navigation
  i18n/                  # routage et chargement next-intl
  lib/                   # SEO, WhatsApp et utilitaires
  messages/              # fr.json, en.json et ar.json
  types/                 # contrats TypeScript métier
public/images/
  source-originals/      # 17 fichiers reçus, intouchables
  brand/ hero/ vehicles/ airports/ services/ backgrounds/
docs/
  assets-inventory.md
  assets-usage.md
  content-required.md
  project-architecture.md
```

## Images

Les 17 fichiers reçus sont conservés sans modification dans `public/images/source-originals`. Les composants utilisent des copies vérifiées et classées dans les dossiers thématiques de `public/images`, toujours avec `next/image`. La maquette complète et les portraits d’avis ne sont pas utilisés comme contenu du site. Voir `docs/assets-inventory.md` et `docs/assets-usage.md`.

## WhatsApp

Le numéro officiel `+212 664 85 58 20` est centralisé dans `src/data/contact.ts`. Les formulaires de recherche, de contact et de réservation ouvrent WhatsApp avec toutes les informations préremplies dans la langue active. Le visiteur doit ensuite appuyer sur **Envoyer** dans WhatsApp. Cette action transmet une demande et ne confirme jamais définitivement une réservation.

## Langues

- français (`/fr`), langue par défaut ;
- anglais (`/en`) ;
- arabe (`/ar`), avec `dir="rtl"` et adaptations directionnelles.

## Avant la mise en production

Compléter les données listées dans `docs/content-required.md`, configurer les variables publiques, faire valider les contenus juridiques et vérifier les informations commerciales réelles.
