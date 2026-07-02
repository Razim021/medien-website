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
      <span className="text-muted text-sm font-medium uppercase tracking-widest">
        {subtitle}
      </span>
      <h2 className="text-d-lg md:text-d-xl font-heading font-semibold mt-3 mb-4 text-paper">
        {title}
      </h2>
      {description && (
        <p className={`max-w-2xl ${centered ? "mx-auto" : ""} text-lg text-muted`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
