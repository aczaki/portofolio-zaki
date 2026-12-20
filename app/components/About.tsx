'use client';

import Image from 'next/image';
import { User, CheckCircle2, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';

const profileImage = '/images/profile-v2.jpg';

const focusPoints = [
  'Menulis kode yang bersih, maintainable, dan scalable',
  'Menciptakan antarmuka yang intuitif dan menarik',
  'Mengoptimalkan performa dan user experience',
  'Belajar teknologi terbaru dan best practices',
];

const techStack = ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Laravel', 'MySQL', 'MongoDB', 'Golang', 'PHP', 'Git'];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-16 py-24 px-4 sm:px-6 lg:px-8">
      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.h2
          className="mb-16 text-center font-display text-4xl font-bold text-on-sky md:text-5xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="signal-underline">Tentang Saya</span>
        </motion.h2>

        <motion.div
          className="grid items-start gap-8 md:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Left Side - Image */}
          <motion.div variants={itemVariants} className="group relative mx-auto w-full max-w-sm md:max-w-full">
            <div className="relative aspect-square overflow-hidden rounded-full border-4 border-sky transition-colors duration-300 group-hover:border-signal">
              {profileImage ? (
                <Image
                  src={profileImage}
                  alt="Foto Profil"
                  width={400}
                  height={400}
                  className="h-full w-full object-cover"
                  priority
                />
              ) : (
                <div className="flex aspect-square w-full items-center justify-center bg-sky-soft">
                  <User size={128} className="text-sky-deep" />
                </div>
              )}
            </div>
          </motion.div>

          {/* Middle - Content */}
          <motion.div variants={itemVariants} className="space-y-6">
            <p className="text-lg leading-relaxed text-on-sky">
              Saya adalah seorang <span className="font-semibold text-on-sky underline decoration-white decoration-2 underline-offset-4">Full Stack Developer</span> yang passionate
              dalam menciptakan solusi web yang inovatif dan user-centric.
            </p>

            <p className="text-lg leading-relaxed text-on-sky">
              Saya percaya bahwa teknologi yang baik harus meningkatkan kehidupan pengguna. Oleh karena itu, saya
              selalu fokus pada:
            </p>

            <ul className="space-y-3">
              {focusPoints.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="mt-1 shrink-0 flex-none text-white" />
                  <span className="text-on-sky">{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-4 pt-6">
              <a
                href="#contact"
                className="btn-primary px-6 py-3"
              >
                Hubungi Saya
              </a>
              <a
                href="#projects"
                className="btn-secondary px-6 py-3"
              >
                Lihat Proyek
              </a>
            </div>
          </motion.div>

          {/* Right Side - Education & Experience */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="mb-4 font-display text-xl font-bold text-on-sky">Pendidikan</h3>

            <div className="glass-panel p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-1 items-start gap-3">
                  <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-sky-deep" />
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">Sarjana Informatika</h4>
                    <p className="mt-1 text-xs text-muted">Universitas Muhammadiyah Surakarta</p>
                    <p className="mt-2 text-xs font-medium text-pink-text">2022 - 2026 • IPK: 3.54/4.00</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-4 mt-6 font-display text-xl font-bold text-on-sky">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="glass-chip rounded-full px-3 py-1 text-xs font-medium text-sky-deep transition-colors duration-300 hover:border-sky-deep"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
