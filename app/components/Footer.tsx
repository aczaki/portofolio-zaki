'use client';

import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';
import { ArrowUp } from 'lucide-react';
import { getScrollBehavior } from '../lib/scroll';

const socialLinks = [
  { icon: FaTwitter, label: 'Twitter', href: '#' },
  { icon: FaLinkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/achmad-zaki-ramadani-4626a6365/' },
  { icon: FaGithub, label: 'GitHub', href: 'https://github.com/aczaki' },
  { icon: FaInstagram, label: 'Instagram', href: 'https://www.instagram.com/aczaki.r/' },
];

const quickLinks = [
  { name: 'Beranda', href: '#hero' },
  { name: 'Tentang', href: '#about' },
  { name: 'Proyek', href: '#projects' },
  { name: 'Kontak', href: '#contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: getScrollBehavior() });
  };

  return (
    <footer className="relative">
      <div className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="mb-12 grid gap-12 md:grid-cols-3">
          {/* Brand Section */}
          <div>
            <h3 className="mb-3 font-display text-2xl font-bold text-on-sky">
              Achmad Zaki
            </h3>
            <p className="max-w-xs text-sm leading-relaxed text-on-sky">
              Full Stack Developer passionate about creating beautiful and functional digital experiences.
            </p>
            <div className="mt-6 flex gap-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-on-sky transition-colors duration-300 hover:text-white"
                    title={social.label}
                    aria-label={social.label}
                  >
                    <IconComponent size={20} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 font-display font-semibold text-on-sky">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-on-sky underline-offset-4 transition-colors duration-300 hover:underline hover:decoration-white hover:decoration-2"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Scroll to Top */}
          <div className="flex h-full flex-col items-start justify-start md:items-end">
            <button
              onClick={scrollToTop}
              className="btn-secondary px-4 py-2 text-sm"
              aria-label="Scroll to top"
            >
              Back to Top
              <ArrowUp size={16} />
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-white/30"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-center gap-4 md:flex-row">
          <p className="text-sm text-on-sky">
            &copy; {year} Achmad Zaki Ramadani. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
