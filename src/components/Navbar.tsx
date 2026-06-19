"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const { locale, t, toggleLocale } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/services", label: t.nav.services },
    { href: "/portfolio", label: t.nav.portfolio },
    { href: "/careers", label: t.nav.careers },
    { href: "/blog", label: t.nav.blog },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-navy-900/80 backdrop-blur-lg border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1">
            <span className="text-2xl font-heading font-bold tracking-tight">
              med
              <span className="relative">
                i
                <span className="absolute -top-1 -right-1 w-2 h-2">
                  <svg viewBox="0 0 12 12" className="w-full h-full">
                    <polygon points="0,0 12,6 0,12" fill="#0078C8" opacity="0.8" />
                    <polygon points="0,0 12,6 0,4" fill="#E4002B" opacity="0.8" />
                    <polygon points="0,8 12,6 0,12" fill="#00B140" opacity="0.8" />
                  </svg>
                </span>
              </span>
              en
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-gray-300 hover:text-white transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-blue group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* Language Toggle + CTA */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={toggleLocale}
              className="px-3 py-1.5 text-xs font-medium border border-white/20 rounded-full hover:bg-white/10 transition-colors"
            >
              {locale === "en" ? "AZ" : "EN"}
            </button>
            <Link
              href="/contact"
              className="px-5 py-2.5 text-sm font-medium bg-brand-blue hover:bg-brand-blue/80 rounded-full transition-colors"
            >
              {t.hero.ctaSecondary}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={toggleLocale}
              className="px-3 py-1.5 text-xs font-medium border border-white/20 rounded-full"
            >
              {locale === "en" ? "AZ" : "EN"}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-navy-900/95 backdrop-blur-lg border-t border-white/5"
          >
            <div className="px-4 py-6 space-y-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-lg text-gray-300 hover:text-white transition-colors py-2"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center px-5 py-3 bg-brand-blue rounded-full mt-4"
              >
                {t.hero.ctaSecondary}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
