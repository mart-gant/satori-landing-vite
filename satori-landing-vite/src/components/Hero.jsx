import React from 'react'
import hero from '../assets/hero.jpg'
import features from '../assets/features.jpg'

export default function Hero() {
  return (
    <section className="grid md:grid-cols-2 gap-8 items-center py-12">
      <div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Poznaj siebie lepiej z Satori</h1>
        <p className="text-slate-700 mb-6">Testy poznawcze i psychologiczne tworzą Twój profil, a my podpowiadamy praktyczne kroki dopasowane do Ciebie.</p>
        <a href="#formularz" className="inline-block bg-indigo-600 text-white px-5 py-3 rounded-xl">Dołącz do wersji beta</a>
        <img src={features} alt="Funkcje Satori" className="rounded-2xl shadow mt-6" />
      </div>
      <img src={hero} alt="Satori hero" className="rounded-2xl shadow-md w-full" />
    </section>
  )
}
