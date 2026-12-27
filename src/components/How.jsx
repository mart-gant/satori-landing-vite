import React from 'react'
import { translations } from '../translations'
import moodEnergy from '../assets/mood-energy.png'
import socialScenarios from '../assets/social-scenarios.png'
import dashboard from '../assets/dashboard.png'

export default function How({ language }) {
  const t = translations[language]?.how || translations.pl.how;
  const images = [moodEnergy, socialScenarios, dashboard];

  return (
    <section id="jak" className="py-12">
      <h2 className="section-title">{t.title}</h2>
      <p className="section-sub">{t.subtitle}</p>
      <div className="grid md:grid-cols-3 gap-6">
        {t.steps.map((s, index) => (
          <div key={s.title} className="card">
            <img src={images[index]} alt={s.title} className="rounded-xl mb-3 w-full" />
            <h3 className="text-lg font-semibold mb-1">{s.title}</h3>
            <p className="text-slate-700">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
