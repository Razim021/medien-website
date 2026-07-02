"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  Send,
  MapPin,
  Mail,
  CheckCircle,
  MessageCircle,
} from "lucide-react";

const PHONE_PREFIXES = ["10", "50", "51", "55", "60", "70", "77", "99"];

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.83a8.16 8.16 0 004.77 1.52V6.91a4.85 4.85 0 01-1-.22z"/>
  </svg>
);

interface FormState {
  name: string;
  email: string;
  phonePrefix: string;
  phoneNumber: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
}

export default function ContactPage() {
  const { t } = useLanguage();
  const [formState, setFormState] = useState<FormState>({
    name: "",
    email: "",
    phonePrefix: "50",
    phoneNumber: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    const cleanPhone = formState.phoneNumber.replace(/\D/g, "");

    if (!formState.name.trim()) {
      newErrors.name = t.contact.form.errors.nameRequired;
    }

    if (!formState.email.trim()) {
      newErrors.email = t.contact.form.errors.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      newErrors.email = t.contact.form.errors.emailInvalid;
    }

    if (!cleanPhone) {
      newErrors.phone = t.contact.form.errors.phoneRequired;
    } else if (cleanPhone.length !== 7) {
      newErrors.phone = t.contact.form.errors.phoneInvalid;
    }

    if (!formState.service) {
      newErrors.service = t.contact.form.errors.serviceRequired;
    }

    if (!formState.message.trim()) {
      newErrors.message = t.contact.form.errors.messageRequired;
    } else if (formState.message.trim().length < 10) {
      newErrors.message = t.contact.form.errors.messageTooShort;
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
    const errorKey = name === "phoneNumber" || name === "phonePrefix" ? "phone" : name;
    if (errors[errorKey as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [errorKey]: undefined,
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

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formState,
          phone: `+994 ${formState.phonePrefix} ${formState.phoneNumber}`,
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Message could not be sent.");
      }

      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({
        name: "",
        email: "",
        phonePrefix: "50",
        phoneNumber: "",
        service: "",
        message: "",
      });

      // Reset success message after 5 seconds
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    } catch (error) {
      setIsSubmitting(false);
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Message could not be sent right now."
      );
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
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

  return (
    <main className="min-h-screen bg-navy-900">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 md:pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-navy-900">
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-d-lg md:text-d-xl font-heading font-semibold text-paper mb-6">
              {t.contact.heroPrefix} <span className="text-muted">{t.contact.heroHighlight}</span>
            </h1>
            <p className="text-xl text-muted max-w-2xl mx-auto">
              {t.contact.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-navy-800">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-d-md md:text-d-lg font-heading font-semibold text-paper mb-2">
                {t.contact.formHeading}
              </h2>
              <p className="text-muted">
                {t.contact.formSubheading}
              </p>
            </div>

            {isSuccess && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-emerald-400/10 border border-emerald-400/40 rounded-lg p-4 flex items-center gap-3"
              >
                <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <div>
                  <p className="text-emerald-400 font-medium">
                    {t.contact.successTitle}
                  </p>
                  <p className="text-emerald-400/80 text-sm">
                    {t.contact.successSubtitle}
                  </p>
                </div>
              </motion.div>
            )}

            {submitError && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-400/10 border border-red-400/40 rounded-lg p-4 text-red-400 font-medium"
              >
                {submitError}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name Field */}
              <motion.div variants={itemVariants}>
                <label htmlFor="name" className="block text-sm font-medium text-paper mb-2">
                  {t.contact.form.name}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formState.name}
                  onChange={handleInputChange}
                  placeholder={t.contact.form.namePlaceholder}
                  className={`w-full px-4 py-3 bg-navy-800 border rounded-lg focus:outline-none focus:ring-1 transition-all duration-300 text-paper placeholder:text-muted ${
                    errors.name
                      ? "border-red-400/50 focus:border-red-400 focus:ring-red-400/20"
                      : "border-paper/15 focus:border-paper/40 focus:ring-paper/20"
                  }`}
                />
                {errors.name && (
                  <p className="text-red-400 text-sm mt-1">{errors.name}</p>
                )}
              </motion.div>

              {/* Email Field */}
              <motion.div variants={itemVariants}>
                <label htmlFor="email" className="block text-sm font-medium text-paper mb-2">
                  {t.contact.form.email}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formState.email}
                  onChange={handleInputChange}
                  placeholder={t.contact.form.emailPlaceholder}
                  className={`w-full px-4 py-3 bg-navy-800 border rounded-lg focus:outline-none focus:ring-1 transition-all duration-300 text-paper placeholder:text-muted ${
                    errors.email
                      ? "border-red-400/50 focus:border-red-400 focus:ring-red-400/20"
                      : "border-paper/15 focus:border-paper/40 focus:ring-paper/20"
                  }`}
                />
                {errors.email && (
                  <p className="text-red-400 text-sm mt-1">{errors.email}</p>
                )}
              </motion.div>

              {/* Phone Field */}
              <motion.div variants={itemVariants}>
                <label htmlFor="phoneNumber" className="block text-sm font-medium text-paper mb-2">
                  {t.contact.form.phone}
                </label>
                <div className="grid grid-cols-[82px_92px_1fr] gap-3">
                  <div className="px-4 py-3 bg-navy-800 border border-paper/15 rounded-lg text-paper font-semibold flex items-center justify-center">
                    +994
                  </div>
                  <select
                    id="phonePrefix"
                    name="phonePrefix"
                    aria-label={t.contact.form.prefix}
                    value={formState.phonePrefix}
                    onChange={handleInputChange}
                    className="w-full px-3 py-3 bg-navy-800 border border-paper/15 rounded-lg focus:outline-none focus:border-paper/40 focus:ring-1 focus:ring-paper/20 transition-all duration-300 text-paper"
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
                    placeholder={t.contact.form.phonePlaceholder}
                    className={`w-full px-4 py-3 bg-navy-800 border rounded-lg focus:outline-none focus:ring-1 transition-all duration-300 text-paper placeholder:text-muted ${
                      errors.phone
                        ? "border-red-400/50 focus:border-red-400 focus:ring-red-400/20"
                        : "border-paper/15 focus:border-paper/40 focus:ring-paper/20"
                    }`}
                  />
                </div>
                {errors.phone && (
                  <p className="text-red-400 text-sm mt-1">{errors.phone}</p>
                )}
              </motion.div>

              {/* Service Dropdown */}
              <motion.div variants={itemVariants}>
                <label htmlFor="service" className="block text-sm font-medium text-paper mb-2">
                  {t.contact.form.service}
                </label>
                <select
                  id="service"
                  name="service"
                  value={formState.service}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 bg-navy-800 border rounded-lg focus:outline-none focus:ring-1 transition-all duration-300 text-paper placeholder:text-muted ${
                    errors.service
                      ? "border-red-400/50 focus:border-red-400 focus:ring-red-400/20"
                      : "border-paper/15 focus:border-paper/40 focus:ring-paper/20"
                  }`}
                >
                  <option value="" className="bg-navy-900 text-paper">
                    {t.contact.form.selectService}
                  </option>
                  {t.contact.form.services.map((service) => (
                    <option key={service} value={service} className="bg-navy-900 text-paper">
                      {service}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p className="text-red-400 text-sm mt-1">{errors.service}</p>
                )}
              </motion.div>

              {/* Message Field */}
              <motion.div variants={itemVariants}>
                <label htmlFor="message" className="block text-sm font-medium text-paper mb-2">
                  {t.contact.form.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formState.message}
                  onChange={handleInputChange}
                  placeholder={t.contact.form.messagePlaceholder}
                  rows={5}
                  className={`w-full px-4 py-3 bg-navy-800 border rounded-lg focus:outline-none focus:ring-1 transition-all duration-300 text-paper placeholder:text-muted resize-none ${
                    errors.message
                      ? "border-red-400/50 focus:border-red-400 focus:ring-red-400/20"
                      : "border-paper/15 focus:border-paper/40 focus:ring-paper/20"
                  }`}
                />
                {errors.message && (
                  <p className="text-red-400 text-sm mt-1">{errors.message}</p>
                )}
              </motion.div>

              {/* Submit Button */}
              <motion.div variants={itemVariants}>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-6 py-3 bg-paper text-navy-900 hover:bg-paper/85 font-semibold rounded-full flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-navy-900/30 border-t-navy-900 rounded-full animate-spin"></div>
                      <span>{t.contact.form.sending}</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>{t.contact.form.send}</span>
                    </>
                  )}
                </button>
              </motion.div>
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Contact Info Cards */}
            <div className="space-y-4">
              {/* Address Card */}
              <motion.div
                variants={itemVariants}
                className="bg-navy-700/60 border border-paper/10 rounded-2xl p-6 hover:border-paper/30 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-paper/10 p-3 rounded-lg flex-shrink-0">
                    <MapPin className="w-6 h-6 text-paper" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-paper mb-1">
                      {t.contact.info.addressLabel}
                    </h3>
                    <p className="text-muted">
                      {t.contact.info.address}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Email Card */}
              <motion.div
                variants={itemVariants}
                className="bg-navy-700/60 border border-paper/10 rounded-2xl p-6 hover:border-paper/30 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-paper/10 p-3 rounded-lg flex-shrink-0">
                    <Mail className="w-6 h-6 text-paper" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-paper mb-1">
                      {t.contact.info.emailLabel}
                    </h3>
                    <a
                      href="mailto:info@medienagency.com"
                      className="text-muted hover:text-paper transition-colors"
                    >
                      info@medienagency.com
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* Phone Card */}
              <motion.div
                variants={itemVariants}
                className="bg-navy-700/60 border border-paper/10 rounded-2xl p-6 hover:border-paper/30 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-paper/10 p-3 rounded-lg flex-shrink-0">
                    <MessageCircle className="w-6 h-6 text-paper" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-paper mb-1">
                      {t.contact.info.whatsappLabel}
                    </h3>
                    <a
                      href="https://wa.me/994501234567"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted hover:text-paper transition-colors"
                    >
                      {t.contact.info.whatsappLink}
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Social Media Links */}
            <motion.div variants={itemVariants}>
              <h3 className="text-lg font-semibold text-paper mb-4">
                {t.contact.followUs}
              </h3>
              <div className="flex gap-4">
                <a
                  href="https://www.instagram.com/medienagency/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-navy-700/60 border border-paper/10 rounded-lg p-3 text-muted hover:text-paper hover:border-paper/30 transition-all duration-300"
                  aria-label="Instagram"
                >
                  <InstagramIcon />
                </a>
                <a
                  href="https://www.tiktok.com/@medienmediaagency"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-navy-700/60 border border-paper/10 rounded-lg p-3 text-muted hover:text-paper hover:border-paper/30 transition-all duration-300"
                  aria-label="TikTok"
                >
                  <TikTokIcon />
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61587463326956"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-navy-700/60 border border-paper/10 rounded-lg p-3 text-muted hover:text-paper hover:border-paper/30 transition-all duration-300"
                  aria-label="Facebook"
                >
                  <FacebookIcon />
                </a>
              </div>
            </motion.div>

            {/* Google Maps Placeholder */}
            <motion.div
              variants={itemVariants}
              className="relative overflow-hidden rounded-lg border border-paper/10"
            >
              <iframe
                src="https://www.google.com/maps?q=Yusif%20bey%20Ibrahimli%2016%2C%20Baku%2C%20Azerbaijan&output=embed"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
