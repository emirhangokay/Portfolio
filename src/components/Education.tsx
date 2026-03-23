"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, Calendar, Award } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { EDUCATION } from "@/lib/constants";

// ─── Section fade-in ──────────────────────────
const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

// ─── Education card ───────────────────────────
interface EducationCardProps {
  degree: string;
  type: string;
  school: string;
  period: string;
  index: number;
  isInView: boolean;
}

function EducationCard({
  degree,
  type,
  school,
  period,
  index,
  isInView,
}: EducationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.55, delay: index * 0.15 + 0.2, ease: "easeOut" }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={[
        "bg-card border border-border rounded-xl p-6",
        "hover:border-accent/30 hover:shadow-card-hover",
        "transition-all duration-300 group relative overflow-hidden",
      ].join(" ")}
    >
      {/* Corner decoration */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-accent/5 to-transparent rounded-bl-full" />

      {/* Icon */}
      <div className="w-12 h-12 rounded-xl bg-secondary/20 border border-secondary/30 flex items-center justify-center mb-5 group-hover:bg-accent/10 group-hover:border-accent/30 transition-all duration-300">
        <GraduationCap
          size={24}
          className="text-secondary group-hover:text-accent transition-colors duration-300"
        />
      </div>

      {/* Degree */}
      <h3 className="text-text-primary font-bold text-lg mb-1 group-hover:text-accent transition-colors duration-200 leading-tight pr-8">
        {degree}
      </h3>

      {/* Type badge */}
      <div className="flex items-center gap-2 mb-3">
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-medium">
          <Award size={10} />
          {type}
        </span>
      </div>

      {/* School */}
      <p className="text-text-secondary text-sm font-medium mb-4">{school}</p>

      {/* Divider */}
      <div className="w-full h-px bg-border mb-4" />

      {/* Period */}
      <div className="flex items-center gap-2 text-text-muted text-xs">
        <Calendar size={12} className="text-accent/60 flex-shrink-0" />
        <span>{period}</span>
      </div>
    </motion.div>
  );
}

// ─── Main component ───────────────────────────
export function Education() {
  const { t, language } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="education" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/20 to-background pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-accent/30" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          variants={sectionVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-col items-center text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/5 text-accent text-sm font-medium mb-4">
            <GraduationCap size={16} />
            {t.education_title}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-3">
            {t.education_title}
          </h2>
          <p className="text-text-secondary text-base max-w-xl">
            {t.education_subtitle}
          </p>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-accent to-transparent rounded-full" />
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {EDUCATION.map((edu, i) => (
            <EducationCard
              key={i}
              index={i}
              isInView={isInView}
              degree={language === "tr" ? edu.degreeTR : edu.degreeEN}
              type={language === "tr" ? edu.typeTR : edu.typeEN}
              school={edu.school}
              period={language === "tr" ? edu.period : edu.periodEN}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
