import React, { useState, useEffect } from 'react'
import LanguageSwitcher from './components/LanguageSwitcher.jsx'
import Hero from './components/Hero.jsx'
import Why from './components/Why.jsx'
import How from './components/How.jsx'
import Mockups from './components/Mockups.jsx'
import BetaForm from './components/BetaForm.jsx'


export default function App() {
  const [language, setLanguage] = useState(() => {
    // Check localStorage first, then default to browser language or Polish
    const savedLang = localStorage.getItem('satori-lang');
    if (savedLang) return savedLang;
    
    // Try to detect browser language
    const browserLang = navigator.language || navigator.userLanguage;
    if (browserLang.startsWith('en')) return 'en';
    return 'pl';
  });

  useEffect(() => {
    localStorage.setItem('satori-lang', language);
  }, [language]);

  return (
    <div>
      <LanguageSwitcher language={language} onLanguageChange={setLanguage} />
      <Hero language={language} />
      <Why language={language} />
      <How language={language} />
      <Mockups language={language} />
      <BetaForm language={language} />
    </div>
  )
}
