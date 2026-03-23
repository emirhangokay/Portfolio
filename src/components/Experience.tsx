"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, CheckCircle2, Calendar } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { EXPERIENCE } from "@/lib/constants";

// ─── Section fade-in ──────────────────────────
const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

// ─── Timeline card ────────────────────────────
interface TimelineCardProps {
  role: string;
  company: string;
  period: string;
  bullets: string[];
  index: number;
  isInView: boolean;
}

function TimelineCard({
  role,
  company,
  period,
  bullets,
  index,
  isInView,
}: TimelineCardProps) {
  const isEven = index % 2 === 0;

  return (
    // On desktop: alternate left / right. On mobile: always left-aligned.
    <div
      className={[
        "relative flex items-start gap-0",
        "md:grid md:grid-cols-[1fr_auto_1fr] md:gap-0",
      ].join(" ")}
    >
      {/* ── Left content area (desktop even) ── */}
      <div
        className={[
          "hidden md:flex md:justify-end md:pr-8",
          isEven ? "md:order-1" : "md:order-3",
        ].join(" ")}
      >
        {isEven && (
          <CardContent
            role={role}
            company={company}
            period={period}
            bullets={bullets}
            index={index}
            isInView={isInView}
            alignRight
          />
        )}
      </div>

      {/* ── Center dot + line (desktop) ── */}
      <div className="hidden md:flex md:order-2 md:flex-col md:items-center md:relative md:z-10">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: index * 0.12 + 0.3, duration: 0.3 }}
          className="w-4 h-4 rounded-full bg-accent shadow-accent-glow border-2 border-background mt-6 flex-shrink-0"
        />
      </div>

      {/* ── Right content area (desktop odd) ── */}
      <div
        className={[
          "hidden md:flex md:justify-start md:pl-8",
          isEven ? "md:order-3" : "md:order-1",
        ].join(" ")}
      >
        {!isEven && (
          <CardContent
            role={role}
            company={company}
            period={period}
            bullets={bullets}
            index={index}
            isInView={isInView}
          />
        )}
      </div>

      {/* ── Mobile: always left-aligned ── */}
      <div className="md:hidden w-full pl-8">
        {/* Mobile dot */}
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ delay: index * 0.12 }}
          className="absolute left-0 top-6 w-4 h-4 rounded-full bg-accent shadow-accent-glow border-2 border-background"
        />
        <CardContent
          role={role}
          company={company}
          period={period}
          bullets={bullets}
          index={index}
          isInView={isInView}
        />
      </div>
    </div>
  );
}

// ─── Card content ─────────────────────────────
interface CardContentProps {
  role: string;
  company: string;
  period: string;
  bullets: string[];
  index: number;
  isInView: boolean;
  alignRight?: boolean;
}

function CardContent({
  role,
  company,
  period,
  bullets,
  index,
  isInView,
  alignRight = false,
}: CardContentProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: alignRight ? 30 : -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.12 + 0.15, ease: "easeOut" }}
      whileHover={{ y: -3 }}
      className={[
        "bg-card border border-border rounded-xl p-5 mb-8 w-full max-w-sm",
        "hover:border-accent/30 hover:shadow-card-hover transition-all duration-300",
        "group cursor-default",
      ].join(" ")}
    >
      {/* Role */}
      <h3 className="text-text-primary font-semibold text-base mb-1 group-hover:text-accent transition-colors duration-200">
        {role}
      </h3>

      {/* Company */}
      <p className="text-accent text-sm font-medium mb-2">{company}</p>

      {/* Period */}
      <div className="flex items-center gap-1.5 text-text-muted text-xs mb-4">
        <Calendar size={12} className="flex-shrink-0" />
        <span>{period}</span>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-border mb-4" />

      {/* Bullet points */}
      <ul className="flex flex-col gap-2">
        {bullets.map((b, i) => (
          <li key={i} className="flex items-start gap-2 text-text-secondary text-sm">
            <CheckCircle2
              size={14}
              className="text-accent/70 flex-shrink-0 mt-0.5"
            />
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

// ─── Main component ───────────────────────────
export function Experience() {
  const { t, language } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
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
            <Briefcase size={16} />
            {t.experience_title}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-3">
            {t.experience_title}
          </h2>
          <p className="text-text-secondary text-base max-w-xl">
            {t.experience_subtitle}
          </p>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-accent to-transparent rounded-full" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line (desktop center / mobile left) */}
          <div
            className={[
              "absolute top-0 bottom-0 w-px bg-gradient-to-b from-accent/40 via-accent/20 to-transparent",
              "left-2 md:left-1/2 md:-translate-x-1/2",
            ].join(" ")}
          />

          <div className="flex flex-col">
            {EXPERIENCE.map((exp, i) => (
              <TimelineCard
                key={i}
                index={i}
                isInView={isInView}
                role={language === "tr" ? exp.role : exp.roleEN}
                company={exp.company}
                period={language === "tr" ? exp.period : exp.periodEN}
                bullets={language === "tr" ? exp.bulletsTR : exp.bulletsEN}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
