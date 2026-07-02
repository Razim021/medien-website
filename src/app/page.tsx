"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Camera, Video, Share2, Scissors, Palette, BarChart3, ArrowRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { useHeroIntro } from "@/components/HeroIntroProvider";
import Logo from "@/components/Logo";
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
    image: "https://picsum.photos/seed/barok1/600/800",
  },
  {
    id: 2,
    title: "Qarant Mebel",
    category: "Photography",
    image: "https://picsum.photos/seed/qarant1/600/500",
  },
  {
    id: 3,
    title: "Damla Mebel",
    category: "Social Media",
    image: "https://picsum.photos/seed/damla1/600/700",
  },
  {
    id: 4,
    title: "Barok Concept",
    category: "Video Production",
    image: "https://picsum.photos/seed/barokconcept1/600/600",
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

const EASE = [0.16, 1, 0.3, 1] as const;

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
}

const AnimatedCounter = ({ target, suffix = "" }: AnimatedCounterProps) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!isInView) return;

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
  }, [isInView, target]);

  return (
    <span ref={ref}>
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

function Hero() {
  const { t } = useLanguage();
  const { phase, markDone } = useHeroIntro();
  const isPlaying = phase === "playing";
  const introActive = phase !== "done";
  const [isDesktop, setIsDesktop] = useState(true);
  const [triangleFading, setTriangleFading] = useState(false);

  useEffect(() => {
    setIsDesktop(window.matchMedia("(min-width: 768px)").matches);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;

    const beatDelay = isDesktop ? 2400 : 1900;
    if (isDesktop) {
      const timer = setTimeout(markDone, beatDelay);
      return () => clearTimeout(timer);
    }

    const fadeTimer = setTimeout(() => setTriangleFading(true), beatDelay);
    const doneTimer = setTimeout(markDone, beatDelay + 500);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [isPlaying, isDesktop, markDone]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-navy-800 via-navy-900 to-navy-900" />

      <div className="container mx-auto px-4 md:px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
          <div className="text-left">
            {/* Badge */}
            <motion.div
              className="inline-flex items-center gap-2 bg-paper/5 px-4 py-2 rounded-full mb-8 border border-paper/10"
              initial={introActive ? { opacity: 0, scale: 0.8 } : false}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: introActive ? 1.0 : 0 }}
            >
              <span className="w-2 h-2 bg-paper rounded-full" />
              <span className="text-sm font-semibold text-paper">{t.hero?.badge || "Creative Agency"}</span>
            </motion.div>

            {/* Headline: mask-reveal two lines */}
            <h1 className="mb-6">
              <span className="block overflow-hidden">
                <motion.span
                  className="block text-d-xl md:text-d-2xl font-heading font-semibold leading-[1.05] text-paper"
                  initial={introActive ? { y: "110%" } : false}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.7, ease: EASE }}
                >
                  {t.hero?.title || "Transform Your Vision"}
                </motion.span>
              </span>
              <span className="block overflow-hidden mt-2">
                <motion.span
                  className="block text-d-md md:text-d-lg font-heading font-semibold leading-[1.1] text-muted"
                  initial={introActive ? { y: "110%" } : false}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.7, delay: 0.13, ease: EASE }}
                >
                  {t.hero?.highlight || "Into Reality"}
                </motion.span>
              </span>
            </h1>

            <motion.p
              className="text-lg md:text-xl text-muted mb-8 max-w-xl"
              initial={introActive ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: introActive ? 0.95 : 0 }}
            >
              {t.hero?.subtitle || "Award-winning media production and creative services for brands that demand excellence"}
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={introActive ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: introActive ? 1.05 : 0 }}
            >
              <Link
                href="/contact"
                className="group flex items-center justify-center gap-2 rounded-full bg-paper px-8 py-4 font-semibold text-navy-900 transition-colors hover:bg-paper/85"
              >
                {t.hero?.ctaStart || "Start Your Project"}
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="#portfolio"
                className="inline-flex items-center justify-center rounded-full border border-paper/30 px-8 py-4 font-semibold text-paper transition-colors hover:bg-paper/10"
              >
                {t.hero?.ctaPortfolio || "View Our Work"}
              </Link>
            </motion.div>
          </div>

          {/* Triangle mark — migrates into the navbar after the intro beat on desktop, simply fades on mobile */}
          <div className="relative order-first md:order-last flex items-center justify-center h-32 md:h-64">
            {introActive && (
              <motion.div
                layoutId={isDesktop ? "brand-mark" : undefined}
                initial={{ opacity: 0, scale: 0.3 }}
                animate={
                  triangleFading
                    ? { opacity: 0, scale: 0.5 }
                    : { opacity: 1, scale: 1 }
                }
                transition={
                  triangleFading
                    ? { duration: 0.5, ease: EASE }
                    : { duration: 0.9, ease: EASE }
                }
              >
                <Logo size={isDesktop ? 160 : 80} />
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { t } = useLanguage();
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  return (
    <main className="w-full bg-navy-900">
      <Hero />

      {/* Services Section */}
      <section className="py-24 md:py-32 bg-navy-800">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            title={t.services?.title || "Our Services"}
            subtitle={t.services?.subtitle || "Comprehensive media solutions tailored to your brand"}
          />

          <motion.div
            className="grid grid-cols-1 gap-6 mt-12 md:grid-cols-3 md:auto-rows-fr"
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
                  className="group min-h-96 h-full overflow-hidden rounded-2xl border border-paper/10 bg-navy-700/60 p-8 flex flex-col gap-4 transition-all hover:border-paper/30"
                >
                  <div className="inline-flex w-fit rounded-lg bg-paper/10 p-3 transition-colors duration-300 group-hover:bg-paper/20">
                    <IconComponent className="h-8 w-8 text-paper" />
                  </div>
                  <div>
                    <h3 className="text-d-sm font-heading font-semibold text-paper mb-3">
                      {(t.services as any)?.[service.key]?.title || service.key}
                    </h3>
                    <p className="text-muted leading-relaxed">
                      {(t.services as any)?.[service.key]?.description || ""}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 md:py-32 bg-navy-900 relative overflow-hidden">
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
                className="text-center"
              >
                <div className="text-d-xl md:text-d-2xl font-heading font-semibold mb-2 text-paper">
                  <AnimatedCounter
                    target={parseInt(stat.number)}
                    suffix={stat.number.includes("+") ? "+" : stat.number.includes("%") ? "%" : ""}
                  />
                </div>
                <p className="text-muted">
                  {(t.stats as any)?.[stat.label] || stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 md:py-32 bg-navy-800 scroll-mt-24">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            title={t.portfolio?.title || "Featured Portfolio"}
            subtitle={t.portfolio?.subtitle || "Showcase of our latest and greatest projects"}
          />

          <motion.div
            className="columns-1 sm:columns-2 gap-6 mt-12 [column-fill:_balance]"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {portfolioItems.map((item) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className="group relative mb-6 break-inside-avoid overflow-hidden rounded-xl bg-navy-700 cursor-pointer"
              >
                <motion.img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-auto object-cover"
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.4 }}
                />

                {/* Overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/30 to-transparent flex flex-col justify-end p-6"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-xl font-heading font-semibold text-paper mb-1">
                    {item.title}
                  </h3>
                  <p className="text-muted text-sm">{item.category}</p>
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
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-full bg-paper px-8 py-4 font-semibold text-navy-900 hover:bg-paper/85 transition-colors"
            >
              {t.portfolio?.viewAll || "View All Projects"}
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 md:py-32 bg-navy-900">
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
              className="bg-navy-700/60 p-8 md:p-12 rounded-2xl border border-paper/10"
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
                    className="text-paper text-xl"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    ★
                  </motion.span>
                ))}
              </div>

              <p className="text-lg text-paper mb-8 italic">
                &quot;{(t.testimonials as any)?.[testimonials[activeTestimonial].content] || testimonials[activeTestimonial].content}&quot;
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={testimonials[activeTestimonial].image}
                  alt={testimonials[activeTestimonial].name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-paper">
                    {testimonials[activeTestimonial].name}
                  </p>
                  <p className="text-sm text-muted">
                    {testimonials[activeTestimonial].company}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Testimonial dots */}
            <div className="flex justify-center gap-3 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === activeTestimonial ? "bg-paper" : "bg-paper/20"
                  }`}
                  onClick={() => setActiveTestimonial(index)}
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
