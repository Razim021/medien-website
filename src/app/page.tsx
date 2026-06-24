"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Camera, Video, Share2, Scissors, Palette, BarChart3, ArrowRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import CTASection from "@/components/CTASection";
import SectionHeading from "@/components/SectionHeading";

const services = [
  { icon: Camera, key: "photo" },
  { icon: Video, key: "video" },
  { icon: Share2, key: "smm" },
  { icon: Scissors, key: "editing" },
  { icon: Palette, key: "design" },
  { icon: BarChart3, key: "strategy" },
];

const portfolioItems = [
  {
    id: 1,
    title: "Barok Mebel",
    category: "SMM & Video",
    image: "https://picsum.photos/seed/barok1/600/400",
  },
  {
    id: 2,
    title: "Qarant Mebel",
    category: "Photography",
    image: "https://picsum.photos/seed/qarant1/600/400",
  },
  {
    id: 3,
    title: "Damla Mebel",
    category: "Social Media",
    image: "https://picsum.photos/seed/damla1/600/400",
  },
  {
    id: 4,
    title: "Barok Concept",
    category: "Video Production",
    image: "https://picsum.photos/seed/barokconcept1/600/400",
  },
];

const testimonials = [
  {
    name: "Barok Mebel",
    company: "Mebel Brendı",
    content: "testimonial1",
    image: "https://picsum.photos/seed/testimonial1/100/100",
  },
  {
    name: "Qarant Mebel",
    company: "Mebel Brendı",
    content: "testimonial2",
    image: "https://picsum.photos/seed/testimonial2/100/100",
  },
  {
    name: "Barok Concept",
    company: "Konsept Mağaza",
    content: "testimonial3",
    image: "https://picsum.photos/seed/testimonial3/100/100",
  },
];

const stats = [
  { number: "4+", label: "partnerBrands" },
  { number: "3", label: "socialPlatforms" },
  { number: "6", label: "servicesOffered" },
  { number: "100%", label: "clientFocus" },
];

interface Testimonial {
  name: string;
  company: string;
  content: string;
  image: string;
}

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

export default function Home() {
  const { t } = useLanguage();
  const [activeTestimonial, setActiveTestimonial] = useState(0);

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
            className="text-center"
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
              <span className="text-sm font-semibold text-brand-blue">{t.hero?.badge || "Creative Agency"}</span>
            </motion.div>

            {/* Main heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mb-6"
            >
              <h1 className="text-5xl md:text-7xl font-bold mb-4 text-navy-900 leading-tight">
                {t.hero?.title || "Transform Your Vision"}
              </h1>
              <div className="flex min-h-16 items-center justify-center md:min-h-20">
                <span className="text-2xl md:text-4xl font-bold text-brand-red">
                  {t.hero?.highlight || "Into Reality"}
                </span>
              </div>
            </motion.div>

            <motion.p
              className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {t.hero?.subtitle || "Award-winning media production and creative services for brands that demand excellence"}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col md:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="/contact"
                  className="group flex items-center gap-2 rounded-lg bg-gradient-to-r from-brand-blue to-brand-red px-8 py-4 font-semibold text-white"
                >
                  {t.hero?.ctaStart || "Start Your Project"}
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="#portfolio"
                  className="inline-flex rounded-lg border-2 border-brand-blue px-8 py-4 font-semibold text-brand-blue transition-colors hover:bg-brand-blue hover:text-white"
                >
                  {t.hero?.ctaPortfolio || "View Our Work"}
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            title={t.services?.title || "Our Services"}
            subtitle={t.services?.subtitle || "Comprehensive media solutions tailored to your brand"}
            light={true}
          />

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="group rounded-xl border border-gray-200 bg-white p-8 transition-all hover:border-brand-blue hover:shadow-xl"
                >
                  <motion.div
                    className="mb-6 inline-flex rounded-lg bg-gradient-to-br from-brand-blue/10 to-brand-blue/5 p-3 transition-colors duration-300 group-hover:from-brand-blue/20 group-hover:to-brand-blue/10"
                    whileHover={{ rotate: 10 }}
                  >
                    <IconComponent className="h-8 w-8 text-brand-blue" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-navy-900 mb-3 transition-colors duration-300 group-hover:text-brand-blue">
                    {(t.services as any)?.[service.key]?.title || service.key}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {(t.services as any)?.[service.key]?.description || ""}
                  </p>
                </motion.div>
              );
            })}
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

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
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
                  <AnimatedCounter
                    target={parseInt(stat.number)}
                    suffix={stat.number.includes("+") ? "+" : stat.number.includes("%") ? "%" : ""}
                  />
                </motion.div>
                <p className="text-blue-100">
                  {(t.stats as any)?.[stat.label] || stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 md:py-32 bg-white scroll-mt-24">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            title={t.portfolio?.title || "Featured Portfolio"}
            subtitle={t.portfolio?.subtitle || "Showcase of our latest and greatest projects"}
          />

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mt-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {portfolioItems.slice(0, 4).map((item) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className="group relative overflow-hidden rounded-xl bg-gray-100 aspect-video md:aspect-square cursor-pointer"
              >
                <motion.img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                />

                {/* Overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent flex flex-col justify-end p-6"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-xl font-bold text-white mb-1">
                    {item.title}
                  </h3>
                  <p className="text-blue-200 text-sm">{item.category}</p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-brand-blue to-brand-red px-8 py-4 font-semibold text-white"
              >
                {t.portfolio?.viewAll || "View All Projects"}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            title={t.testimonials?.title || "What Clients Say"}
            subtitle={t.testimonials?.subtitle || "Trusted by leading brands across Azerbaijan"}
          />

          <motion.div
            className="max-w-2xl mx-auto mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="bg-white p-8 md:p-12 rounded-xl border border-gray-200 shadow-lg"
              key={activeTestimonial}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <motion.span
                    key={i}
                    className="text-brand-red text-xl"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    ★
                  </motion.span>
                ))}
              </div>

              <p className="text-lg text-gray-700 mb-8 italic">
                &quot;{(t.testimonials as any)?.[testimonials[activeTestimonial].content] || testimonials[activeTestimonial].content}&quot;
              </p>

              <div className="flex items-center gap-4">
                <motion.img
                  src={testimonials[activeTestimonial].image}
                  alt={testimonials[activeTestimonial].name}
                  className="w-12 h-12 rounded-full object-cover"
                  whileHover={{ scale: 1.1 }}
                />
                <div>
                  <p className="font-bold text-navy-900">
                    {testimonials[activeTestimonial].name}
                  </p>
                  <p className="text-sm text-gray-600">
                    {testimonials[activeTestimonial].company}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Testimonial dots */}
            <div className="flex justify-center gap-3 mt-8">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === activeTestimonial ? "bg-brand-red" : "bg-gray-300"
                  }`}
                  onClick={() => setActiveTestimonial(index)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </main>
  );
}
