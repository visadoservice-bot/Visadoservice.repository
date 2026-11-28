import type { GoogleReview } from '../types';

export type { GoogleReview };

/**
 * Données des avis Google Maps — Visado Service (mise à jour manuelle)
 * --------------------------------------------------------------------
 * Ce site n'utilise aucune API payante ni scraping automatique.
 * Pour mettre à jour les avis affichés sur le site :
 *
 * 1. Ouvrez votre fiche d'établissement sur Google Maps / Google Business Profile.
 * 2. Mettez à jour `googleRating` avec la note globale exacte affichée sur Google.
 * 3. Mettez à jour `googleReviewCount` avec le nombre total d'avis affiché sur Google
 *    (ou laissez `null` si vous ne souhaitez pas l'afficher).
 * 4. Mettez à jour `reviewsLastUpdated` au format "YYYY-MM" ou "YYYY-MM-DD"
 *    (ex. "2026-11-28"), ou laissez `null`.
 * 5. Copiez-collez mot pour mot (sans modifier ni reformuler) les avis réels
 *    dans `googleReviews` en respectant le format :
 *    {
 *      id: "rev-001",
 *      author: "Nom tel qu'affiché sur Google",
 *      rating: 5,
 *      date: "2026-11-15", // Format YYYY-MM-DD
 *      text: "Texte exact copié depuis Google Maps."
 *    }
 *
 * IMPORTANT : N'inventez jamais d'avis et ne modifiez jamais le texte d'un client.
 * Si aucun avis n'est encore recopié, laissez `googleReviews = []` : le bloc
 * d'extraits sera automatiquement masqué sur le site.
 */

export const googleRating = 4.9;

export const googleReviewCount: number | null = null;

export const reviewsLastUpdated: string | null = null;

export const googleReviews: GoogleReview[] = [];
