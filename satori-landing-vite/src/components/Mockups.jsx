import React from 'react'
import m1 from '../assets/mock-test.jpg'
import m2 from '../assets/mock-profile.jpg'
import m3 from '../assets/mock-reco.jpg'

export default function Mockups() {
  return (
    <section id="mockupy" className="py-12">
      <h2 className="section-title">Podgląd aplikacji</h2>
      <p className="section-sub">Ekran testu, profil poznawczy i rekomendacje — wszystko w jednym miejscu.</p>
      <div className="grid md:grid-cols-3 gap-4">
        <img src={m1} alt="Ekran testu" className="rounded-xl shadow" />
        <img src={m2} alt="Profil poznawczy" className="rounded-xl shadow" />
        <img src={m3} alt="Rekomendacje" className="rounded-xl shadow" />
      </div>
    </section>
  )
}
