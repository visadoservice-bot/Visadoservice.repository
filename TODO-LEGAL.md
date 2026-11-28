# Checklist Informations Légales — Visado Service

Les champs administratifs vides dans `src/data/config.ts` (`legalEntity`) sont volontairement masqués tant qu'ils ne sont pas renseignés. Dès que vous disposez des informations officielles, complétez-les dans `src/data/config.ts` :

1. **`legalEntity.raisonSociale`** : Dénomination exacte figurant sur le registre du commerce (actuellement `"Visado Service"`).
2. **`legalEntity.registreCommerce`** : Numéro de Registre du Commerce (RC), par ex. `31/00-XXXXXXX`.
3. **`legalEntity.nif`** : Numéro d'Identification Fiscale (NIF) et/ou NIS.
4. **`legalEntity.directeurPublication`** : Nom et prénom du gérant / responsable légal de la publication du site.
5. **`legalEntity.hebergeur`** : Vérifier si le site reste hébergé chez `Vercel Inc., 340 S Lemon Ave #1142 Walnut, CA 91789, USA`.

## Vérifications complémentaires recommandées
- Vérifier que l'adresse e-mail professionnelle (`siteConfig.email`) et les deux numéros de téléphone (`siteConfig.phone`, `siteConfig.phoneSecondary`) sont bien actifs et joignables aux horaires indiqués.
- Lors de la toute première soumission d'un formulaire en ligne, confirmer l'adresse e-mail auprès de **FormSubmit** pour activer la réception.
