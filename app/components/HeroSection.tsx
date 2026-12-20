'use client';

import { ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { getScrollBehavior } from '../lib/scroll';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, type: 'spring' as const, damping: 15, stiffness: 30 },
  },
};

export default function HeroSection() {
  const scrollDown = () => {
    const aboutSection = document.getElementById('about');
    aboutSection?.scrollIntoView({ behavior: getScrollBehavior() });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen scroll-mt-16 items-center justify-center px-4 pb-20 pt-32 sm:px-6 lg:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[12%] top-28 hidden h-4 w-4 rounded-full bg-signal md:block"
      />

      <motion.div
        className="relative z-10 mx-auto max-w-4xl text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Main Heading */}
        <motion.div variants={itemVariants}>
          <h1 className="mb-4 font-display text-5xl font-bold leading-tight md:text-7xl">
            <span className="block text-on-sky">Halo, Saya</span>
            <span className="signal-underline mt-2 block bg-gradient-to-r from-white via-[#D6F1FF] to-sky bg-clip-text text-transparent">
              Achmad Zaki Ramadani
            </span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="mb-6 text-2xl font-medium text-on-sky md:text-3xl"
        >
          Full Stack Developer
        </motion.p>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed text-on-sky md:text-xl"
        >
          Membangun pengalaman digital yang fungsional dan inovatif. Ahli dalam menggunakan{' '}
          <span className="font-semibold text-on-sky underline decoration-white decoration-2 underline-offset-4">Laravel, Next.js, TypeScript</span> dan teknologi modern lainnya.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="mb-16 flex flex-col justify-center gap-4 sm:flex-row"
        >
          <a
            href="#projects"
            className="btn-primary group px-8 py-4"
          >
            Lihat Proyek
            <ChevronDown size={20} className="transition-transform group-hover:translate-y-1" />
          </a>
          <a
            href="#contact"
            className="btn-secondary px-8 py-4"
          >
            Hubungi Saya
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center pt-8"
        >
          <button
            onClick={scrollDown}
            className="glass-chip rounded-full p-2 text-sky-deep transition-colors hover:border-sky-deep"
            aria-label="Scroll down"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ChevronDown size={24} />
            </motion.div>
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
