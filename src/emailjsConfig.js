// Configuration EmailJS
// 1. Crée ton compte sur https://www.emailjs.com/ (gratuit, 200 emails/mois)
// 2. Ajoute un "Email Service" (Gmail, Outlook...)
// 3. Crée un "Email Template" avec les variables : {{from_name}}, {{from_email}}, {{message}}
// 4. Renseigne les identifiants dans .env (local) et sur Vercel : Settings → Environment Variables
// Sans ces variables, le formulaire ouvre la messagerie du visiteur avec le message prérempli.

export const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || ''
export const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || ''
export const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || ''

export const EMAILJS_CONFIGURED = Boolean(EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY)
