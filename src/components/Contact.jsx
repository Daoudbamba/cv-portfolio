import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import SectionTitle from './SectionTitle'
import { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY } from '../emailjsConfig'

const contactItems = [
  { emoji: '📧', label: 'Email', value: 'daouda.bamba@epitech.eu', href: 'mailto:daouda.bamba@epitech.eu' },
  { emoji: '📱', label: 'Téléphone', value: '+33 7 69 60 76 44', href: 'tel:+33769607644' },
  { emoji: '📍', label: 'Localisation', value: 'Paris, France', href: null },
  { emoji: '💻', label: 'GitHub', value: 'github.com/Daoudbamba', href: 'https://github.com/Daoudbamba' },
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
        <SectionTitle>Contact</SectionTitle>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: info + form */}
          <div className="flex flex-col gap-8">
            <p className="text-slate-400 text-lg leading-relaxed">
              Je recherche une{' '}
              <span className="text-slate-100 font-semibold">alternance de 24 mois</span>{' '}
              dès septembre 2026, dans le cadre de mon{' '}
              <span className="text-indigo-400 font-medium">Master Cloud à EPITECH Paris</span>.
              N'hésitez pas à me contacter !
            </p>

            {/* Alternance card */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center gap-6">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">Rythme alternance</p>
                <p className="text-slate-100 font-semibold">1 jour école / 4 jours entreprise</p>
                <p className="text-slate-500 text-sm">Dès septembre 2026</p>
              </div>
            </div>

            {/* Contact cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactItems.map((item) => (
                <div
                  key={item.label}
                  className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-slate-700 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span className="text-2xl block mb-3">{item.emoji}</span>
                  <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-slate-200 hover:text-indigo-400 transition-colors font-medium text-sm break-all"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-slate-200 font-medium text-sm">{item.value}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: contact form */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
            <h3 className="text-slate-100 font-semibold text-lg mb-6">Envoyer un message</h3>

            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-slate-100 font-semibold">Message envoyé !</p>
                <p className="text-slate-500 text-sm">Je te répondrai dans les plus brefs délais.</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-2 text-indigo-400 hover:text-indigo-300 text-sm transition-colors"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <label className="text-xs text-slate-500 uppercase tracking-widest block mb-2">Nom</label>
                  <input
                    type="text"
                    name="from_name"
                    value={formData.from_name}
                    onChange={handleChange}
                    required
                    placeholder="Votre nom"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-500 uppercase tracking-widest block mb-2">Email</label>
                  <input
                    type="email"
                    name="from_email"
                    value={formData.from_email}
                    onChange={handleChange}
                    required
                    placeholder="votre@email.com"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-500 uppercase tracking-widest block mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Votre message..."
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-colors text-sm resize-none"
                  />
                </div>

                {status === 'error' && (
                  <p className="text-red-400 text-sm text-center">
                    Une erreur s'est produite. Réessaie ou contacte-moi directement par email.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold transition-all duration-200 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  {status === 'sending' ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                      </svg>
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                      Envoyer
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-600">
          <p>© 2026 Daouda Bamba</p>
          <p>Conçu avec React &amp; Tailwind CSS</p>
        </div>
      </div>
    </section>
  )
}
