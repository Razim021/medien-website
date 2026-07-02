"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import { motion } from "framer-motion";
import {
  Camera,
  Video,
  Share2,
  Scissors,
  Palette,
  BarChart3,
  MessageCircle,
  Lightbulb,
  Rocket,
  CheckCircle2,
} from "lucide-react";

const services = [
  { icon: Camera, key: "photo" },
  { icon: Video, key: "video" },
  { icon: Share2, key: "smm" },
  { icon: Scissors, key: "editing" },
  { icon: Palette, key: "design" },
  { icon: BarChart3, key: "strategy" },
];

const processSteps = [
  {
    step: 1,
    key: "discovery",
    icon: MessageCircle,
  },
  {
    step: 2,
    key: "strategy",
    icon: Lightbulb,
  },
  {
    step: 3,
    key: "production",
    icon: Rocket,
  },
  {
    step: 4,
    key: "delivery",
    icon: CheckCircle2,
  },
];

export default function ServicesPage() {
  const { t } = useLanguage();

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
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <main className="bg-navy-900">
      {/* Hero Section */}
      <section className="relative min-h-[500px] bg-gradient-to-br from-navy-800 via-navy-900 to-navy-900 overflow-hidden pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-paper/5 rounded-full blur-3xl -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-paper/5 rounded-full blur-3xl -ml-48 -mb-48"></div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-d-lg md:text-d-xl font-heading font-semibold text-paper mb-6 leading-tight">
              {t.services?.title || "Our Services"}
            </h1>
            <p className="text-xl text-muted max-w-2xl mx-auto">
              {t.services?.description || "Comprehensive creative solutions tailored to elevate your brand and engage your audience"}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-navy-900">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            title={(t.services as any)?.gridTitle || "Media Solutions"}
            subtitle={t.services?.subtitle || ""}
          />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 gap-6 mt-12 md:grid-cols-3 md:auto-rows-fr"
          >
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <motion.div
                  key={service.key}
                  variants={itemVariants}
                  className="group relative min-h-96 h-full overflow-hidden rounded-2xl border border-paper/10 bg-navy-700/60 p-8 flex flex-col gap-4 transition-all hover:border-paper/30"
                >
                  {/* Icon */}
                  <div className="inline-flex w-fit p-3 bg-paper/10 rounded-lg group-hover:bg-paper/20 transition-colors duration-300">
                    <IconComponent className="w-8 h-8 text-paper" />
                  </div>

                  <div>
                    {/* Title */}
                    <h3 className="text-d-sm font-heading font-semibold text-paper mb-3 break-words">
                      {(t.services as any)?.[service.key]?.title || service.key}
                    </h3>

                    {/* Description */}
                    <p className="text-muted leading-relaxed break-words">
                      {(t.services as any)?.[service.key]?.description || ""}
                    </p>

                    {/* Learn more link */}
                    <div className="flex items-center text-paper font-semibold group-hover:gap-2 transition-all duration-300">
                      <span>{t.services?.learnMore || "Learn More"}</span>
                      <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">
                        →
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-navy-800">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            title={t.services?.processTitle || "Our Process"}
            subtitle={t.services?.processSubtitle || ""}
          />

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mt-12"
          >
            {/* Desktop view */}
            <div className="hidden md:flex justify-between items-start relative">
              {/* Connecting line */}
              <div className="absolute top-12 left-0 right-0 h-1 bg-paper/10"></div>

              {/* Steps */}
              {processSteps.map((processStep, index) => {
                const IconComponent = processStep.icon;
                return (
                  <motion.div
                    key={processStep.key}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex flex-col items-center z-10 w-1/4 px-4"
                  >
                    {/* Step circle */}
                    <div className="relative mb-6">
                      <div className="w-24 h-24 bg-navy-700 border border-paper/10 rounded-full flex items-center justify-center transition-colors duration-300 hover:border-paper/30">
                        <IconComponent className="w-10 h-10 text-paper" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-paper border-4 border-navy-800 rounded-full flex items-center justify-center font-bold text-navy-900 text-sm">
                        {processStep.step}
                      </div>
                    </div>

                    {/* Step title */}
                    <h4 className="text-lg font-heading font-semibold text-paper text-center mb-2">
                      {(t.services as any)?.[`${processStep.key}Title`] ||
                        processStep.key.charAt(0).toUpperCase() + processStep.key.slice(1)}
                    </h4>

                    {/* Step description */}
                    <p className="text-muted text-center text-sm">
                      {(t.services as any)?.[`${processStep.key}Description`] || ""}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Mobile view */}
            <div className="md:hidden space-y-8">
              {processSteps.map((processStep, index) => {
                const IconComponent = processStep.icon;
                return (
                  <motion.div
                    key={processStep.key}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    {/* Step circle */}
                    <div className="relative flex-shrink-0">
                      <div className="w-16 h-16 bg-navy-700 border border-paper/10 rounded-full flex items-center justify-center">
                        <IconComponent className="w-8 h-8 text-paper" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-paper border-2 border-navy-800 rounded-full flex items-center justify-center font-bold text-navy-900 text-xs">
                        {processStep.step}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 pt-1">
                      <h4 className="text-lg font-heading font-semibold text-paper mb-2">
                        {(t.services as any)?.[`${processStep.key}Title`] ||
                          processStep.key.charAt(0).toUpperCase() + processStep.key.slice(1)}
                      </h4>
                      <p className="text-muted text-sm">
                        {(t.services as any)?.[`${processStep.key}Description`] || ""}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </main>
  );
}
