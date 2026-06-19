"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  subtitle: string;
  title: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeading({ subtitle, title, description, centered = true, light = false }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-16 ${centered ? "text-center" : ""}`}
    >
      <span className="text-brand-blue text-sm font-medium uppercase tracking-widest">
        {subtitle}
      </span>
      <h2 className={`text-3xl md:text-5xl font-heading font-bold mt-3 mb-4 ${light ? "text-navy-900" : "text-white"}`}>
        {title}
      </h2>
      {description && (
        <p className={`max-w-2xl ${centered ? "mx-auto" : ""} text-lg ${light ? "text-gray-600" : "text-gray-400"}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
