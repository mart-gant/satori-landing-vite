# Satori Landing Page

Landing page dla aplikacji **Satori KMP** – multiplatformowego narzędzia do treningu skupienia, monitorowania przestymulowania i budowania zdrowych nawyków dla osób neuroatypowych (ADHD, Autyzm) i wszystkich, którzy chcą poprawić swoje funkcje poznawcze.

**Dostępny w 2 wersjach językowych: Polski 🇵🇱 | English 🇬🇧**

## 📁 Struktura projektu

```
satori-landing-vite/
├── src/
│   ├── translations.js      # Tłumaczenia PL/EN
│   ├── components/
│   │   ├── LanguageSwitcher.jsx  # Przełącznik języków
│   │   ├── Hero.jsx        # Sekcja powitalna
│   │   ├── Why.jsx         # Dlaczego Satori? (cechy)
│   │   ├── How.jsx         # Jak to działa? (kroki)
│   │   ├── Mockups.jsx     # Podgląd aplikacji
│   │   └── BetaForm.jsx    # Formularz zapisu na beta
│   ├── assets/             # Obrazy i grafiki
│   ├── App.jsx             # Główny komponent (zarządza stanem języka)
│   ├── main.jsx            # Punkt wejścia
│   └── index.css           # Style (Tailwind CSS)
├── index.html              # Strona HTML
├── package.json            # Zależności
├── vite.config.js          # Konfiguracja Vite
└── tailwind.config.js      # Konfiguracja Tailwind
```

## 🌍 Internacjonalizacja

Landing page obsługuje **2 języki**:
- **Polski (PL)** – domyślny
- **Angielski (EN)**

### Mechanizm działania:
- Język jest zapamiętywany w `localStorage` (klucz: `satori-lang`)
- Domyślny język: wyznaczany na podstawie języka przeglądarki (jeśli `en` → angielski, inaczej polski)
- Przełączanie języków odbywa się za pomocą rozwijanego menu w prawym górnym rogu
- Wszystkie teksty są pobierane z pliku `src/translations.js`

## 🚀 Uruchomienie

### Wymagania
- Node.js 18+
- npm / yarn / pnpm

### Instalacja
```bash
cd satori-landing-vite
npm install
```

### Rozwój
```bash
npm run dev
```
Aplikacja będzie dostępna pod `http://localhost:5173`

### Budowanie
```bash
npm run build
```
Pliki wyjściowe w folderze `dist/`

## 📝 Dostosowanie treści

Landing page promuje **Satori KMP** – aplikację opartą na:
- **Kotlin Multiplatform (KMP)** – współdzielona logika biznesowa i UI
- **Compose Multiplatform** – deklaratywny interfejs użytkownika
- **Gemini AI SDK** – inteligenta analiza wyników
- **SQLDelight** – lokalna baza danych SQLite

### Główne funkcjonalności Satori KMP:

#### 🧠 Trening i Diagnoza / Training & Diagnostics
- Test reakcji / Reaction test
- Wyzwania umysłowe: Color Clash, Memory Game / Mind challenges: Color Clash, Memory Game
- Samoocena / Self-assessment

#### 📊 Analiza AI i Zaawansowana Analistyka / AI Analysis & Advanced Analytics
- Gemini AI
- Wydajność dobowa / Circadian performance
- Mapa nastroju / Mood map
- Eksport danych / Data export

#### 🧘 Zarządzanie Przystymulowaniem / Overstimulation Management
- Narzędzie oddechowe / Breathing tool
- Baza wiedzy / Knowledge base
- System rutyn / Routine system

#### 🎨 Dostępność i UX / Accessibility & UX
- Tryb wysokiego kontrastu / High contrast mode
- Duże czcionki / Large fonts
- Gamifikacja (Streak) / Gamification (Streak system)
- Codzienny wynik Satori / Daily Satori score
- Multiplatform / Multiplatform

## 📊 Sekcje Landing Page

1. **Hero** – Tytuł, opis i wezwanie do działania (CTA do formularza beta)
2. **Dlaczego Satori? / Why Satori?** – 6 kluczowych cech aplikacji
3. **Jak to działa? / How it works?** – 3 kroki użycia
4. **Podgląd aplikacji / App Preview** – Mockupy ekranów
5. **Formularz beta / Beta Signup** – Google Forms do rejestracji

## 🛠 Technologie

- **React 18** – Biblioteka UI
- **Vite** – Narzędzie do budowania
- **Tailwind CSS** – Utility-first CSS framework
- **PostCSS** – Przetwarzanie CSS

## 📄 Licencja

Projekt landing page jest częścią ekosystemu Satori KMP, objętego licencją **Apache 2.0**.

---

*Więcej informacji o samej aplikacji Satori KMP: [mart-gant/Satori-KMP](https://github.com/mart-gant/Satori-KMP)*
