"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import SectionHeading from "@/components/SectionHeading";
import { motion } from "framer-motion";
import { Clock, ArrowRight, Calendar } from "lucide-react";

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  readTime: number;
  date: string;
  image: string;
  categoryColor: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "5 Trends Shaping Social Media in 2026",
    excerpt:
      "Discover the latest social media trends that are transforming how brands connect with their audiences. From algorithm changes to new content formats.",
    category: "SMM",
    readTime: 5,
    date: "2026-03-15",
    image: "https://picsum.photos/400/250?random=1",
    categoryColor: "bg-blue-100 text-blue-700",
  },
  {
    id: 2,
    title: "Why Every Brand Needs Professional Video Content",
    excerpt:
      "Video content is no longer optional. Learn why investing in professional video production can dramatically improve your brand's engagement and ROI.",
    category: "Video",
    readTime: 7,
    date: "2026-03-12",
    image: "https://picsum.photos/400/250?random=2",
    categoryColor: "bg-red-100 text-red-700",
  },
  {
    id: 3,
    title: "The Art of Brand Photography",
    excerpt:
      "Professional photography tells your brand's story. Explore how visual consistency and quality imagery build trust and recognition with your audience.",
    category: "Photography",
    readTime: 4,
    date: "2026-03-10",
    image: "https://picsum.photos/400/250?random=3",
    categoryColor: "bg-green-100 text-green-700",
  },
  {
    id: 4,
    title: "How to Build a Strong Brand Identity",
    excerpt:
      "A strong brand identity sets you apart from competitors. Learn the key elements of brand design and how to create a cohesive visual language.",
    category: "Design",
    readTime: 6,
    date: "2026-03-08",
    image: "https://picsum.photos/400/250?random=4",
    categoryColor: "bg-purple-100 text-purple-700",
  },
  {
    id: 5,
    title: "Social Media Analytics: What Metrics Matter",
    excerpt:
      "Not all metrics are created equal. Discover which KPIs actually matter for your business and how to use data to drive better marketing decisions.",
    category: "SMM",
    readTime: 8,
    date: "2026-03-05",
    image: "https://picsum.photos/400/250?random=5",
    categoryColor: "bg-blue-100 text-blue-700",
  },
  {
    id: 6,
    title: "Behind the Scenes: Our Video Production Process",
    excerpt:
      "Take a look inside our production studio. From concept development to final editing, see how we bring creative visions to life for our clients.",
    category: "Video",
    readTime: 5,
    date: "2026-03-01",
    image: "https://picsum.photos/400/250?random=6",
    categoryColor: "bg-red-100 text-red-700",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const imageVariants = {
  initial: { scale: 1 },
  hover: { scale: 1.05 },
};

export default function BlogPage() {
  const { t } = useLanguage();

  const heroVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <motion.section
        variants={heroVariants}
        initial="hidden"
        animate="visible"
        className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-transparent pointer-events-none" />
        <div className="relative max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-6">
              {t.blog?.subtitle || "Blog"}
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy-900 mb-6 leading-tight">
              {t.blog?.title || "Insights & Stories"}
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
              {t.blog?.description || "Discover the latest trends in digital marketing, creative design, and brand strategy from our team of experts."}
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Blog Posts Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            title={t.blog?.title || "Latest Posts"}
            subtitle={t.blog?.subtitle || "Stay updated with our latest insights"}
            light={true}
          />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12"
          >
            {blogPosts.map((post) => (
              <motion.article
                key={post.id}
                variants={cardVariants}
                className="group flex flex-col bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden cursor-pointer"
              >
                {/* Image Container */}
                <div className="relative h-56 overflow-hidden bg-gray-200">
                  <motion.img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                    variants={imageVariants}
                    initial="initial"
                    whileHover="hover"
                    transition={{ duration: 0.3 }}
                  />
                  {/* Category Tag */}
                  <div className="absolute top-4 left-4">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${post.categoryColor} transition-transform group-hover:scale-105`}
                    >
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content Container */}
                <div className="flex-1 flex flex-col p-6">
                  {/* Title */}
                  <h3 className="text-xl font-bold text-navy-900 mb-3 line-clamp-2 group-hover:text-brand-blue transition-colors">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
                    {post.excerpt}
                  </p>

                  {/* Metadata */}
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4 border-t pt-4">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5">
                        <Calendar size={16} className="text-gray-400" />
                        <time dateTime={post.date}>{formatDate(post.date)}</time>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock size={16} className="text-gray-400" />
                        <span>{post.readTime} min</span>
                      </div>
                    </div>
                  </div>

                  {/* Read More Button */}
                  <motion.button
                    whileHover={{ x: 4 }}
                    className="inline-flex items-center gap-2 text-brand-blue font-semibold hover:text-brand-red transition-colors group/btn"
                  >
                    {t.blog?.readMore || "Read More"}
                    <motion.span
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <ArrowRight size={18} />
                    </motion.span>
                  </motion.button>
                </div>
              </motion.article>
            ))}
          </motion.div>

          {/* Load More Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center mt-16"
          >
            <button className="px-8 py-3 bg-brand-blue text-white font-semibold rounded-lg hover:bg-navy-900 transition-colors duration-300 hover:shadow-lg">
              {t.blog?.readMore || "Load More Articles"}
            </button>
          </motion.div>
        </div>
      </section>

      {/* Newsletter Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-navy-900 to-brand-blue text-white"
      >
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-blue-100 mb-8">
            Get the latest insights delivered to your inbox. No spam, just valuable content.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-navy-900 font-medium placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-red"
            />
            <button className="px-6 py-3 bg-brand-red hover:bg-brand-green text-white font-semibold rounded-lg transition-colors duration-300 whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </motion.section>
    </main>
  );
}
