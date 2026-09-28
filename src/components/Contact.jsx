import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import SectionTitle from './SectionTitle'
import { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY } from '../emailjsConfig'

const contactItems = [
  { label: 'Email', value: 'bambaame@gmail.com', href: 'mailto:bambaame@gmail.com' },
  { label: 'Téléphone', value: '+33 7 69 60 76 44', href: 'tel:+33769607644' },
  { label: 'Localisation', value: 'Paris, France', href: null },
  { label: 'GitHub', value: 'github.com/Daoudbamba', href: 'https://github.com/Daoudbamba' },
]

export default function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [formData, setFormData] = useState({ from_name: '', from_email: '', message: '' })

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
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
    <section id="contact" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle number="06">Contact</SectionTitle>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: info + form */}
          <div className="flex flex-col gap-10">
            <p className="font-serif text-lg leading-relaxed text-muted">
              Je recherche une <span className="text-paper">alternance de 24 mois</span> dès
              septembre 2026, dans le cadre de mon{' '}
              <span className="text-accent">Master IA &amp; Big Data à l'ESGI Paris</span>.
              N'hésitez pas à me contacter !
            </p>

            {/* Alternance info */}
            <div className="border-l-2 border-accent pl-6 py-1">
              <p className="font-mono text-xs uppercase tracking-widest text-dim mb-2">
                Rythme alternance
              </p>
              <p className="font-serif text-lg text-paper">1 semaine école / 3 semaines entreprise</p>
              <p className="font-mono text-xs text-dim mt-1">Dès septembre 2026</p>
            </div>

            {/* Contact items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-6 border-t border-white/10">
              {contactItems.map((item) => (
                <div key={item.label}>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-dim mb-1.5">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="font-serif text-paper hover:text-accent transition-colors break-all"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="font-serif text-paper">{item.value}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: contact form */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-paper mb-8">Envoyer un message</h3>

            {status === 'success' ? (
              <div className="flex flex-col items-start gap-3 py-10 border-t border-white/10">
                <p className="font-serif text-lg text-paper">Message envoyé.</p>
                <p className="font-mono text-xs text-dim">Je te répondrai dans les plus brefs délais.</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-3 font-mono text-xs text-accent border-b border-accent/40 hover:border-accent transition-colors pb-0.5"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-6 border-t border-white/10 pt-8">
                <div>
                  <label className="font-mono text-[11px] uppercase tracking-widest text-dim block mb-2">
                    Nom
                  </label>
                  <input
                    type="text"
                    name="from_name"
                    value={formData.from_name}
                    onChange={handleChange}
                    required
                    placeholder="Votre nom"
                    className="w-full bg-transparent border-b border-white/20 py-2 font-serif text-paper placeholder-dim focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
                <div>
                  <label className="font-mono text-[11px] uppercase tracking-widest text-dim block mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="from_email"
                    value={formData.from_email}
                    onChange={handleChange}
                    required
                    placeholder="votre@email.com"
                    className="w-full bg-transparent border-b border-white/20 py-2 font-serif text-paper placeholder-dim focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
                <div>
                  <label className="font-mono text-[11px] uppercase tracking-widest text-dim block mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Votre message..."
                    className="w-full bg-transparent border-b border-white/20 py-2 font-serif text-paper placeholder-dim focus:outline-none focus:border-accent transition-colors resize-none"
                  />
                </div>

                {status === 'error' && (
                  <p className="font-mono text-xs text-red-400">
                    Une erreur s'est produite. Réessaie ou contacte-moi directement par email.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="self-start bg-accent text-ink font-mono text-sm font-semibold px-7 py-3.5 hover:bg-paper disabled:opacity-50 disabled:cursor-not-allowed transition-colors mt-2"
                >
                  {status === 'sending' ? 'Envoi en cours...' : 'Envoyer ↗'}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-24 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-dim">
          <p>© 2026 Daouda Bamba</p>
          <p>Conçu avec React &amp; Tailwind CSS</p>
        </div>
      </div>
    </section>
  )
}
