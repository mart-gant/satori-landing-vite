import React from 'react'
import { translations } from '../translations'
import how1 from '../assets/how1.jpg'
import how2 from '../assets/how2.jpg'
import how3 from '../assets/how3.jpg'

export default function How({ language }) {
  const t = translations[language]?.how || translations.pl.how;
  const images = [how1, how2, how3];

  return (
    <section id="jak" className="py-12">
      <h2 className="section-title">{t.title}</h2>
      <p className="section-sub">{t.subtitle}</p>
      <div className="grid md:grid-cols-3 gap-6">
        {t.steps.map((s, index) => (
          <div key={s.title} className="card">
            <img src={images[index]} alt={s.title} className="rounded-xl mb-3" />
            <h3 className="text-lg font-semibold mb-1">{s.title}</h3>
            <p className="text-slate-700">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
