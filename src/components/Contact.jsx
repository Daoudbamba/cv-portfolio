import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import SectionTitle from './SectionTitle'
import Reveal from './Reveal'
import { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY, EMAILJS_CONFIGURED } from '../emailjsConfig'

const EMAIL = 'bambaame@gmail.com'

const contactItems = [
  { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
  { label: 'Téléphone', value: '+33 7 69 60 76 44', href: 'tel:+33769607644' },
  { label: 'GitHub', value: 'github.com/Daoudbamba', href: 'https://github.com/Daoudbamba' },
  { label: 'Localisation', value: 'Paris, France', href: null },
]

const fieldClass =
  'w-full bg-transparent border-b border-white/20 py-2.5 font-sans text-paper placeholder:text-dim focus:outline-none focus:border-accent transition-colors'
const labelClass = 'font-mono text-[11px] uppercase tracking-widest text-muted block mb-2'

export default function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | success | mailto | error
  const [copied, setCopied] = useState(false)
  const [formData, setFormData] = useState({ from_name: '', from_email: '', message: '' })

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Without EmailJS keys (e.g. not set on Vercel), fall back to the visitor's mail client.
    if (!EMAILJS_CONFIGURED) {
      const subject = `Contact depuis le portfolio — ${formData.from_name}`
      const body = `${formData.message}\n\n${formData.from_name}\n${formData.from_email}`
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setStatus('mailto')
      return
    }

    setStatus('sending')
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY)
      setStatus('success')
      setFormData({ from_name: '', from_email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-24 px-6 border-t border-white/5" aria-labelledby="contact-title">
      <div className="max-w-6xl mx-auto">
        <SectionTitle number="07 — Contact" id="contact-title">
          Parlons de votre alternance
        </SectionTitle>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: availability + direct contact */}
          <Reveal className="flex flex-col gap-10">
            <p className="font-sans text-lg leading-relaxed text-muted">
              Je recherche une <span className="text-paper">alternance en Data Engineering / IA</span> dans le cadre
              de mon <span className="text-accent">Master IA &amp; Big Data à l'ESGI Paris</span> (M1 → M2), et je
              reste ouvert à un stage en rythme alterné. Le plus simple : un email, je réponds rapidement.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="border-l-2 border-accent pl-5 py-1">
                <p className="font-mono text-[11px] uppercase tracking-widest text-muted mb-1.5">Disponibilité</p>
                <p className="font-sans text-paper font-semibold">Dès maintenant</p>
              </div>
              <div className="border-l-2 border-accent2 pl-5 py-1">
                <p className="font-mono text-[11px] uppercase tracking-widest text-muted mb-1.5">Rythme</p>
                <p className="font-sans text-paper font-semibold">1 semaine école / 3 semaines entreprise</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a href={`mailto:${EMAIL}`} className="btn-primary">
                Écrire un email <span className="btn-icon" aria-hidden="true">→</span>
              </a>
              <button type="button" onClick={copyEmail} className="btn-ghost" aria-live="polite">
                {copied ? 'Adresse copiée ✓' : "Copier l'adresse"}
              </button>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-8 border-t border-white/10">
              {contactItems.map((item) => (
                <div key={item.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-widest text-muted mb-1.5">{item.label}</dt>
                  <dd>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="font-sans text-paper hover:text-accent transition-colors break-all"
                      >
                        {item.value}
                        {item.href.startsWith('http') && <span aria-hidden="true"> ↗</span>}
                      </a>
                    ) : (
                      <span className="font-sans text-paper">{item.value}</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Right: contact form */}
          <Reveal delay={100}>
            <div className="card p-6 sm:p-8">
              <h3 className="font-serif text-2xl font-semibold text-paper mb-2">Envoyer un message</h3>
              <p className="font-sans text-sm text-muted mb-8">Trois champs, rien de plus.</p>

              {status === 'success' || status === 'mailto' ? (
                <div className="flex flex-col items-start gap-3 py-6 border-t border-white/10" role="status">
                  <p className="font-sans text-lg text-paper">
                    {status === 'success' ? 'Message envoyé, merci !' : 'Votre messagerie s’ouvre avec le message prérempli.'}
                  </p>
                  <p className="font-sans text-sm text-muted">
                    {status === 'success'
                      ? 'Je vous réponds dans les plus brefs délais.'
                      : `Si rien ne s'ouvre, écrivez-moi directement à ${EMAIL}.`}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-3 font-mono text-xs text-accent border-b border-accent/40 hover:border-accent transition-colors pb-0.5"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div>
                    <label htmlFor="from_name" className={labelClass}>
                      Nom
                    </label>
                    <input
                      id="from_name"
                      type="text"
                      name="from_name"
                      autoComplete="name"
                      value={formData.from_name}
                      onChange={handleChange}
                      required
                      placeholder="Votre nom"
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="from_email" className={labelClass}>
                      Email
                    </label>
                    <input
                      id="from_email"
                      type="email"
                      name="from_email"
                      autoComplete="email"
                      value={formData.from_email}
                      onChange={handleChange}
                      required
                      placeholder="votre@email.com"
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className={labelClass}>
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="Votre message..."
                      className={`${fieldClass} resize-none`}
                    />
                  </div>

                  {status === 'error' && (
                    <p className="font-sans text-sm text-red-300" role="alert">
                      L'envoi a échoué. Écrivez-moi directement à{' '}
                      <a href={`mailto:${EMAIL}`} className="underline">
                        {EMAIL}
                      </a>
                      .
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-primary self-start disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === 'sending' ? 'Envoi en cours…' : 'Envoyer'}
                    <span className="btn-icon" aria-hidden="true">
                      →
                    </span>
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>

        {/* Footer */}
        <footer className="mt-24 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-muted">
          <p>© 2026 Daouda Bamba</p>
          <p>React · Tailwind CSS · déployé sur Vercel</p>
        </footer>
      </div>
    </section>
  )
}
