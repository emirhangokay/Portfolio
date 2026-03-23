"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ExternalLink, Download, ArrowRight, Phone } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { PERSONAL_INFO } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

// ─── Typing animation hook ────────────────────
function useTypingAnimation(words: string[], speed = 90, pause = 1800, deleteSpeed = 50) {
  const [displayText, setDisplayText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const currentWord = words[wordIndex];

    const tick = () => {
      if (!isDeleting) {
        // Typing
        setDisplayText(currentWord.slice(0, displayText.length + 1));
        if (displayText.length + 1 === currentWord.length) {
          // Full word displayed – pause before deleting
          timeout.current = setTimeout(() => setIsDeleting(true), pause);
          return;
        }
        timeout.current = setTimeout(tick, speed);
      } else {
        // Deleting
        setDisplayText(currentWord.slice(0, displayText.length - 1));
        if (displayText.length - 1 === 0) {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
          return;
        }
        timeout.current = setTimeout(tick, deleteSpeed);
      }
    };

    timeout.current = setTimeout(tick, isDeleting ? deleteSpeed : speed);
    return () => {
      if (timeout.current) clearTimeout(timeout.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayText, isDeleting, wordIndex]);

  return displayText;
}

// ─── Stagger variants ─────────────────────────
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

// ─── Social Link Button ───────────────────────
interface SocialLinkProps {
  href: string;
  label: string;
  icon: React.ReactNode;
}

function SocialLink({ href, label, icon }: SocialLinkProps) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      whileHover={{ scale: 1.15, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className="w-10 h-10 flex items-center justify-center rounded-lg border border-border text-text-muted hover:text-accent hover:border-accent/50 hover:shadow-accent-glow transition-all duration-200 bg-card/50"
    >
      {icon}
    </motion.a>
  );
}

// ─── Profile avatar placeholder ──────────────
function ProfileAvatar() {
  return (
    <div className="relative w-full max-w-[340px] mx-auto aspect-square">
      {/* Outer glow ring */}
      <div className="absolute inset-0 rounded-full bg-gradient-radial from-accent/20 to-transparent blur-3xl" />

      {/* Rotating dashed ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute inset-4 rounded-full border border-dashed border-accent/20"
      />

      {/* Static ring */}
      <div className="absolute inset-8 rounded-full border border-border/60" />

      {/* Avatar circle */}
      <div className="absolute inset-10 rounded-full bg-gradient-to-br from-secondary via-card to-background flex items-center justify-center border border-border shadow-2xl overflow-hidden">
        {/* Abstract gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/60 via-background to-accent/10" />

        {/* Initials */}
        <div className="relative z-10 text-center">
          <span className="text-6xl font-bold text-white/90 tracking-tight select-none">
            {PERSONAL_INFO.initials}
          </span>
          <div className="mt-1 w-12 h-0.5 bg-accent rounded-full mx-auto" />
        </div>
      </div>

      {/* Corner accent dots */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-6 right-6 w-3 h-3 rounded-full bg-accent shadow-accent-glow"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute bottom-8 left-8 w-2 h-2 rounded-full bg-secondary"
      />
    </div>
  );
}

// ─── Main Hero component ──────────────────────
export function Hero() {
  const { t, language } = useLanguage();
  const typedText = useTypingAnimation(PERSONAL_INFO.titleOptions);

  const subtitle =
    language === "tr" ? PERSONAL_INFO.subtitle : PERSONAL_INFO.subtitleEN;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background gradients */}
      <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-32 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* ── Text column ── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-5"
          >
            {/* Greeting badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent/30 bg-accent/5 text-accent text-xs font-medium">
                <motion.span
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="w-1.5 h-1.5 rounded-full bg-accent"
                />
                {t.hero_greeting}
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary leading-tight"
            >
              {PERSONAL_INFO.name}
            </motion.h1>

            {/* Typing title */}
            <motion.div variants={itemVariants} className="h-10 flex items-center">
              <h2 className="text-2xl sm:text-3xl font-semibold text-accent">
                {typedText}
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="inline-block w-0.5 h-7 bg-accent ml-1 align-middle"
                />
              </h2>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              variants={itemVariants}
              className="text-text-secondary text-base sm:text-lg max-w-md"
            >
              {subtitle}
            </motion.p>

            {/* Divider */}
            <motion.div
              variants={itemVariants}
              className="w-16 h-1 bg-gradient-to-r from-accent to-transparent rounded-full"
            />

            {/* Social links */}
            <motion.div variants={itemVariants} className="flex items-center gap-3">
              <SocialLink
                href={PERSONAL_INFO.github}
                label="GitHub"
                icon={<Github size={18} />}
              />
              <SocialLink
                href={PERSONAL_INFO.linkedin}
                label="LinkedIn"
                icon={<Linkedin size={18} />}
              />
              <SocialLink
                href={`mailto:${PERSONAL_INFO.email}`}
                label="Email"
                icon={<Mail size={18} />}
              />
              <SocialLink
                href={`tel:${PERSONAL_INFO.phone}`}
                label="Phone"
                icon={<Phone size={18} />}
              />
              <SocialLink
                href={PERSONAL_INFO.fiverr}
                label="Fiverr"
                icon={<ExternalLink size={18} />}
              />
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <Button
                variant="primary"
                size="lg"
                icon={<Download size={16} />}
                iconPosition="left"
                onClick={() => window.open(PERSONAL_INFO.cvPath, "_blank")}
              >
                {t.hero_cta_cv}
              </Button>

              <Button
                variant="outline"
                size="lg"
                icon={<ArrowRight size={16} />}
                iconPosition="right"
                onClick={() => {
                  const el = document.getElementById("projects");
                  if (el) {
                    const top = el.getBoundingClientRect().top + window.scrollY - 80;
                    window.scrollTo({ top, behavior: "smooth" });
                  }
                }}
              >
                {t.hero_cta_projects}
              </Button>
            </motion.div>
          </motion.div>

          {/* ── Avatar column ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex items-center justify-center"
          >
            <ProfileAvatar />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted text-xs"
        >
          <span>{t.hero_scroll}</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full border border-border/50 flex items-start justify-center pt-1.5"
          >
            <div className="w-1 h-2 bg-accent rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
