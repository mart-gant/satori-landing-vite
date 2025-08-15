import React from 'react'
import why from '../assets/why.jpg'

const items = [
  { title: 'Personalizacja', desc: 'Twoje wyniki, Twoje rekomendacje — żadnych ogólników.'},
  { title: 'Dostępność', desc: 'Przyjazne odstępy, brak migających elementów, tryb czytelny.'},
  { title: 'Naukowe podejście', desc: 'Testy oparte na literaturze psychologicznej i kognitywistyce.'},
  { title: 'Spokój w użyciu', desc: 'Minimalistyczny design bez zbędnych rozpraszaczy.'},
]

export default function Why() {
  return (
    <section id="dlaczego" className="py-12">
      <h2 className="section-title">Dlaczego Satori?</h2>
      <p className="section-sub">Realne wsparcie dla osób neuroatypowych i wszystkich, którzy chcą lepiej działać na co dzień.</p>
      <img src={why} alt="Dlaczego Satori" className="rounded-2xl shadow mb-6" />
      <div className="grid md:grid-cols-2 gap-6">
        {items.map((it) => (
          <div key={it.title} className="card">
            <h3 className="text-xl font-semibold mb-2">{it.title}</h3>
            <p className="text-slate-700">{it.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
