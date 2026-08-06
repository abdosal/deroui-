# Architecture du projet LEONARDCARS

## App Router et rendu

Le site utilise Next.js avec l’App Router, TypeScript et le dossier `src`. Le segment `src/app/[locale]` porte toutes les pages publiques. Les pages de contenu, véhicules, aéroports, services et guides sont générées statiquement lorsque leurs paramètres proviennent des fichiers de données. Les pages qui lisent des paramètres de recherche peuvent être rendues à la demande.

Les fichiers `robots.ts`, `sitemap.ts` et les fonctions de metadata suivent les conventions natives de Next.js. Le layout localisé fournit le header, le footer, les polices, les alternates linguistiques et le JSON-LD global.

## Internationalisation

`next-intl` centralise le système dans `src/i18n` :

- `routing.ts` déclare `fr`, `en` et `ar`, avec le français par défaut ;
- `request.ts` charge le catalogue JSON de la requête ;
- `navigation.ts` fournit `Link`, les redirections et le chemin courant conscients de la locale ;
- `src/proxy.ts` impose un préfixe de langue et redirige `/` vers `/fr`.

Le layout applique `dir="rtl"` à l’arabe. Les composants utilisent des propriétés CSS logiques, des grilles souples et des retours à la ligne afin de supporter le RTL et les différences de longueur entre traductions.

## Organisation des pages

```text
[locale]/
  page.tsx
  voitures/page.tsx
  voitures/[slug]/page.tsx
  aeroports/page.tsx
  aeroports/[slug]/page.tsx
  services/page.tsx
  services/[service]/page.tsx
  guides/page.tsx
  guides/[slug]/page.tsx
  reservation/page.tsx
  contact/page.tsx
  faq/page.tsx
  comment-ca-marche/page.tsx
  a-propos/page.tsx
  conditions-location/page.tsx
  politique-confidentialite/page.tsx
```

Les slugs dynamiques sont produits par `generateStaticParams`. Une page inconnue utilise le `not-found.tsx` localisé.

## Gestion des images

`public/images/source-originals` contient les 17 fichiers reçus et constitue une archive intouchable. Les copies destinées à l’interface sont classées dans `brand`, `hero`, `vehicles`, `airports`, `services` et `backgrounds`. Elles ont été vérifiées par hash avant usage; aucune compression, conversion ou génération n’a été effectuée.

`src/data/media.ts` est la source de vérité des chemins utilisés. Les composants passent ces chemins à `next/image`. L’inventaire technique et la traçabilité des usages sont documentés dans `assets-inventory.md` et `assets-usage.md`.

## Séparation des responsabilités

- `components/layout` contient la navigation globale et le pied de page ;
- `components/ui` contient les primitives accessibles et réutilisables ;
- `components/sections` assemble les blocs éditoriaux et pages de contenu ;
- `components/vehicles`, `airports`, `booking` et `forms` portent les interfaces propres à chaque domaine ;
- `data` contient les informations métier confirmées et les références de médias ;
- `types` définit les contrats stricts ;
- `lib` contient les intégrations, la génération des metadata et les fonctions sans présentation ;
- `messages` contient tout le texte visible localisé.

Cette organisation évite de mélanger données, logique métier et présentation. Les valeurs inconnues restent `null` ou sont affichées comme à confirmer.

## Réservation et contacts

Les formulaires valident les données avec Zod et React Hook Form, puis ouvrent WhatsApp au numéro officiel avec un message localisé et prérempli. Le visiteur doit appuyer sur Envoyer dans WhatsApp. Cette action transmet une demande et ne confirme jamais définitivement une réservation.

Le module WhatsApp construit une URL encodée avec un résumé et une référence vers le numéro officiel centralisé dans `src/data/contact.ts`. Il ne peut pas appuyer automatiquement sur Envoyer dans WhatsApp.

## SEO et évolutivité

`src/lib/seo.ts` génère les titres, descriptions, canonicals, alternates et données Open Graph localisées. Le sitemap agrège les routes statiques et dynamiques pour les trois langues. La constante `NEXT_PUBLIC_SITE_URL` devra contenir le domaine officiel avant déploiement.

Les futurs véhicules, aéroports ou guides doivent être ajoutés d’abord dans `data`, puis traduits dans les trois catalogues. Les pages dynamiques et le sitemap les prendront ensuite en charge sans dupliquer la logique.
