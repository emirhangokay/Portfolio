"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Heart, ExternalLink } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { PERSONAL_INFO, NAV_LINKS } from "@/lib/constants";

export function Footer() {
  const { t, language } = useLanguage();
  const currentYear = new Date().getFullYear();

  const navLinks = NAV_LINKS.map((link) => ({
    ...link,
    label: language === "tr" ? link.labelTR : link.labelEN,
  }));

  const handleNavClick = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative border-t border-border bg-background">
      {/* Top gradient accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-accent-glow">
                EG
              </span>
              <span className="text-text-primary font-semibold">
                Emirhan Gökay
              </span>
            </div>
            <p className="text-text-muted text-xs leading-relaxed max-w-[220px]">
              {language === "tr"
                ? "Backend Developer & Elektrik-Elektronik Mühendisi"
                : "Backend Developer & Electrical-Electronics Engineer"}
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-3">
            <h3 className="text-text-primary text-sm font-semibold">
              {language === "tr" ? "Bölümler" : "Sections"}
            </h3>
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-text-muted hover:text-accent text-xs transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Contact */}
          <div className="flex flex-col gap-3">
            <h3 className="text-text-primary text-sm font-semibold">
              {language === "tr" ? "Bağlantılar" : "Links"}
            </h3>
            <div className="flex flex-col gap-2">
              {[
                {
                  href: PERSONAL_INFO.github,
                  label: "GitHub",
                  icon: <Github size={14} />,
                },
                {
                  href: PERSONAL_INFO.linkedin,
                  label: "LinkedIn",
                  icon: <Linkedin size={14} />,
                },
                {
                  href: `mailto:${PERSONAL_INFO.email}`,
                  label: PERSONAL_INFO.email,
                  icon: <Mail size={14} />,
                },
                {
                  href: PERSONAL_INFO.fiverr,
                  label: "Fiverr",
                  icon: <ExternalLink size={14} />,
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-text-muted hover:text-accent text-xs transition-colors duration-200 group w-fit"
                >
                  <span className="group-hover:text-accent transition-colors duration-200">
                    {social.icon}
                  </span>
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-border mb-6" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-text-muted text-xs">
          <span>
            &copy; {currentYear} Emirhan Gökay. {t.footer_rights}
          </span>

          <div className="flex items-center gap-1.5">
            <span>{t.footer_built}</span>
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Heart size={12} className="text-accent fill-accent" />
            </motion.span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
