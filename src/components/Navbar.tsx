"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/i18n/LanguageContext";
import { useHeroIntro } from "@/components/HeroIntroProvider";
import Logo from "@/components/Logo";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const { locale, t, toggleLocale } = useLanguage();
  const { phase } = useHeroIntro();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const logoVisible = pathname !== "/" || phase === "done";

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
    <nav className="fixed top-0 left-0 right-0 z-50 bg-navy-900/80 backdrop-blur-lg border-b border-paper/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 min-w-[28px] min-h-[28px]">
            {logoVisible && (
              <motion.div layoutId="brand-mark" transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
                <Logo size={28} />
              </motion.div>
            )}
            {logoVisible && (
              <span className="text-d-sm font-heading font-semibold tracking-tight text-paper">
                medien
              </span>
            )}
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted hover:text-paper transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-paper group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* Language Toggle + CTA */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={toggleLocale}
              className="px-3 py-1.5 text-xs font-medium border border-paper/20 text-paper rounded-full hover:bg-paper/10 transition-colors"
            >
              {locale === "en" ? "AZ" : "EN"}
            </button>
            <Link
              href="/contact"
              className="px-5 py-2.5 text-sm font-medium bg-paper text-navy-900 hover:bg-paper/85 rounded-full transition-colors"
            >
              {t.hero.ctaSecondary}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={toggleLocale}
              className="px-3 py-1.5 text-xs font-medium border border-paper/20 text-paper rounded-full"
            >
              {locale === "en" ? "AZ" : "EN"}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-paper">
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
            className="md:hidden bg-navy-900/95 backdrop-blur-lg border-t border-paper/5"
          >
            <div className="px-4 py-6 space-y-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-lg text-muted hover:text-paper transition-colors py-2"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center px-5 py-3 bg-paper text-navy-900 font-medium rounded-full mt-4"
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
