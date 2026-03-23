"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import type { ReactNode } from "react";

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────
export type Language = "tr" | "en";

export interface Translations {
  // Navbar
  nav_about: string;
  nav_experience: string;
  nav_projects: string;
  nav_education: string;
  nav_contact: string;

  // Hero
  hero_greeting: string;
  hero_cta_cv: string;
  hero_cta_projects: string;
  hero_scroll: string;

  // About
  about_title: string;
  about_subtitle: string;
  about_tech_title: string;

  // Experience
  experience_title: string;
  experience_subtitle: string;

  // Projects
  projects_title: string;
  projects_subtitle: string;
  projects_view_github: string;
  projects_no_github: string;
  projects_featured: string;

  // Education
  education_title: string;
  education_subtitle: string;

  // Contact
  contact_title: string;
  contact_subtitle: string;
  contact_email: string;
  contact_phone: string;
  contact_location: string;
  contact_form_name: string;
  contact_form_email: string;
  contact_form_message: string;
  contact_form_submit: string;
  contact_form_submitting: string;
  contact_form_success: string;
  contact_form_error: string;
  contact_form_name_placeholder: string;
  contact_form_email_placeholder: string;
  contact_form_message_placeholder: string;

  // Footer
  footer_rights: string;
  footer_built: string;

  // Language toggle
  lang_toggle: string;

  // Misc
  open_in_github: string;
  present: string;
}

// ─────────────────────────────────────────────
// Translation dictionaries
// ─────────────────────────────────────────────
const TR: Translations = {
  // Navbar
  nav_about: "Hakkımda",
  nav_experience: "Deneyim",
  nav_projects: "Projeler",
  nav_education: "Eğitim",
  nav_contact: "İletişim",

  // Hero
  hero_greeting: "Merhaba, ben",
  hero_cta_cv: "CV İndir",
  hero_cta_projects: "Projelerimi Gör",
  hero_scroll: "Aşağı Kaydır",

  // About
  about_title: "Hakkımda",
  about_subtitle: "Kendim ve yetkinliklerim hakkında",
  about_tech_title: "Teknoloji Yığını",

  // Experience
  experience_title: "Deneyim",
  experience_subtitle: "Profesyonel deneyimlerim ve çalışmalarım",

  // Projects
  projects_title: "Projeler",
  projects_subtitle: "Geliştirdiğim bazı projeler",
  projects_view_github: "GitHub'da Gör",
  projects_no_github: "Kaynak Yok",
  projects_featured: "Öne Çıkan",

  // Education
  education_title: "Eğitim",
  education_subtitle: "Akademik geçmişim",

  // Contact
  contact_title: "İletişim",
  contact_subtitle: "Benimle iletişime geç",
  contact_email: "E-posta",
  contact_phone: "Telefon",
  contact_location: "Konum",
  contact_form_name: "İsim",
  contact_form_email: "E-posta",
  contact_form_message: "Mesaj",
  contact_form_submit: "Gönder",
  contact_form_submitting: "Gönderiliyor...",
  contact_form_success:
    "Mesajınız alındı! En kısa sürede dönüş yapacağım.",
  contact_form_error: "Bir hata oluştu. Lütfen tekrar deneyin.",
  contact_form_name_placeholder: "Adınız Soyadınız",
  contact_form_email_placeholder: "ornek@mail.com",
  contact_form_message_placeholder: "Mesajınızı buraya yazın...",

  // Footer
  footer_rights: "Tüm hakları saklıdır.",
  footer_built: "Bu site Next.js ile oluşturulmuştur",

  // Language toggle
  lang_toggle: "EN",

  // Misc
  open_in_github: "GitHub'da Aç",
  present: "Devam Ediyor",
};

const EN: Translations = {
  // Navbar
  nav_about: "About",
  nav_experience: "Experience",
  nav_projects: "Projects",
  nav_education: "Education",
  nav_contact: "Contact",

  // Hero
  hero_greeting: "Hi, I'm",
  hero_cta_cv: "Download CV",
  hero_cta_projects: "View My Projects",
  hero_scroll: "Scroll Down",

  // About
  about_title: "About Me",
  about_subtitle: "About myself and my skills",
  about_tech_title: "Tech Stack",

  // Experience
  experience_title: "Experience",
  experience_subtitle: "My professional experience and work",

  // Projects
  projects_title: "Projects",
  projects_subtitle: "Some projects I have developed",
  projects_view_github: "View on GitHub",
  projects_no_github: "No Source",
  projects_featured: "Featured",

  // Education
  education_title: "Education",
  education_subtitle: "My academic background",

  // Contact
  contact_title: "Contact",
  contact_subtitle: "Get in touch with me",
  contact_email: "Email",
  contact_phone: "Phone",
  contact_location: "Location",
  contact_form_name: "Name",
  contact_form_email: "Email",
  contact_form_message: "Message",
  contact_form_submit: "Send",
  contact_form_submitting: "Sending...",
  contact_form_success: "Message received! I'll get back to you shortly.",
  contact_form_error: "An error occurred. Please try again.",
  contact_form_name_placeholder: "Your Full Name",
  contact_form_email_placeholder: "example@mail.com",
  contact_form_message_placeholder: "Write your message here...",

  // Footer
  footer_rights: "All rights reserved.",
  footer_built: "This site was built with Next.js",

  // Language toggle
  lang_toggle: "TR",

  // Misc
  open_in_github: "Open on GitHub",
  present: "Present",
};

export const translations: Record<Language, Translations> = { tr: TR, en: EN };

// ─────────────────────────────────────────────
// Context
// ─────────────────────────────────────────────
export interface LanguageContextValue {
  language: Language;
  t: Translations;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
}

export const LanguageContext = createContext<LanguageContextValue>({
  language: "tr",
  t: TR,
  toggleLanguage: () => {},
  setLanguage: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLang] = useState<Language>("tr");

  const toggleLanguage = useCallback(() => {
    setLang((prev) => (prev === "tr" ? "en" : "tr"));
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLang(lang);
  }, []);

  const value: LanguageContextValue = {
    language,
    t: translations[language],
    toggleLanguage,
    setLanguage,
  };

  return React.createElement(LanguageContext.Provider, { value }, children);
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
