"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";
import { ExternalLink, Eye } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";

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

type Category = "all" | "photography" | "video" | "design" | "smm";

interface PortfolioItem {
  id: number;
  title: string;
  category: Exclude<Category, "all">;
  image: string;
}

const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "Barok Mebel — Məhsul Fotoqrafiyası",
    category: "photography",
    image: "https://picsum.photos/400/300?random=1",
  },
  {
    id: 2,
    title: "Barok Mebel — Reklam Videosu",
    category: "video",
    image: "https://picsum.photos/400/300?random=2",
  },
  {
    id: 3,
    title: "Qarant Mebel — Sosial Media",
    category: "smm",
    image: "https://picsum.photos/400/300?random=3",
  },
  {
    id: 4,
    title: "Qarant Mebel — Məhsul Çəkilişi",
    category: "photography",
    image: "https://picsum.photos/400/300?random=4",
  },
  {
    id: 5,
    title: "Damla Mebel — Sosial Media",
    category: "smm",
    image: "https://picsum.photos/400/300?random=5",
  },
  {
    id: 6,
    title: "Damla Mebel — Tanıtım Videosu",
    category: "video",
    image: "https://picsum.photos/400/300?random=6",
  },
  {
    id: 7,
    title: "Barok Concept — Kreativ Kontent",
    category: "smm",
    image: "https://picsum.photos/400/300?random=7",
  },
  {
    id: 8,
    title: "Barok Concept — Fotoqrafiya",
    category: "photography",
    image: "https://picsum.photos/400/300?random=8",
  },
];

export default function PortfolioPage() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<Category>("all");

  const filters: { label: string; value: Category }[] = [
    { label: t.portfolio.all || "All", value: "all" },
    { label: t.portfolio.photo || "Photography", value: "photography" },
    { label: t.portfolio.video || "Video", value: "video" },
    { label: t.portfolio.design || "Design", value: "design" },
    { label: t.portfolio.smm || "SMM", value: "smm" },
  ];

  const filteredItems =
    activeFilter === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeFilter);

  return (
    <main className="min-h-screen bg-navy-900">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-gradient-to-br from-navy-800 to-navy-900">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-d-lg md:text-d-xl font-heading font-semibold text-paper mb-6">
              {t.portfolio.title || "Our Work"}
            </h1>
            <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto">
              {t.portfolio.description || "Explore our latest projects and creative endeavors across photography, video, design, and social media."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-12 md:py-16 bg-navy-900 border-b border-paper/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {filters.map((filter) => (
              <motion.button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 md:px-8 py-2 md:py-3 rounded-full font-medium transition-all duration-300 ${
                  activeFilter === filter.value
                    ? "bg-paper text-navy-900"
                    : "bg-paper/10 text-paper hover:bg-paper/20"
                }`}
              >
                {filter.label}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-24 md:py-32 bg-navy-900">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="columns-1 sm:columns-2 lg:columns-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  className="group relative mb-6 break-inside-avoid overflow-hidden rounded-xl bg-navy-700 border border-paper/10 cursor-pointer"
                >
                  {/* Image */}
                  <div className="relative aspect-video overflow-hidden bg-navy-700">
                    <motion.img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.4 }}
                    />

                    {/* Overlay */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/30 to-transparent flex flex-col items-center justify-center"
                    >
                      <motion.div
                        initial={{ y: 10, opacity: 0 }}
                        whileHover={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.3 }}
                        className="text-center"
                      >
                        <h3 className="text-xl md:text-2xl font-heading font-semibold text-paper mb-4">
                          {item.title}
                        </h3>
                        <motion.a
                          href="#"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className="inline-flex items-center gap-2 px-6 py-2 bg-paper text-navy-900 rounded-full font-medium hover:bg-paper/85 transition-colors duration-300"
                        >
                          <Eye size={18} />
                          {t.portfolio.viewProject || "View Project"}
                        </motion.a>
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Category Badge and Title */}
                  <div className="p-4 md:p-5 bg-navy-700">
                    <p className="text-xs md:text-sm font-semibold text-muted uppercase tracking-wider mb-2">
                      {item.category === "photography" && (t.portfolio.photo || "Photography")}
                      {item.category === "video" && (t.portfolio.video || "Video")}
                      {item.category === "design" && (t.portfolio.design || "Design")}
                      {item.category === "smm" && (t.portfolio.smm || "SMM")}
                    </p>
                    <h3 className="text-base md:text-lg font-heading font-semibold text-paper">
                      {item.title}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty State */}
          {filteredItems.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="text-muted text-lg">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </main>
  );
}
