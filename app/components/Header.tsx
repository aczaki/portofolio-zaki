'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Beranda', href: '#hero' },
  { name: 'Tentang', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Proyek', href: '#projects' },
  { name: 'Kontak', href: '#contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="glass-header fixed left-3 right-3 top-3 z-50 rounded-2xl sm:left-4 sm:right-4 sm:top-4">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="shrink-0">
            <a
              href="#hero"
              className="font-display text-xl font-bold text-foreground transition-opacity hover:opacity-80"
            >
              Achmad Zaki<span className="text-signal">.</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden space-x-1 md:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative rounded-control px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                    isActive
                      ? 'text-foreground after:absolute after:inset-x-4 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-signal'
                      : 'text-muted hover:bg-sky-soft hover:text-foreground'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-control p-2 text-foreground transition-colors hover:bg-sky-soft"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="space-y-1 border-t border-line pb-4 pt-3 md:hidden">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`block rounded-control border-l-2 px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'border-signal bg-sky-soft text-foreground'
                      : 'border-transparent text-muted hover:bg-sky-soft hover:text-foreground'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
