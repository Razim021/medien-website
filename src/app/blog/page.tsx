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
    categoryColor: "bg-paper/10 text-paper",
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
    categoryColor: "bg-paper/10 text-paper",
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
    categoryColor: "bg-paper/10 text-paper",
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
    categoryColor: "bg-paper/10 text-paper",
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
    categoryColor: "bg-paper/10 text-paper",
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
    categoryColor: "bg-paper/10 text-paper",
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
    <main className="min-h-screen bg-navy-900">
      {/* Hero Section */}
      <motion.section
        variants={heroVariants}
        initial="hidden"
        animate="visible"
        className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-navy-900"
      >
        <div className="relative max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-2 bg-paper/10 text-paper rounded-full text-sm font-semibold mb-6">
              {t.blog?.subtitle || "Blog"}
            </span>
            <h1 className="text-d-lg md:text-d-xl font-heading font-semibold text-paper mb-6 leading-tight">
              {t.blog?.title || "Insights & Stories"}
            </h1>
            <p className="text-lg sm:text-xl text-muted max-w-2xl mx-auto">
              {t.blog?.description || "Discover the latest trends in digital marketing, creative design, and brand strategy from our team of experts."}
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Blog Posts Grid */}
      <section className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-navy-800">
        <div className="max-w-6xl mx-auto">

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
                className="group flex flex-col bg-navy-700/60 border border-paper/10 rounded-2xl hover:border-paper/30 transition-all duration-300 overflow-hidden cursor-pointer"
              >
                {/* Image Container */}
                <div className="relative h-56 overflow-hidden bg-navy-800">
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
                  <h3 className="text-xl font-heading font-semibold text-paper mb-3 line-clamp-2 group-hover:text-paper/80 transition-colors">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-muted text-sm mb-4 line-clamp-2 flex-grow">
                    {post.excerpt}
                  </p>

                  {/* Metadata */}
                  <div className="flex items-center justify-between text-sm text-muted mb-4 border-t border-paper/10 pt-4">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5">
                        <Calendar size={16} className="text-muted" />
                        <time dateTime={post.date}>{formatDate(post.date)}</time>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock size={16} className="text-muted" />
                        <span>{post.readTime} min</span>
                      </div>
                    </div>
                  </div>

                  {/* Read More Button */}
                  <motion.button
                    whileHover={{ x: 4 }}
                    className="inline-flex items-center gap-2 text-paper font-semibold hover:text-paper/70 transition-colors group/btn"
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
            <button className="px-8 py-3 bg-paper text-navy-900 font-semibold rounded-full hover:bg-paper/85 transition-colors duration-300">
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
        className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-navy-900"
      >
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-d-md md:text-d-lg font-heading font-semibold text-paper mb-4">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-muted mb-8">
            Get the latest insights delivered to your inbox. No spam, just valuable content.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg bg-navy-800 border border-paper/15 text-paper placeholder:text-muted focus:outline-none focus:border-paper/40 focus:ring-1 focus:ring-paper/20"
            />
            <button className="px-6 py-3 bg-paper text-navy-900 font-semibold rounded-full hover:bg-paper/85 transition-colors duration-300 whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </motion.section>
    </main>
  );
}
