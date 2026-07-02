"use client";

import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  const { t } = useLanguage();

  return (
    <section className="relative py-24 overflow-hidden bg-navy-800">
      <div className="absolute inset-0 bg-gradient-to-br from-paper/5 via-transparent to-transparent" />

      <div className="relative max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-d-lg md:text-d-xl font-heading font-semibold mb-6 text-paper">
            {t.cta.title}
          </h2>
          <p className="text-lg text-muted mb-10 max-w-2xl mx-auto">
            {t.cta.subtitle}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-paper hover:bg-paper/85 text-navy-900 font-medium rounded-full transition-all duration-300 hover:gap-4"
          >
            {t.cta.button}
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
