"use client";

import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";
import Logo from "@/components/Logo";
import { Mail, Phone, MapPin } from "lucide-react";

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.83a8.16 8.16 0 004.77 1.52V6.91a4.85 4.85 0 01-1-.22z"/>
  </svg>
);

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-navy-900 border-t border-paper/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Logo size={24} />
              <span className="text-d-sm font-heading font-semibold text-paper">medien</span>
            </Link>
            <p className="text-muted text-sm leading-relaxed">
              {t.footer.description}
            </p>
            <div className="flex gap-4 pt-2">
              <a href="https://www.instagram.com/medienagency/" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-paper transition-colors"><InstagramIcon /></a>
              <a href="https://www.tiktok.com/@medienmediaagency" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-paper transition-colors"><TikTokIcon /></a>
              <a href="https://www.facebook.com/profile.php?id=61587463326956" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-paper transition-colors"><FacebookIcon /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-paper">{t.footer.quickLinks}</h3>
            <div className="space-y-3">
              <Link href="/about" className="block text-sm text-muted hover:text-paper transition-colors">{t.nav.about}</Link>
              <Link href="/portfolio" className="block text-sm text-muted hover:text-paper transition-colors">{t.nav.portfolio}</Link>
              <Link href="/careers" className="block text-sm text-muted hover:text-paper transition-colors">{t.nav.careers}</Link>
              <Link href="/blog" className="block text-sm text-muted hover:text-paper transition-colors">{t.nav.blog}</Link>
              <Link href="/contact" className="block text-sm text-muted hover:text-paper transition-colors">{t.nav.contact}</Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-paper">{t.footer.services}</h3>
            <div className="space-y-3">
              <span className="block text-sm text-muted">{t.services.smm.title}</span>
              <span className="block text-sm text-muted">{t.services.photo.title}</span>
              <span className="block text-sm text-muted">{t.services.video.title}</span>
              <span className="block text-sm text-muted">{t.services.design.title}</span>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-paper">{t.nav.contact}</h3>
            <div className="space-y-3">
              <a href="#" className="flex items-center gap-2 text-sm text-muted hover:text-paper transition-colors">
                <MapPin size={16} /> {t.contact.info.address}
              </a>
              <a href="mailto:info@medienagency.com" className="flex items-center gap-2 text-sm text-muted hover:text-paper transition-colors">
                <Mail size={16} /> {t.contact.info.email}
              </a>
              <a href="tel:+994501234567" className="flex items-center gap-2 text-sm text-muted hover:text-paper transition-colors">
                <Phone size={16} /> {t.contact.info.phone}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-paper/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted">
            &copy; {new Date().getFullYear()} Medien Media Agency. {t.footer.rights}
          </p>
          <p className="text-xs text-muted/70">
            Made with passion in Baku, Azerbaijan
          </p>
        </div>
      </div>
    </footer>
  );
}
