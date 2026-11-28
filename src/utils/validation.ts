import { translations } from '../data/translations';
import { Language } from '../types';

export interface FormValidationInput {
  fullName: string;
  phone: string;
  email?: string;
  message?: string;
}

export interface FormFieldErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  message?: string;
}

/**
 * Normalise un numéro de téléphone en retirant espaces, points et tirets.
 */
export function normalizePhoneNumber(rawPhone: string): string {
  return rawPhone.replace(/[\s.-]/g, '').trim();
}

/**
 * Vérifie la validité du numéro de téléphone :
 * - Algérie : 0 + 9 chiffres, +213 + 9 chiffres, 00213 + 9 chiffres (mobiles 5, 6 ou 7)
 * - Repli international : + suivi de 8 à 15 chiffres
 */
export function isValidPhoneNumber(rawPhone: string): boolean {
  const normalized = normalizePhoneNumber(rawPhone);
  if (!normalized) return false;

  if (
    normalized.startsWith('0') ||
    normalized.startsWith('+213') ||
    normalized.startsWith('00213')
  ) {
    return /^(?:0|\+213|00213)[567]\d{8}$/.test(normalized);
  }

  return /^\+\d{8,15}$/.test(normalized);
}

/**
 * Valide les champs de formulaire et retourne les messages d'erreur localisés.
 */
export function validateInquiryForm(
  input: FormValidationInput,
  lang: Language
): FormFieldErrors {
  const msgs = translations[lang].formValidation;
  const errors: FormFieldErrors = {};

  const trimmedName = input.fullName.trim();
  if (!trimmedName) {
    errors.fullName = msgs.nameRequired;
  } else if (trimmedName.length < 2 || trimmedName.length > 80) {
    errors.fullName = msgs.nameLength;
  }

  const trimmedPhone = input.phone.trim();
  if (!trimmedPhone) {
    errors.phone = msgs.phoneRequired;
  } else if (!isValidPhoneNumber(trimmedPhone)) {
    errors.phone = msgs.phoneInvalid;
  }

  if (input.email !== undefined) {
    const trimmedEmail = input.email.trim();
    if (trimmedEmail.length > 0) {
      const emailValid =
        trimmedEmail.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
      if (!emailValid) {
        errors.email = msgs.emailInvalid;
      }
    }
  }

  if (input.message !== undefined) {
    const trimmedMsg = input.message.trim();
    if (trimmedMsg.length > 1000) {
      errors.message = msgs.messageTooLong;
    }
  }

  return errors;
}

export function hasFormErrors(errors: FormFieldErrors): boolean {
  return Object.values(errors).some((val) => Boolean(val));
}
