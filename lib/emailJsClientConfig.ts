import { siteConfig } from "./siteConfig";

/**
 * Identifiants EmailJS utilisés par le SDK navigateur (exposés au client comme NEXT_PUBLIC_*).
 * Les variables d'environnement priment si elles sont définies (.env.local, Vercel, etc.).
 * Limite les domaines autorisés dans le tableau de bord EmailJS (Account → Security).
 */
const FALLBACK_SERVICE_ID = "service_6np323i";
const FALLBACK_TEMPLATE_ID = "template_wkiynoe";
const FALLBACK_PUBLIC_KEY = "AghEfnjSdPSeshMHV";

function pickEnv(env: string | undefined, fallback: string): string {
  const trimmed = env?.trim();
  return trimmed || fallback;
}

export function getEmailJsClientConfig() {
  return {
    serviceId: pickEnv(process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID, FALLBACK_SERVICE_ID),
    templateId: pickEnv(process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, FALLBACK_TEMPLATE_ID),
    publicKey: pickEnv(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY, FALLBACK_PUBLIC_KEY),
  };
}

/** Destinataire par défaut pour Contact / Request CV (paramètre template EmailJS {{to_email}}). */
export const EMAILJS_DEFAULT_TO_EMAIL = siteConfig.links.email;
