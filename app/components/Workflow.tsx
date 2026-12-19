'use client';

import { Search, Palette, Code, CheckCircle2, Rocket, Wrench } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Discovery & Planning',
    description: 'Saya memahami kebutuhan Anda, melakukan riset pasar, dan merencanakan solusi yang tepat.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Design & Mockup',
    description: 'Membuat wireframe dan mockup visual menggunakan Figma untuk persetujuan sebelum development.',
    icon: Palette,
  },
  {
    number: '03',
    title: 'Development',
    description: 'Menulis kode berkualitas tinggi dengan best practices, testing, dan version control.',
    icon: Code,
  },
  {
    number: '04',
    title: 'Testing & QA',
    description: 'Testing menyeluruh untuk memastikan aplikasi berfungsi sempurna di semua platform.',
    icon: CheckCircle2,
  },
  {
    number: '05',
    title: 'Deployment',
    description: 'Deploy ke production dengan confidence menggunakan CI/CD pipelines dan monitoring.',
    icon: Rocket,
  },
  {
    number: '06',
    title: 'Support & Maintenance',
    description: 'Dukungan berkelanjutan, bug fixes, dan improvements berdasarkan feedback pengguna.',
    icon: Wrench,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const stepVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6 },
  },
};

export default function Workflow() {
  return (
    <section id="workflow" className="relative scroll-mt-16 py-24 px-4 sm:px-6 lg:px-8">
      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.h2
          className="mb-4 text-center font-display text-4xl font-bold text-on-sky md:text-5xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="signal-underline">Workflow &amp; Process</span>
        </motion.h2>

        <motion.p
          className="mx-auto mb-16 max-w-2xl text-center text-lg text-on-sky"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Berikut adalah proses yang saya ikuti untuk memastikan project Anda berjalan dengan sukses.
        </motion.p>

        <motion.div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {steps.map((step) => {
            const IconComponent = step.icon;
            return (
              <motion.div
                key={step.number}
                variants={stepVariants}
                className="surface-card group p-6"
              >
                {/* Step Number Badge */}
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-control bg-signal font-display text-lg font-bold text-[#06131C]">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="glass-chip mb-4 w-fit rounded-control p-3 text-sky-deep">
                  <IconComponent className="h-6 w-6" />
                </div>

                {/* Content */}
                <h3 className="mb-3 font-display text-lg font-bold text-foreground transition-colors group-hover:text-pink-text">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
