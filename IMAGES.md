# Optimisation des images — Visado Service

Ce guide recense les fichiers cibles à convertir/compresser manuellement avant déploiement optimal sur Vercel. Tous les chemins sont centralisés dans `src/data/imagery.ts` et référencés en repli tant que les fichiers cibles ne sont pas encore créés.

## 1. Fichiers cibles prioritaires (Logo, Favicons & Aperçu social)

| Rôle | Fichier cible | Format | Dimensions exactes | Poids cible | Chemin de repli actuel |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Favicon navigateur | `public/favicon-32.png` | PNG | `32 × 32 px` | `< 15 Ko` | `/images/LOGO.png` (986 Ko) |
| Icône Apple / Mobile | `public/apple-touch-icon.png` | PNG | `180 × 180 px` | `< 40 Ko` | `/images/LOGO.png` (986 Ko) |
| Aperçu Open Graph / WhatsApp | `public/images/og-cover.jpg` | JPEG | `1200 × 630 px` | `< 300 Ko` | `/images/Exterieur.png` (3,1 Mo) |
| Logo officiel du site | `public/images/logo.webp` | WebP | `256 × 256 px` (ou `400 × 400`) | `< 100 Ko` | `/images/LOGO.png` (986 Ko) |

## 2. Photos de l'agence & galerie (Conversion WebP / AVIF)

| Visuel | Fichier actuel (trop lourd) | Format cible recommandé | Dimensions max recommandées | Poids cible |
| :--- | :--- | :--- | :--- | :--- |
| Intérieur agence (Hero) | `public/images/interieur.png` (~2,1 Mo) | WebP / AVIF (`interieur.webp`) | `1200 × 1500 px` | `< 200 Ko` |
| Façade Oran (Contact & Galerie) | `public/images/Exterieur.png` (~3,1 Mo) | WebP / AVIF (`exterieur.webp`) | `1400 × 900 px` | `< 200 Ko` |
| Dossiers & rendez-vous | `public/images/rdv.png` (~2,3 Mo) | WebP / AVIF (`rdv.webp`) | `1200 × 900 px` | `< 200 Ko` |
| Passeport visa Schengen | `public/images/IMG_0070.JPG` (~483 Ko) | WebP / AVIF (`schengen-visa.webp`) | `1200 × 900 px` | `< 180 Ko` |
| Affiche billetterie | `public/images/visado_billetterie_officielle.jpg` (~900 Ko) | WebP / AVIF (`billetterie.webp`) | `1200 × 900 px` | `< 200 Ko` |

## 3. Étapes d'activation une fois les fichiers générés

1. Déposez les nouveaux fichiers dans `public/` et `public/images/` aux noms exacts ci-dessus.
2. Dans `src/data/imagery.ts`, mettez à jour `brand.logo` vers `"/images/logo.webp"` et les chemins de `realAgency` vers les fichiers `.webp`.
3. Dans `index.html`, remplacez `/images/LOGO.png` par `/favicon-32.png` et `/apple-touch-icon.png`, et remplacez `/images/Exterieur.png` dans `og:image`, `twitter:image` et JSON-LD par `/images/og-cover.jpg`.
4. Vérifiez que chaque photo de contenu pèse **moins de 200 Ko**, le logo **moins de 100 Ko**, et l'image `og-cover.jpg` **moins de 300 Ko**.
