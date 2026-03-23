"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Github, ExternalLink, FolderGit2, Star } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/lib/i18n";
import { PROJECTS } from "@/lib/constants";
import { Badge } from "@/components/ui/Badge";

// ─── Section fade-in ──────────────────────────
const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.1,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

// ─── Project card ─────────────────────────────
interface ProjectCardProps {
  title: string;
  description: string;
  tech: string[];
  github: string | null;
  image: string;
  featured?: boolean;
  index: number;
  isInView: boolean;
  githubLabel: string;
  noGithubLabel: string;
  featuredLabel: string;
}

function ProjectCard({
  title,
  description,
  tech,
  github,
  image,
  featured,
  index,
  isInView,
  githubLabel,
  noGithubLabel,
  featuredLabel,
}: ProjectCardProps) {
  return (
    <motion.article
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className={[
        "bg-card border border-border rounded-xl overflow-hidden flex flex-col",
        "hover:border-accent/30 hover:shadow-card-hover transition-all duration-300 group",
        featured ? "ring-1 ring-accent/20" : "",
      ].join(" ")}
    >
      {/* Project image */}
      <div className="relative overflow-hidden bg-background/50 aspect-video">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Featured badge */}
        {featured && (
          <div className="absolute top-3 left-3 z-10">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent/90 text-white text-xs font-semibold shadow-accent-glow">
              <Star size={10} className="fill-white" />
              {featuredLabel}
            </span>
          </div>
        )}

        {/* GitHub overlay button */}
        {github && (
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
            <motion.a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 bg-background/90 backdrop-blur-sm border border-border rounded-lg text-text-primary text-sm font-medium hover:border-accent/50 hover:text-accent transition-all duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink size={14} />
              {githubLabel}
            </motion.a>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Title */}
        <h3 className="text-text-primary font-semibold text-lg group-hover:text-accent transition-colors duration-200 leading-tight">
          {title}
        </h3>

        {/* Description */}
        <p className="text-text-secondary text-sm leading-relaxed flex-1">
          {description}
        </p>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {tech.map((t) => (
            <Badge key={t} variant="default" className="text-xs">
              {t}
            </Badge>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-border/50">
          {github ? (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-text-muted hover:text-accent text-xs font-medium transition-colors duration-200"
            >
              <Github size={14} />
              {githubLabel}
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-text-muted text-xs">
              <FolderGit2 size={14} />
              {noGithubLabel}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

// ─── Main component ───────────────────────────
export function Projects() {
  const { t, language } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-accent/30" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          variants={sectionVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-col items-center text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/5 text-accent text-sm font-medium mb-4">
            <FolderGit2 size={16} />
            {t.projects_title}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-3">
            {t.projects_title}
          </h2>
          <p className="text-text-secondary text-base max-w-xl">
            {t.projects_subtitle}
          </p>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-accent to-transparent rounded-full" />
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={i}
              index={i}
              isInView={isInView}
              title={language === "tr" ? project.titleTR : project.titleEN}
              description={
                language === "tr" ? project.descriptionTR : project.descriptionEN
              }
              tech={project.tech}
              github={project.github}
              image={project.image}
              featured={project.featured}
              githubLabel={t.projects_view_github}
              noGithubLabel={t.projects_no_github}
              featuredLabel={t.projects_featured}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
