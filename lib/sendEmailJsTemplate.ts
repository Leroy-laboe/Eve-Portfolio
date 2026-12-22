import emailjs from "@emailjs/browser";
import { getEmailJsClientConfig } from "./emailJsClientConfig";

/** Envoi unique utilisé par Contact (page d’accueil) et Request CV (modal About). */
export async function sendEmailJsTemplate(templateParams: Record<string, string>) {
  const { serviceId, templateId, publicKey } = getEmailJsClientConfig();
  return emailjs.send(serviceId, templateId, templateParams, { publicKey });
}
