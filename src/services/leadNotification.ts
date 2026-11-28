import { siteConfig } from '../data/config';

export interface LeadSubmissionPayload {
  fullName: string;
  phone: string;
  email?: string;
  destination: string;
  profile?: string;
  visaType?: string;
  message?: string;
  source?: string;
  honeypot?: string;
  formDisplayedAt?: number;
}

export type LeadSubmissionErrorType =
  | 'network'
  | 'timeout'
  | 'http'
  | 'rate_limit'
  | 'spam';

export interface LeadSubmissionResult {
  success: boolean;
  errorType?: LeadSubmissionErrorType;
  status?: number;
  message?: string;
}

const REQUEST_TIMEOUT_MS = 10_000;
const MIN_FORM_FILL_MS = 3_000;
const SUBMISSION_COOLDOWN_MS = 30_000;

// État temporaire en mémoire uniquement (aucun localStorage / sessionStorage / cookie)
let lastSuccessfulSubmissionAt = 0;

/**
 * Vérifie si un nouvel envoi est autorisé selon les règles anti-spam en mémoire.
 */
export function checkSubmissionCooldown(
  formDisplayedAt?: number,
  honeypot?: string
): LeadSubmissionErrorType | null {
  if (honeypot && honeypot.trim().length > 0) {
    return 'spam';
  }

  const now = Date.now();
  if (formDisplayedAt && now - formDisplayedAt < MIN_FORM_FILL_MS) {
    return 'spam';
  }

  if (
    lastSuccessfulSubmissionAt > 0 &&
    now - lastSuccessfulSubmissionAt < SUBMISSION_COOLDOWN_MS
  ) {
    return 'rate_limit';
  }

  return null;
}

/**
 * Envoie les informations de la demande à l'adresse officielle via FormSubmit AJAX API.
 */
export async function sendLeadNotification(
  payload: LeadSubmissionPayload
): Promise<LeadSubmissionResult> {
  const blockReason = checkSubmissionCooldown(
    payload.formDisplayedAt,
    payload.honeypot
  );

  if (blockReason === 'spam') {
    return {
      success: false,
      errorType: 'spam',
      message: 'Envoi bloqué par la protection anti-spam.'
    };
  }

  if (blockReason === 'rate_limit') {
    return {
      success: false,
      errorType: 'rate_limit',
      message: 'Délai minimum de 30 secondes entre deux envois.'
    };
  }

  const submissionDate = new Date().toLocaleString('fr-FR', {
    timeZone: 'Africa/Algiers',
    dateStyle: 'full',
    timeStyle: 'medium'
  });

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const primaryEmail = siteConfig.email;

    const emailFormData = {
      _subject: `[Nouvelle Demande] ${payload.fullName.trim() || 'Client'} — ${payload.destination}`,
      _template: 'table',
      _captcha: 'false',
      _honey: '',
      _replyto: payload.email?.trim() || primaryEmail,
      Nom_et_Prenom: payload.fullName.trim() || 'Non précisé',
      Telephone_WhatsApp: payload.phone.trim() || 'Non renseigné',
      Destination_Demandee: payload.destination || 'Non spécifiée',
      Statut_Professionnel: payload.profile || 'Non spécifié',
      Type_de_Demarche: payload.visaType || 'Consultation / Demande',
      Questions_ou_Precisions:
        payload.message?.trim() || 'Aucune question spécifique',
      Canal_Source: payload.source || 'Site Web Visado Service',
      Date_et_Heure_Algerie: submissionDate,
      Agence: `${siteConfig.name} - ${siteConfig.address}`
    };

    const response = await fetch(
      `https://formsubmit.co/ajax/${primaryEmail}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(emailFormData),
        signal: controller.signal
      }
    );

    if (!response.ok) {
      return {
        success: false,
        errorType: 'http',
        status: response.status,
        message: `Erreur serveur (${response.status})`
      };
    }

    lastSuccessfulSubmissionAt = Date.now();
    return {
      success: true,
      status: response.status,
      message: 'Transmis avec succès'
    };
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      return {
        success: false,
        errorType: 'timeout',
        message: 'Délai d’attente dépassé (10 s).'
      };
    }

    return {
      success: false,
      errorType: 'network',
      message: 'Échec de connexion réseau.'
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
