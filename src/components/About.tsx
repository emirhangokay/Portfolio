"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { User, Code2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { ABOUT, TECH_STACK } from "@/lib/constants";
import { Badge } from "@/components/ui/Badge";

// ─── Section fade-in variants ─────────────────
const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const badgeVariant = {
  hidden: { opacity: 0, scale: 0.8, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" },
  },
};

// ─── Section header ───────────────────────────
interface SectionHeaderProps {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}

function SectionHeader({ title, subtitle, icon }: SectionHeaderProps) {
  return (
    <div className="flex flex-col items-center text-center mb-16">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/5 text-accent text-sm font-medium mb-4">
        {icon}
        {title}
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-3">
        {title}
      </h2>
      <p className="text-text-secondary text-base max-w-xl">{subtitle}</p>
      <div className="mt-4 w-16 h-1 bg-gradient-to-r from-accent to-transparent rounded-full" />
    </div>
  );
}

export function About() {
  const { t, language } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const bioText = language === "tr" ? ABOUT.textTR : ABOUT.textEN;

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-accent/30" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={sectionVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <SectionHeader
            title={t.about_title}
            subtitle={t.about_subtitle}
            icon={<User size={16} />}
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* ── Bio column ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            {/* Decorative line */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-0.5 bg-accent rounded-full" />
              <span className="text-accent text-sm font-medium uppercase tracking-widest">
                {language === "tr" ? "Profil" : "Profile"}
              </span>
            </div>

            {/* Bio text */}
            <p className="text-text-secondary leading-relaxed text-base">
              {bioText}
            </p>

            {/* Quick stats */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              {[
                {
                  label: language === "tr" ? "Yıl Deneyim" : "Years Exp.",
                  value: "3+",
                },
                {
                  label: language === "tr" ? "Tamamlanan Proje" : "Projects Done",
                  value: "10+",
                },
                {
                  label: language === "tr" ? "Teknoloji" : "Technologies",
                  value: "15+",
                },
                {
                  label: language === "tr" ? "Mezuniyet" : "Degrees",
                  value: "2",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-card border border-border rounded-xl p-4 flex flex-col gap-1 hover:border-accent/30 transition-all duration-200"
                >
                  <span className="text-2xl font-bold text-accent">
                    {stat.value}
                  </span>
                  <span className="text-text-muted text-xs">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── Tech stack column ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col gap-5"
          >
            {/* Section label */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-0.5 bg-accent rounded-full" />
              <span className="text-accent text-sm font-medium uppercase tracking-widest flex items-center gap-1.5">
                <Code2 size={14} />
                {t.about_tech_title}
              </span>
            </div>

            {/* Tech badge grid */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="flex flex-wrap gap-2"
            >
              {TECH_STACK.map((tech) => (
                <motion.div key={tech.name} variants={badgeVariant}>
                  <Badge
                    variant="tech"
                    abbr={tech.abbr}
                    color={tech.color}
                    animateHover
                    className="cursor-default"
                  >
                    {tech.name}
                  </Badge>
                </motion.div>
              ))}
            </motion.div>

            {/* Extra note */}
            <p className="text-text-muted text-xs mt-2 leading-relaxed">
              {language === "tr"
                ? "Sürekli öğrenme ve gelişim odaklı yaklaşımla yeni teknolojilere hızla adapte oluyorum."
                : "With a continuous learning mindset, I quickly adapt to new technologies."}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
