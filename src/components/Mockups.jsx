import React from 'react'
import { translations } from '../translations'
import welcomeScreen from '../assets/welcome-screen.png'
import dashboard from '../assets/dashboard.png'
import moodEnergy from '../assets/mood-energy.png'
import socialScenarios from '../assets/social-scenarios.png'

export default function Mockups({ language }) {
  const t = translations[language]?.mockups || translations.pl.mockups;

  const screens = [
    {
      img: welcomeScreen,
      title: language === 'pl' ? 'Ekran powitalny' : 'Welcome Screen',
      desc: language === 'pl' ? 'Witaj w Satori – aplikacja pomaga monitorować Twój stan psychofizyczny' : 'Welcome to Satori – app helps monitor your psychophysical state'
    },
    {
      img: dashboard,
      title: language === 'pl' ? 'Panel główny' : 'Main Dashboard',
      desc: language === 'pl' ? 'Satori Score, rank Człowiek i szybki dostęp do funkcji' : 'Satori Score, Human rank and quick access to features'
    },
    {
      img: moodEnergy,
      title: language === 'pl' ? 'Nastroj i Energia' : 'Mood and Energy',
      desc: language === 'pl' ? 'Wybierz emoji dla nastroju i poziomu energii, dodaj notatkę' : 'Select emoji for mood and energy level, add a note'
    },
    {
      img: socialScenarios,
      title: language === 'pl' ? 'Scenariusze Społeczne' : 'Social Scenarios',
      desc: language === 'pl' ? 'Krok po kroku przygotuj się na różne sytuacje społeczne' : 'Step by step prepare for different social situations'
    }
  ]

  return (
    <section id="mockupy" className="py-12">
      <h2 className="section-title">{t.title}</h2>
      <p className="section-sub">{t.subtitle}</p>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {screens.map((screen, index) => (
          <div key={index} className="card text-center">
            <img src={screen.img} alt={screen.title} className="rounded-xl shadow mb-3 w-full" />
            <h3 className="text-lg font-semibold mb-1">{screen.title}</h3>
            <p className="text-slate-600 text-sm">{screen.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
