import React from 'react'
import how1 from '../assets/how1.jpg'
import how2 from '../assets/how2.jpg'
import how3 from '../assets/how3.jpg'

const steps = [
  { img: how1, title: 'Wypełnij testy', desc: 'Subiektywne i obiektywne, bez presji czasu.'},
  { img: how2, title: 'Otrzymaj profil', desc: 'Graficzne i opisowe podsumowanie Twoich mocnych stron.'},
  { img: how3, title: 'Działaj', desc: 'Rekomendacje i ćwiczenia dopasowane do Ciebie.'},
]

export default function How() {
  return (
    <section id="jak" className="py-12">
      <h2 className="section-title">Jak to działa?</h2>
      <p className="section-sub">Trzy proste kroki — bez zbędnych komplikacji.</p>
      <div className="grid md:grid-cols-3 gap-6">
        {steps.map((s) => (
          <div key={s.title} className="card">
            <img src={s.img} alt={s.title} className="rounded-xl mb-3" />
            <h3 className="text-lg font-semibold mb-1">{s.title}</h3>
            <p className="text-slate-700">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
