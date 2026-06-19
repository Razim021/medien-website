"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Target, Zap } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";

const stats = [
  { number: 150, label: "projects", suffix: "+" },
  { number: 80, label: "clients", suffix: "+" },
  { number: 5, label: "years", suffix: "+" },
  { number: 12, label: "awards", suffix: "" },
];

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
}

const AnimatedCounter = ({ target, suffix = "" }: AnimatedCounterProps) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;
    const increment = target / 30;
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(Math.floor(current));
      }
    }, 50);

    return () => clearInterval(interval);
  }, [target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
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
    transition: { duration: 0.5 },
  },
};

const floatingVariants = {
  animate: {
    y: [0, -20, 0],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export default function About() {
  const { t } = useLanguage();

  return (
    <main className="w-full bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Animated gradient background */}
        <motion.div
          className="absolute inset-0 -z-10"
          initial={{ backgroundPosition: "0% 50%" }}
          animate={{ backgroundPosition: "100% 50%" }}
          transition={{ duration: 15, repeat: Infinity, repeatType: "reverse" }}
          style={{
            background: `linear-gradient(-45deg, #0B1426, #0078C8, #E4002B, #00B140)`,
            backgroundSize: "400% 400%",
            opacity: 0.05,
          }}
        />

        <div className="container mx-auto px-4 md:px-6 py-20">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Animated badge */}
            <motion.div
              className="inline-flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full mb-8 border border-brand-blue/20"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <motion.div
                className="w-2 h-2 bg-brand-red rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-sm font-semibold text-brand-blue">
                {t.about?.subtitle || "Who We Are"}
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold mb-6 text-navy-900 leading-tight"
            >
              {t.about?.title || "About Medien"}
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-gray-600 mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {t.about?.subtitle ||
                "Crafting exceptional media experiences that connect brands with their audiences"}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                className="mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-brand-blue text-sm font-medium uppercase tracking-widest">
                  {t.about?.storyLabel || "Our Story"}
                </span>
                <h2 className="text-3xl md:text-5xl font-bold text-navy-900 mt-3 mb-6">
                  {t.about?.title || "About Medien"}
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  {t.about?.description ||
                    "Medien Media Agency is a full-service media agency based in Baku, Azerbaijan."}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {t.about?.description2 ||
                    "Based at Yusif bey Ibrahimli 16, we work with brands of all sizes across all industries. Our team scales with your project — bringing in the right talent for every task. We are proud to have partnered with brands like Barok Mebel, Qarant Mebel, Damla Mebel, and Barok Concept."}
                </p>
              </motion.div>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-square">
                <motion.img
                  src="https://picsum.photos/seed/medien-about/600/600"
                  alt="About Medien"
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 0.3 }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              {/* Floating element */}
              <motion.div
                className="absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-r from-brand-blue to-brand-red rounded-full opacity-20 blur-3xl"
                animate={floatingVariants.animate}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission and Vision Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            title={t.about?.valuesTitle || "Our Values"}
            subtitle={t.about?.valuesSubtitle || "Mission & Vision"}
            light={true}
          />

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Mission Card */}
            <motion.div
              variants={itemVariants}
              className="bg-white p-8 md:p-10 rounded-2xl border border-gray-200 hover:border-brand-blue transition-all group hover:shadow-xl"
            >
              <motion.div
                className="w-16 h-16 bg-gradient-to-br from-brand-blue to-brand-red rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                whileHover={{ rotate: 10 }}
              >
                <Target className="w-8 h-8 text-white" />
              </motion.div>
              <h3 className="text-2xl font-bold text-navy-900 mb-4">
                {t.about?.mission || "Our Mission"}
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                {t.about?.missionText ||
                  "To empower brands across Azerbaijan and beyond with world-class media production and digital marketing solutions that drive growth and engagement."}
              </p>
            </motion.div>

            {/* Vision Card */}
            <motion.div
              variants={itemVariants}
              className="bg-white p-8 md:p-10 rounded-2xl border border-gray-200 hover:border-brand-red transition-all group hover:shadow-xl"
            >
              <motion.div
                className="w-16 h-16 bg-gradient-to-br from-brand-red to-brand-green rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                whileHover={{ rotate: 10 }}
              >
                <Zap className="w-8 h-8 text-white" />
              </motion.div>
              <h3 className="text-2xl font-bold text-navy-900 mb-4">
                {t.about?.vision || "Our Vision"}
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                {t.about?.visionText ||
                  "To be the leading creative media agency in the Caucasus region, known for innovation, quality, and measurable impact."}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-navy-900 to-brand-blue relative overflow-hidden">
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 bg-brand-red/10 rounded-full -mr-48 -mt-48"
          animate={{ x: [0, 30, 0], y: [0, 30, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />

        <motion.div
          className="absolute bottom-0 left-0 w-80 h-80 bg-brand-green/10 rounded-full -ml-40 -mb-40"
          animate={{ x: [0, -30, 0], y: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity, delay: 0.2 }}
        />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center text-white"
              >
                <motion.div className="text-5xl md:text-6xl font-bold mb-2">
                  <AnimatedCounter target={stat.number} suffix={stat.suffix} />
                </motion.div>
                <p className="text-blue-100 text-sm md:text-base">
                  {t.about?.stats?.[stat.label as keyof typeof t.about.stats] ||
                    stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </main>
  );
}
