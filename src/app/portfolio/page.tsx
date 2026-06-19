"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";
import { ExternalLink, Eye } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";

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
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-navy-900 to-navy-900/90">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              {t.portfolio.title || "Our Work"}
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
              {t.portfolio.description || "Explore our latest projects and creative endeavors across photography, video, design, and social media."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-12 md:py-16 bg-white border-b border-gray-100">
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
                    ? "bg-brand-blue text-white shadow-lg shadow-brand-blue/30"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {filter.label}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
                >
                  {/* Image */}
                  <div className="relative aspect-video overflow-hidden bg-gray-200">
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
                      className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/50 to-transparent flex flex-col items-center justify-center"
                    >
                      <motion.div
                        initial={{ y: 10, opacity: 0 }}
                        whileHover={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.3 }}
                        className="text-center"
                      >
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-4">
                          {item.title}
                        </h3>
                        <motion.a
                          href="#"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className="inline-flex items-center gap-2 px-6 py-2 bg-brand-blue text-white rounded-full font-medium hover:bg-blue-700 transition-colors duration-300"
                        >
                          <Eye size={18} />
                          {t.portfolio.viewProject || "View Project"}
                        </motion.a>
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Category Badge and Title */}
                  <div className="p-4 md:p-5 bg-white">
                    <p className="text-xs md:text-sm font-semibold text-brand-blue uppercase tracking-wider mb-2">
                      {item.category === "photography" && (t.portfolio.photo || "Photography")}
                      {item.category === "video" && (t.portfolio.video || "Video")}
                      {item.category === "design" && (t.portfolio.design || "Design")}
                      {item.category === "smm" && (t.portfolio.smm || "SMM")}
                    </p>
                    <h3 className="text-base md:text-lg font-bold text-navy-900">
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
              <p className="text-gray-500 text-lg">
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
