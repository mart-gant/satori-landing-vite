import React from 'react'
import { translations } from '../translations'
import m1 from '../assets/mock-test.jpg'
import m2 from '../assets/mock-profile.jpg'
import m3 from '../assets/mock-reco.jpg'

export default function Mockups({ language }) {
  const t = translations[language]?.mockups || translations.pl.mockups;
  const images = [m1, m2, m3];

  return (
    <section id="mockupy" className="py-12">
      <h2 className="section-title">{t.title}</h2>
      <p className="section-sub">{t.subtitle}</p>
      <div className="grid md:grid-cols-3 gap-4">
        {images.map((img, index) => (
          <img 
            key={index}
            src={img} 
            alt={t.images[index]?.alt || ''} 
            className="rounded-xl shadow" 
          />
        ))}
      </div>
    </section>
  )
}
