// Configuration EmailJS
// 1. Crée ton compte sur https://www.emailjs.com/ (gratuit, 200 emails/mois)
// 2. Ajoute un "Email Service" (Gmail, Outlook...)
// 3. Crée un "Email Template" avec les variables : {{from_name}}, {{from_email}}, {{message}}
// 4. Remplace les valeurs ci-dessous par tes identifiants
// 5. Sur Vercel, ajoute ces variables dans Settings → Environment Variables

export const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID  || 'YOUR_SERVICE_ID'
export const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID'
export const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  || 'YOUR_PUBLIC_KEY'
