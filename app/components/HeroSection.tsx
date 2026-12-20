'use client';

import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { getScrollBehavior } from '../lib/scroll';
import { INTRO_TIMING } from '../lib/intro';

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
  const [introDone, setIntroDone] = useState(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.dataset.intro !== 'show';
  });

  useEffect(() => {
    if (introDone) return;

    const handleAnimationStart = (event: AnimationEvent) => {
      if (event.animationName === 'intro-exit') {
        setIntroDone(true);
      }
    };

    document.addEventListener('animationstart', handleAnimationStart);

    // Cadangan bila event terlewat (mis. hidrasi baru selesai setelah animasi exit mulai).
    const introElement = document.querySelector<HTMLElement>('[data-intro-root]');
    const exitAnimation = introElement
      ?.getAnimations()
      .find((animation) => (animation as CSSAnimation).animationName === 'intro-exit');
    const exitAlreadyStarted =
      exitAnimation !== undefined &&
      Number(exitAnimation.currentTime ?? 0) >= INTRO_TIMING.exitDelayMs;

    const fallback = window.setTimeout(
      () => setIntroDone(true),
      exitAlreadyStarted ? 0 : INTRO_TIMING.exitDelayMs,
    );

    return () => {
      document.removeEventListener('animationstart', handleAnimationStart);
      window.clearTimeout(fallback);
    };
  }, [introDone]);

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
        animate={introDone ? 'visible' : 'hidden'}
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
              animate={introDone ? { y: [0, 8, 0] } : { y: 0 }}
              transition={{ duration: 2, repeat: introDone ? Infinity : 0 }}
            >
              <ChevronDown size={24} />
            </motion.div>
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
