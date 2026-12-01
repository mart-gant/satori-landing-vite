import React from 'react'
import { translations } from '../translations'
import why from '../assets/why.jpg'

export default function Why({ language }) {
  const t = translations[language]?.why || translations.pl.why;

  return (
    <section id="dlaczego" className="py-12">
      <h2 className="section-title">{t.title}</h2>
      <p className="section-sub">{t.subtitle}</p>
      <img src={why} alt={t.imageAlt} className="rounded-2xl shadow mb-6" />
      <div className="grid md:grid-cols-2 gap-6">
        {t.features.map((it) => (
          <div key={it.title} className="card">
            <h3 className="text-xl font-semibold mb-2">{it.title}</h3>
            <p className="text-slate-700">{it.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
