"use client";

import Link from "next/link";
import { Globe } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

type FooterCategory = {
  title: string;
  links: FooterLink[];
};

const footerLinks: Record<string, FooterCategory> = {
  product: {
    title: 'Product',
    links: [
      { label: 'For Traders', href: '/features/trader' },
      { label: 'For Businesses', href: '/features/content' },
      { label: 'Languages', href: '/languages' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Install App', href: '/install' },
    ],
  },
  company: {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
    ],
  },
  community: {
    title: 'Community',
    links: [
      { label: 'Twitter / X', href: 'https://x.com/sabi24', external: true },
      { label: 'LinkedIn', href: 'https://linkedin.com/company/sabi24', external: true },
      { label: 'Instagram', href: 'https://instagram.com/sabi24', external: true },
      { label: 'Facebook', href: 'https://facebook.com/sabi24', external: true },
      { label: 'TikTok', href: 'https://tiktok.com/@sabi24', external: true },
    ],
  },
};

export default function Footer() {
  return (
    <footer className="border-t border-border-primary bg-bg-secondary w-full transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-12 sm:py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Logo + Tagline */}
            <div className="col-span-2 lg:col-span-2">
              <Link href="/" className="flex items-center gap-2 mb-4 group inline-flex">
                <div className="w-8 h-8 rounded-lg sabi-gradient-green flex items-center justify-center font-bold text-white text-sm shadow-md transition-transform group-hover:scale-105">
                  S
                </div>
                <span className="text-lg font-bold text-text-primary">
                  Sabi<span className="text-sabi-green">24</span>
                </span>
              </Link>
              <p className="text-sm text-text-muted mb-4 leading-relaxed max-w-xs transition-colors">
                Know Your Business.
                <br />
                Track sales. Grow online.
                <br />
                In your language. Offline.
              </p>
            </div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([category, data]) => (
              <div key={category}>
                <h4 className="text-sm font-bold text-text-primary mb-4 transition-colors">
                  {data.title}
                </h4>
                <ul className="space-y-3">
                  {data.links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-text-secondary hover:text-sabi-green transition-colors"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-sm text-text-secondary hover:text-sabi-green transition-colors"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-border-primary flex flex-col md:flex-row items-center justify-between gap-6 transition-colors">
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <div className="flex items-center gap-2 text-sm text-text-secondary px-3 border-l border-border-primary transition-colors">
              <Globe className="w-4 h-4" />
              <span>Language: Auto</span>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-xs text-text-hint transition-colors text-center md:text-right">
            <p>© {new Date().getFullYear()} Sabi24. All rights reserved.</p>
            <p className="hidden sm:block">•</p>
            <p>🌍 Built in Africa, for Africa</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
