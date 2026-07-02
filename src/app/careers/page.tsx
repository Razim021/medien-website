"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  Briefcase,
  CheckCircle,
  FileText,
  Send,
  Sparkles,
  Upload,
  UserRound,
} from "lucide-react";

const PHONE_PREFIXES = ["10", "50", "51", "55", "60", "70", "77", "99"];
const ACCEPTED_CV_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
const MAX_CV_SIZE = 5 * 1024 * 1024;

interface CareersFormState {
  name: string;
  surname: string;
  email: string;
  phonePrefix: string;
  phoneNumber: string;
  role: string;
  description: string;
  cv: File | null;
}

interface CareersFormErrors {
  name?: string;
  surname?: string;
  email?: string;
  phoneNumber?: string;
  role?: string;
  description?: string;
  cv?: string;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function CareersPage() {
  const { t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [formState, setFormState] = useState<CareersFormState>({
    name: "",
    surname: "",
    email: "",
    phonePrefix: "50",
    phoneNumber: "",
    role: "",
    description: "",
    cv: null,
  });
  const [errors, setErrors] = useState<CareersFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validateForm = () => {
    const newErrors: CareersFormErrors = {};
    const cleanPhone = formState.phoneNumber.replace(/\D/g, "");

    if (!formState.name.trim()) {
      newErrors.name = t.careers.form.errors.nameRequired;
    }

    if (!formState.surname.trim()) {
      newErrors.surname = t.careers.form.errors.surnameRequired;
    }

    if (!formState.email.trim()) {
      newErrors.email = t.careers.form.errors.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      newErrors.email = t.careers.form.errors.emailInvalid;
    }

    if (!cleanPhone) {
      newErrors.phoneNumber = t.careers.form.errors.phoneRequired;
    } else if (cleanPhone.length !== 7) {
      newErrors.phoneNumber = t.careers.form.errors.phoneInvalid;
    }

    if (!formState.role) {
      newErrors.role = t.careers.form.errors.roleRequired;
    }

    if (!formState.description.trim()) {
      newErrors.description = t.careers.form.errors.descriptionRequired;
    } else if (formState.description.trim().length < 20) {
      newErrors.description = t.careers.form.errors.descriptionTooShort;
    }

    if (!formState.cv) {
      newErrors.cv = t.careers.form.errors.cvRequired;
    } else if (!ACCEPTED_CV_TYPES.includes(formState.cv.type)) {
      newErrors.cv = t.careers.form.errors.cvType;
    } else if (formState.cv.size > MAX_CV_SIZE) {
      newErrors.cv = t.careers.form.errors.cvSize;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    const nextValue =
      name === "phoneNumber" ? value.replace(/\D/g, "").slice(0, 7) : value;

    setFormState((prev) => ({
      ...prev,
      [name]: nextValue,
    }));

    if (errors[name as keyof CareersFormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleCvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;

    setFormState((prev) => ({
      ...prev,
      cv: file,
    }));

    if (errors.cv) {
      setErrors((prev) => ({
        ...prev,
        cv: undefined,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    const formData = new FormData();
    formData.append("name", formState.name);
    formData.append("surname", formState.surname);
    formData.append("email", formState.email);
    formData.append("phonePrefix", formState.phonePrefix);
    formData.append("phoneNumber", formState.phoneNumber);
    formData.append("role", formState.role);
    formData.append("description", formState.description);
    if (formState.cv) {
      formData.append("cv", formState.cv);
    }

    try {
      const response = await fetch("/api/careers", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Application could not be submitted.");
      }

      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({
        name: "",
        surname: "",
        email: "",
        phonePrefix: "50",
        phoneNumber: "",
        role: "",
        description: "",
        cv: null,
      });

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    } catch (error) {
      setIsSubmitting(false);
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Application could not be submitted right now."
      );
    }
  };

  return (
    <main className="min-h-screen bg-navy-900">
      <section className="relative overflow-hidden bg-navy-900 pt-32 pb-24 md:pb-32 px-4 sm:px-6 lg:px-8">
        <div className="relative z-10 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 bg-paper/5 px-4 py-2 rounded-full mb-8 border border-paper/10">
              <Sparkles className="w-4 h-4 text-paper" />
              <span className="text-sm font-semibold text-paper">
                {t.careers.subtitle}
              </span>
            </div>
            <h1 className="text-d-lg md:text-d-xl font-heading font-semibold text-paper mb-6 leading-tight">
              {t.careers.heroPrefix}{" "}
              <span className="text-muted">{t.careers.heroHighlight}</span>
            </h1>
            <p className="text-xl text-muted max-w-2xl">
              {t.careers.description}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-navy-800">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 items-start">
          <motion.aside
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-6"
          >
            <motion.div variants={itemVariants} className="bg-navy-700/60 border border-paper/10 rounded-2xl p-8">
              <div className="w-12 h-12 rounded-lg bg-paper/10 flex items-center justify-center mb-6">
                <Briefcase className="w-6 h-6 text-paper" />
              </div>
              <h2 className="text-d-md md:text-d-lg font-heading font-semibold text-paper mb-4">
                {t.careers.introTitle}
              </h2>
              <p className="text-muted leading-relaxed">
                {t.careers.introDescription}
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-navy-900 border border-paper/10 text-paper rounded-2xl p-8">
              <h3 className="text-xl font-heading font-semibold mb-5">{t.careers.detailsTitle}</h3>
              <div className="space-y-4">
                {t.careers.details.map((detail) => (
                  <div key={detail} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-paper flex-shrink-0 mt-0.5" />
                    <p className="text-muted">{detail}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.aside>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="bg-navy-700/60 border border-paper/10 rounded-2xl p-6 sm:p-8"
          >
            <motion.div variants={itemVariants} className="mb-8">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-paper/10 flex items-center justify-center">
                  <UserRound className="w-5 h-5 text-paper" />
                </div>
                <h2 className="text-d-md md:text-d-lg font-heading font-semibold text-paper">
                  {t.careers.formHeading}
                </h2>
              </div>
              <p className="text-muted">{t.careers.formSubheading}</p>
            </motion.div>

            {isSuccess && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-emerald-400/10 border border-emerald-400/40 rounded-lg p-4 flex items-center gap-3 mb-6"
              >
                <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <div>
                  <p className="text-paper font-semibold">
                    {t.careers.successTitle}
                  </p>
                  <p className="text-muted text-sm">
                    {t.careers.successSubtitle}
                  </p>
                </div>
              </motion.div>
            )}

            {submitError && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-400/10 border border-red-400/40 rounded-lg p-4 text-red-400 font-medium mb-6"
              >
                {submitError}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <motion.div variants={itemVariants}>
                  <label htmlFor="name" className="block text-sm font-medium text-paper mb-2">
                    {t.careers.form.name}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleInputChange}
                    placeholder={t.careers.form.namePlaceholder}
                    className={`w-full px-4 py-3 bg-navy-800 border rounded-lg focus:outline-none focus:ring-1 transition-colors text-paper placeholder:text-muted ${
                      errors.name ? "border-red-400/50 focus:border-red-400 focus:ring-red-400/20" : "border-paper/15 focus:border-paper/40 focus:ring-paper/20"
                    }`}
                  />
                  {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label htmlFor="surname" className="block text-sm font-medium text-paper mb-2">
                    {t.careers.form.surname}
                  </label>
                  <input
                    type="text"
                    id="surname"
                    name="surname"
                    value={formState.surname}
                    onChange={handleInputChange}
                    placeholder={t.careers.form.surnamePlaceholder}
                    className={`w-full px-4 py-3 bg-navy-800 border rounded-lg focus:outline-none focus:ring-1 transition-colors text-paper placeholder:text-muted ${
                      errors.surname ? "border-red-400/50 focus:border-red-400 focus:ring-red-400/20" : "border-paper/15 focus:border-paper/40 focus:ring-paper/20"
                    }`}
                  />
                  {errors.surname && <p className="text-red-400 text-sm mt-1">{errors.surname}</p>}
                </motion.div>
              </div>

              <motion.div variants={itemVariants}>
                <label htmlFor="email" className="block text-sm font-medium text-paper mb-2">
                  {t.careers.form.email}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formState.email}
                  onChange={handleInputChange}
                  placeholder={t.careers.form.emailPlaceholder}
                  className={`w-full px-4 py-3 bg-navy-800 border rounded-lg focus:outline-none focus:ring-1 transition-colors text-paper placeholder:text-muted ${
                    errors.email ? "border-red-400/50 focus:border-red-400 focus:ring-red-400/20" : "border-paper/15 focus:border-paper/40 focus:ring-paper/20"
                  }`}
                />
                {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
              </motion.div>

              <motion.div variants={itemVariants}>
                <label htmlFor="phoneNumber" className="block text-sm font-medium text-paper mb-2">
                  {t.careers.form.phone}
                </label>
                <div className="grid grid-cols-[82px_92px_1fr] gap-3">
                  <div className="px-4 py-3 bg-navy-800 border border-paper/15 rounded-lg text-paper font-semibold flex items-center justify-center">
                    +994
                  </div>
                  <select
                    id="phonePrefix"
                    name="phonePrefix"
                    aria-label={t.careers.form.prefix}
                    value={formState.phonePrefix}
                    onChange={handleInputChange}
                    className="w-full px-3 py-3 bg-navy-800 border border-paper/15 rounded-lg focus:outline-none focus:border-paper/40 focus:ring-1 focus:ring-paper/20 transition-colors text-paper"
                  >
                    {PHONE_PREFIXES.map((prefix) => (
                      <option key={prefix} value={prefix} className="bg-navy-900 text-paper">
                        {prefix}
                      </option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    id="phoneNumber"
                    name="phoneNumber"
                    value={formState.phoneNumber}
                    onChange={handleInputChange}
                    placeholder={t.careers.form.phonePlaceholder}
                    className={`w-full px-4 py-3 bg-navy-800 border rounded-lg focus:outline-none focus:ring-1 transition-colors text-paper placeholder:text-muted ${
                      errors.phoneNumber ? "border-red-400/50 focus:border-red-400 focus:ring-red-400/20" : "border-paper/15 focus:border-paper/40 focus:ring-paper/20"
                    }`}
                  />
                </div>
                {errors.phoneNumber && <p className="text-red-400 text-sm mt-1">{errors.phoneNumber}</p>}
              </motion.div>

              <motion.div variants={itemVariants}>
                <label htmlFor="role" className="block text-sm font-medium text-paper mb-2">
                  {t.careers.form.role}
                </label>
                <select
                  id="role"
                  name="role"
                  value={formState.role}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 bg-navy-800 border rounded-lg focus:outline-none focus:ring-1 transition-colors text-paper ${
                    errors.role ? "border-red-400/50 focus:border-red-400 focus:ring-red-400/20" : "border-paper/15 focus:border-paper/40 focus:ring-paper/20"
                  }`}
                >
                  <option value="" className="bg-navy-900 text-paper">{t.careers.form.selectRole}</option>
                  {t.careers.form.roles.map((role) => (
                    <option key={role} value={role} className="bg-navy-900 text-paper">
                      {role}
                    </option>
                  ))}
                </select>
                {errors.role && <p className="text-red-400 text-sm mt-1">{errors.role}</p>}
              </motion.div>

              <motion.div variants={itemVariants}>
                <label htmlFor="description" className="block text-sm font-medium text-paper mb-2">
                  {t.careers.form.description}
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formState.description}
                  onChange={handleInputChange}
                  placeholder={t.careers.form.descriptionPlaceholder}
                  rows={5}
                  className={`w-full px-4 py-3 bg-navy-800 border rounded-lg focus:outline-none focus:ring-1 transition-colors text-paper placeholder:text-muted resize-none ${
                    errors.description ? "border-red-400/50 focus:border-red-400 focus:ring-red-400/20" : "border-paper/15 focus:border-paper/40 focus:ring-paper/20"
                  }`}
                />
                {errors.description && <p className="text-red-400 text-sm mt-1">{errors.description}</p>}
              </motion.div>

              <motion.div variants={itemVariants}>
                <span className="block text-sm font-medium text-paper mb-2">
                  {t.careers.form.cv}
                </span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleCvChange}
                  className="sr-only"
                  id="cv"
                />
                <label
                  htmlFor="cv"
                  className={`flex flex-col sm:flex-row sm:items-center gap-4 p-4 bg-navy-800 border rounded-lg cursor-pointer hover:border-paper/40 transition-colors ${
                    errors.cv ? "border-red-400/50" : "border-paper/15"
                  }`}
                >
                  <div className="w-11 h-11 rounded-lg bg-paper/10 flex items-center justify-center flex-shrink-0">
                    {formState.cv ? (
                      <FileText className="w-5 h-5 text-paper" />
                    ) : (
                      <Upload className="w-5 h-5 text-paper" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-paper truncate">
                      {formState.cv ? formState.cv.name : t.careers.form.cvButton}
                    </p>
                    <p className="text-sm text-muted">{t.careers.form.cvHelp}</p>
                  </div>
                </label>
                {errors.cv && <p className="text-red-400 text-sm mt-1">{errors.cv}</p>}
              </motion.div>

              <motion.div variants={itemVariants}>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-6 py-3 bg-paper text-navy-900 hover:bg-paper/85 font-semibold rounded-full flex items-center justify-center gap-2 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-navy-900/30 border-t-navy-900 rounded-full animate-spin"></div>
                      <span>{t.careers.form.sending}</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>{t.careers.form.send}</span>
                    </>
                  )}
                </button>
              </motion.div>
            </form>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
