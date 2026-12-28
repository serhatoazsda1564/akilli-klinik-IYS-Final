
"use client";

import { useEffect, useState } from "react";

export function LanguageProvider({ children }) {
  return children;
}

export function useLanguage() {
  const [language, setLanguageState] = useState("TR");

  useEffect(() => {
    const savedLanguage = localStorage.getItem("akilli-klinik-language");

    if (savedLanguage === "TR" || savedLanguage === "EN") {
      setLanguageState(savedLanguage);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === "EN" ? "en" : "tr";
  }, [language]);

  const setLanguage = (newLanguage) => {
    if (newLanguage !== "TR" && newLanguage !== "EN") return;

    setLanguageState(newLanguage);
    localStorage.setItem("akilli-klinik-language", newLanguage);
  };

  return { language, setLanguage };
}
