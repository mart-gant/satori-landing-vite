import React from 'react'
import { translations } from '../translations'

export default function BetaForm({ language }) {
  const t = translations[language]?.betaForm || translations.pl.betaForm;

  return (
    <section id="formularz" className="py-16">
      <h2 className="section-title">{t.title}</h2>
      <p className="section-sub">{t.subtitle}</p>
      <div className="rounded-xl overflow-hidden shadow-lg">
        <iframe
          src="https://docs.google.com/forms/d/e/1FAIpQLSc1Rxx6KI4QfQ-EA3prUbLHwsAw260la8xj7UzAgE_Gg_B57w/viewform?embedded=true"
          width="100%"
          height="1717"
          frameBorder="0"
          marginHeight="0"
          marginWidth="0"
          title={t.iframeTitle}
        >Ładuję…</iframe>
      </div>
    </section>
  )
}
