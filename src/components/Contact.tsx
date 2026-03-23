"use client";

import { useState, useRef, type FormEvent } from "react";
import { motion, useInView } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageSquare,
  Github,
  Linkedin,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { PERSONAL_INFO } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

// ─── Section fade-in ──────────────────────────
const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

// ─── Form state ───────────────────────────────
interface FormData {
  name: string;
  email: string;
  message: string;
}

type FormStatus = "idle" | "loading" | "success" | "error";

// ─── Contact info item ────────────────────────
interface ContactInfoItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}

function ContactInfoItem({ icon, label, value, href }: ContactInfoItemProps) {
  const inner = (
    <div className="flex items-start gap-4 group">
      <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 group-hover:border-accent/40 transition-all duration-200">
        <span className="text-accent">{icon}</span>
      </div>
      <div>
        <p className="text-text-muted text-xs font-medium uppercase tracking-wider mb-0.5">
          {label}
        </p>
        <p className="text-text-primary text-sm font-medium group-hover:text-accent transition-colors duration-200">
          {value}
        </p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="block" target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }

  return <div>{inner}</div>;
}

// ─── Input / Textarea ─────────────────────────
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

function Input({ label, id, error, className = "", ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-text-secondary text-sm font-medium"
      >
        {label}
        <span className="text-accent ml-0.5">*</span>
      </label>
      <input
        id={id}
        className={[
          "bg-background border rounded-lg px-4 py-3 text-text-primary text-sm placeholder:text-text-muted",
          "focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50",
          "transition-all duration-200",
          error ? "border-red-500/60" : "border-border hover:border-border/80",
          className,
        ].join(" ")}
        {...props}
      />
      {error && (
        <p className="text-red-400 text-xs flex items-center gap-1">
          <AlertCircle size={12} />
          {error}
        </p>
      )}
    </div>
  );
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

function Textarea({ label, id, error, className = "", ...props }: TextareaProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-text-secondary text-sm font-medium"
      >
        {label}
        <span className="text-accent ml-0.5">*</span>
      </label>
      <textarea
        id={id}
        className={[
          "bg-background border rounded-lg px-4 py-3 text-text-primary text-sm placeholder:text-text-muted",
          "focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50",
          "transition-all duration-200 resize-none",
          error ? "border-red-500/60" : "border-border hover:border-border/80",
          className,
        ].join(" ")}
        {...props}
      />
      {error && (
        <p className="text-red-400 text-xs flex items-center gap-1">
          <AlertCircle size={12} />
          {error}
        </p>
      )}
    </div>
  );
}

// ─── Main component ───────────────────────────
export function Contact() {
  const { t, language } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<Partial<FormData>>({});

  // Basic validation
  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!formData.name.trim()) {
      newErrors.name =
        language === "tr" ? "İsim zorunludur." : "Name is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email =
        language === "tr" ? "E-posta zorunludur." : "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email =
        language === "tr"
          ? "Geçersiz e-posta adresi."
          : "Invalid email address.";
    }

    if (!formData.message.trim()) {
      newErrors.message =
        language === "tr" ? "Mesaj zorunludur." : "Message is required.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message =
        language === "tr"
          ? "Mesaj en az 10 karakter olmalı."
          : "Message must be at least 10 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setFormStatus("loading");

    // Simulate async submit (frontend-only)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Since this is frontend-only, we simulate success
    setFormStatus("success");
    setFormData({ name: "", email: "", message: "" });
    setErrors({});

    // Reset after 5 seconds
    setTimeout(() => setFormStatus("idle"), 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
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
            <MessageSquare size={16} />
            {t.contact_title}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-3">
            {t.contact_title}
          </h2>
          <p className="text-text-secondary text-base max-w-xl">
            {t.contact_subtitle}
          </p>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-accent to-transparent rounded-full" />
        </motion.div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* ── Contact info ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-8"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-0.5 bg-accent rounded-full" />
                <span className="text-accent text-sm font-medium uppercase tracking-widest">
                  {language === "tr" ? "Bana Ulaşın" : "Reach Me"}
                </span>
              </div>
              <p className="text-text-secondary text-sm leading-relaxed">
                {language === "tr"
                  ? "Herhangi bir proje, iş birliği veya sadece merhaba demek için benimle iletişime geçebilirsiniz."
                  : "Feel free to get in touch for any project, collaboration, or just to say hello."}
              </p>
            </div>

            {/* Contact items */}
            <div className="flex flex-col gap-5">
              <ContactInfoItem
                icon={<Mail size={18} />}
                label={t.contact_email}
                value={PERSONAL_INFO.email}
                href={`mailto:${PERSONAL_INFO.email}`}
              />
              <ContactInfoItem
                icon={<Phone size={18} />}
                label={t.contact_phone}
                value={PERSONAL_INFO.phone}
                href={`tel:${PERSONAL_INFO.phone}`}
              />
              <ContactInfoItem
                icon={<MapPin size={18} />}
                label={t.contact_location}
                value={
                  language === "tr"
                    ? PERSONAL_INFO.location
                    : PERSONAL_INFO.locationEN
                }
              />
            </div>

            {/* Social links */}
            <div className="flex items-center gap-3 pt-2">
              {[
                {
                  href: PERSONAL_INFO.github,
                  label: "GitHub",
                  icon: <Github size={18} />,
                },
                {
                  href: PERSONAL_INFO.linkedin,
                  label: "LinkedIn",
                  icon: <Linkedin size={18} />,
                },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 flex items-center justify-center rounded-lg border border-border text-text-muted hover:text-accent hover:border-accent/50 hover:shadow-accent-glow bg-card/50 transition-all duration-200"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* ── Contact form ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="bg-card border border-border rounded-xl p-6 sm:p-8">
              {/* Success state */}
              {formStatus === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center gap-4 py-10 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center">
                    <CheckCircle2 size={32} className="text-green-400" />
                  </div>
                  <p className="text-text-primary font-medium">{t.contact_form_success}</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                  <Input
                    id="name"
                    name="name"
                    label={t.contact_form_name}
                    placeholder={t.contact_form_name_placeholder}
                    value={formData.name}
                    onChange={handleChange}
                    error={errors.name}
                    autoComplete="name"
                  />

                  <Input
                    id="email"
                    name="email"
                    type="email"
                    label={t.contact_form_email}
                    placeholder={t.contact_form_email_placeholder}
                    value={formData.email}
                    onChange={handleChange}
                    error={errors.email}
                    autoComplete="email"
                  />

                  <Textarea
                    id="message"
                    name="message"
                    label={t.contact_form_message}
                    placeholder={t.contact_form_message_placeholder}
                    value={formData.message}
                    onChange={handleChange}
                    error={errors.message}
                    rows={5}
                  />

                  {formStatus === "error" && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm"
                    >
                      <AlertCircle size={16} />
                      {t.contact_form_error}
                    </motion.div>
                  )}

                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    fullWidth
                    loading={formStatus === "loading"}
                    icon={<Send size={15} />}
                    iconPosition="right"
                  >
                    {formStatus === "loading"
                      ? t.contact_form_submitting
                      : t.contact_form_submit}
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
