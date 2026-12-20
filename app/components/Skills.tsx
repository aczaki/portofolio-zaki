'use client';

import { motion } from 'framer-motion';
import { Code2, Database, Zap, Palette } from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend',
    icon: Palette,
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5', 'Framer Motion'],
  },
  {
    title: 'Backend',
    icon: Code2,
    skills: ['Node.js', 'PHP', 'Laravel', 'RESTful API', 'Golang', 'Authentication', 'Deployment'],
  },
  {
    title: 'Database',
    icon: Database,
    skills: ['MySQL', 'MongoDB', 'SQL', 'Database Design', 'Query Optimization'],
  },
  {
    title: 'Tools & DevOps',
    icon: Zap,
    skills: ['Git', 'GitHub', 'Vercel', 'Docker', 'CI/CD', 'Linux'],
  },
];

const softSkills = [
  { title: 'Problem Solving', desc: 'Analisis mendalam dan solusi kreatif' },
  { title: 'Communication', desc: 'Penjelasan teknis yang mudah dipahami' },
  { title: 'Teamwork', desc: 'Kolaborasi yang efektif dengan tim' },
  { title: 'Leadership', desc: 'Membimbing dan mentoring junior developers' },
  { title: 'Adaptability', desc: 'Cepat belajar teknologi baru' },
  { title: 'Attention to Detail', desc: 'Perhatian pada kualitas kode' },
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

const categoryVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-16 py-24 px-4 sm:px-6 lg:px-8">
      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.h2
          className="mb-16 text-center font-display text-4xl font-bold text-on-sky md:text-5xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="signal-underline">Skills &amp; Expertise</span>
        </motion.h2>

        {/* Skill Categories */}
        <motion.div
          className="mb-16 grid gap-6 md:grid-cols-2"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skillCategories.map((category) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={category.title}
                variants={categoryVariants}
                className="glass-panel relative p-6"
              >
                {/* Icon */}
                <div className="glass-chip mb-4 inline-flex rounded-control p-3 text-sky-deep">
                  <IconComponent className="h-6 w-6" />
                </div>

                {/* Title */}
                <h3 className="mb-4 font-display text-xl font-bold text-foreground">{category.title}</h3>

                {/* Skills Pills */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="glass-chip rounded-full px-3 py-1.5 text-sm font-medium text-muted transition-colors duration-300 hover:border-sky-deep hover:text-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Soft Skills Section */}
        <motion.div
          className="glass-panel p-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="mb-8 font-display text-2xl font-bold text-foreground">Soft Skills</h3>
          <motion.div
            className="grid gap-6 md:grid-cols-3"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {softSkills.map((skill) => (
              <motion.div
                key={skill.title}
                variants={categoryVariants}
                className="glass-chip rounded-control p-4 transition-colors duration-300 hover:border-sky-deep"
              >
                <h4 className="mb-2 font-semibold text-foreground">{skill.title}</h4>
                <p className="text-sm text-muted">{skill.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
