# Guide de mise à jour des avis Google Maps — Visado Service

Ce document explique comment mettre à jour chaque mois les avis affichés sur le site à partir de votre fiche Google Maps officielle, sans dépendre d'aucune API payante.

## Étapes mensuelles (5 minutes)

1. Ouvrez votre fiche **Google Business Profile** (ou votre page Google Maps Visado Service) et affichez l'onglet **Avis** trié par *Plus récents*.
2. Ouvrez le fichier `src/data/reviews.ts` dans le projet.
3. Mettez à jour la note globale (`googleRating`), le nombre total d'avis (`googleReviewCount`), et la date de mise à jour (`reviewsLastUpdated`) :
   ```ts
   export const googleRating = 4.9;
   export const googleReviewCount: number | null = 128; // ou null pour masquer le compteur
   export const reviewsLastUpdated: string | null = "2026-11-28"; // format YYYY-MM-DD ou YYYY-MM
   ```
4. Ajoutez dans le tableau `googleReviews` les avis réels sélectionnés (les plus récents en haut ou dans n'importe quel ordre : le site les trie automatiquement du plus récent au plus ancien).

## EXEMPLE FICTIF — à ne jamais publier

> ⚠️ **Attention** : l'extrait ci-dessous est un **EXEMPLE FICTIF — à ne jamais publier**. Remplacez-le exclusivement par de vrais avis copiés mot pour mot depuis Google Maps.

```ts
export const googleReviews: GoogleReview[] = [
  {
    id: "exemple-fictif-ne-pas-publier",
    author: "Karim B.",
    rating: 5,
    date: "2026-11-12",
    text: "EXEMPLE FICTIF — à ne jamais publier : texte exact recopié depuis Google Maps."
  }
];
```

## Règles strictes à respecter

- **Aucun avis inventé** : ne rédigez jamais un témoignage vous-même et ne générez jamais d'avis par IA.
- **Copie mot pour mot (verbatim)** : ne corrigez pas, ne traduisez pas et ne reformulez pas le texte publié par le client sur Google Maps (conservez sa langue et sa formulation d'origine).
- **Données valides uniquement** :
  - `rating` doit être un entier compris entre `1` et `5`.
  - `date` doit être au format ISO `YYYY-MM-DD` (ex. `"2026-11-12"`).
  - `text` ne doit jamais être vide.
- **En cas de doute, laissez vide** : tant que vous n'avez pas encore copié d'avis réels, laissez `googleReviews = []`. Le bloc d'extraits reste alors proprement masqué sur le site.
- Après modification, vérifiez avec `npm run lint` et `npm run build`, puis déployez sur Vercel.
