import React from 'react'
import { translations } from '../translations'
import hero from '../assets/hero.jpg'
import features from '../assets/features.jpg'

export default function Hero({ language }) {
  const t = translations[language]?.hero || translations.pl.hero;

  return (
    <section className="grid md:grid-cols-2 gap-8 items-center py-12">
      <div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{t.title}</h1>
        <p className="text-slate-700 mb-6">{t.description}</p>
        <a href="#formularz" className="inline-block bg-indigo-600 text-white px-5 py-3 rounded-xl">{t.cta}</a>
        <img src={features} alt={t.imageAlt} className="rounded-2xl shadow mt-6" />
      </div>
      <img src={hero} alt={t.imageAlt} className="rounded-2xl shadow-md w-full" />
    </section>
  )
}
