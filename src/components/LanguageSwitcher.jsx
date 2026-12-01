import React from 'react';

export default function LanguageSwitcher({ language, onLanguageChange }) {
  const handleChange = (e) => {
    onLanguageChange(e.target.value);
  };

  return (
    <div className="fixed top-4 right-4 z-50">
      <select
        value={language}
        onChange={handleChange}
        className="bg-white border border-gray-300 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        <option value="pl">🇵🇱 Polski</option>
        <option value="en">🇬🇧 English</option>
      </select>
    </div>
  );
}
