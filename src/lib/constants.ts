// ─────────────────────────────────────────────
// Personal Info
// ─────────────────────────────────────────────
export const PERSONAL_INFO = {
  name: "Your Name",
  initials: "YN",
  titleOptions: ["Backend Developer", "Node.js Developer", "Python Developer"],
  subtitle: "Mühendis | Node.js & Python",
  subtitleEN: "Engineer | Node.js & Python",
  bio: "Kısa bir tanıtım yazısı buraya gelecek.",
  bioEN: "A short bio goes here.",
  github: "https://github.com/yourusername",
  linkedin: "https://www.linkedin.com/in/yourusername/",
  email: "your@email.com",
  fiverr: "https://www.fiverr.com/users/yourusername/",
  phone: "+90 5XX XXX XX XX",
  location: "Şehir, Türkiye",
  locationEN: "City, Turkey",
  cvPath: "/cv/cv.pdf",
};

// ─────────────────────────────────────────────
// About Section
// ─────────────────────────────────────────────
export const ABOUT = {
  textTR:
    "Hakkınızda kısa bir paragraf buraya gelecek. Eğitim geçmişinizi, kullandığınız teknolojileri ve hedeflerinizi buraya ekleyebilirsiniz.",
  textEN:
    "A short paragraph about yourself goes here. You can add your educational background, technologies you use, and your goals.",
};

// ─────────────────────────────────────────────
// Tech Stack
// ─────────────────────────────────────────────
export interface TechItem {
  name: string;
  abbr: string;
  color: string;
}

export const TECH_STACK: TechItem[] = [
  { name: "JavaScript", abbr: "JS", color: "#F7DF1E" },
  { name: "TypeScript", abbr: "TS", color: "#3178C6" },
  { name: "Node.js", abbr: "ND", color: "#339933" },
  { name: "Express.js", abbr: "EX", color: "#000000" },
  { name: "PHP", abbr: "PH", color: "#777BB4" },
  { name: "Python", abbr: "PY", color: "#3776AB" },
  { name: "C#", abbr: "C#", color: "#239120" },
  { name: "MySQL", abbr: "MY", color: "#4479A1" },
  { name: "MongoDB", abbr: "MG", color: "#47A248" },
  { name: "Git", abbr: "GT", color: "#F05032" },
  { name: "GitHub", abbr: "GH", color: "#181717" },
  { name: "Docker", abbr: "DK", color: "#2496ED" },
  { name: "Linux", abbr: "LX", color: "#FCC624" },
];

// ─────────────────────────────────────────────
// Experience
// ─────────────────────────────────────────────
export interface ExperienceItem {
  role: string;
  roleEN: string;
  company: string;
  period: string;
  periodEN: string;
  bulletsTR: string[];
  bulletsEN: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Pozisyon Adı",
    roleEN: "Position Title",
    company: "Şirket Adı",
    period: "Oca 2024 – Haz 2024",
    periodEN: "Jan 2024 – Jun 2024",
    bulletsTR: [
      "Yaptığınız iş 1",
      "Yaptığınız iş 2",
      "Yaptığınız iş 3",
    ],
    bulletsEN: [
      "What you did 1",
      "What you did 2",
      "What you did 3",
    ],
  },
];

// ─────────────────────────────────────────────
// Projects
// ─────────────────────────────────────────────
export interface ProjectItem {
  titleTR: string;
  titleEN: string;
  descriptionTR: string;
  descriptionEN: string;
  tech: string[];
  github: string | null;
  image: string;
  featured?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    titleTR: "Proje Adı",
    titleEN: "Project Name",
    descriptionTR: "Projenizin kısa açıklaması buraya gelecek.",
    descriptionEN: "A short description of your project goes here.",
    tech: ["Technology 1", "Technology 2", "Technology 3"],
    github: "https://github.com/yourusername/your-repo",
    image: "/images/placeholder.svg",
    featured: true,
  },
  {
    titleTR: "İkinci Proje",
    titleEN: "Second Project",
    descriptionTR: "İkinci projenizin açıklaması.",
    descriptionEN: "Description of your second project.",
    tech: ["Technology 1", "Technology 2"],
    github: null,
    image: "/images/placeholder.svg",
  },
];

// ─────────────────────────────────────────────
// Education
// ─────────────────────────────────────────────
export interface EducationItem {
  degreeTR: string;
  degreeEN: string;
  typeTR: string;
  typeEN: string;
  school: string;
  period: string;
  periodEN: string;
  gpa?: string;
}

export const EDUCATION: EducationItem[] = [
  {
    degreeTR: "Bölüm Adı",
    degreeEN: "Department Name",
    typeTR: "Lisans",
    typeEN: "Bachelor's Degree",
    school: "Üniversite Adı",
    period: "Eyl 2020 – Haz 2024",
    periodEN: "Sep 2020 – Jun 2024",
  },
];

// ─────────────────────────────────────────────
// Nav Links
// ─────────────────────────────────────────────
export interface NavLink {
  labelTR: string;
  labelEN: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { labelTR: "Hakkımda", labelEN: "About", href: "#about" },
  { labelTR: "Deneyim", labelEN: "Experience", href: "#experience" },
  { labelTR: "Projeler", labelEN: "Projects", href: "#projects" },
  { labelTR: "Eğitim", labelEN: "Education", href: "#education" },
  { labelTR: "İletişim", labelEN: "Contact", href: "#contact" },
];
