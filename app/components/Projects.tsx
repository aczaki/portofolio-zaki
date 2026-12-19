'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import Link from 'next/link';
import { FaGithub } from 'react-icons/fa';

interface ProjectType {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
}

interface ProjectsProps {
  showViewAll?: boolean;
  title?: string;
}

const projects: ProjectType[] = [
  {
    id: 1,
    title: 'SiData DISKOMINFO SP Kota Surakarta',
    description:
      'Platform milik Pemerintah Kota Surakarta dikembangkan dalam program magang di Dinas Komunikasi dan Informatika. Menampilkan data kependudukan dalam bentuk statistik interaktif dengan fitur filter dan visualisasi yang menarik.',
    image: '/images/sidata.png',
    tags: ['Laravel 12', 'MySQL', 'Tailwind CSS', 'Authentication'],
    liveUrl: '#',
    githubUrl: 'https://github.com/aczaki/sidata.git',
    featured: true,
  },
  {
    id: 2,
    title: 'SmartDraft - Website pembuatan surat otomatis',
    description:
      'Website untuk membuat surat otomatis menggunakan regex untuk memvalidasi dan mengisi formulir secara dinamis.',
    image: '/images/smartdraft.png',
    tags: ['Laravel 12', 'Tailwind CSS', 'MySQL', 'Authentication'],
    liveUrl: 'https://smartdraft.smartsense.my.id',
    githubUrl: 'https://github.com/aczaki/smartdraft.git',
    featured: true,
  },
  {
    id: 3,
    title: 'Inventory Management System',
    description:
      'Website untuk mengelola inventaris barang gudang meliputi stok masuk, stok keluar, dan laporan inventaris. Dilengkapi dengan fitur autentikasi dan manajemen pengguna.',
    image: '/images/inventory.png',
    tags: ['Laravel 13', 'Tailwind CSS', 'React.js', 'MySQL', 'Authentication'],
    liveUrl: '#',
    githubUrl: 'https://github.com/aczaki/inventory-management.git',
    featured: true,
  }
];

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

const projectVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function Projects({ showViewAll = true, title = "Featured Projects" }: ProjectsProps = {}) {
  const [selectedProject, setSelectedProject] = useState<ProjectType | null>(null);

  return (
    <section id="projects" className="relative scroll-mt-16 py-24 px-4 sm:px-6 lg:px-8">
      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.h2
          className="mb-16 text-center font-display text-4xl font-bold text-on-sky md:text-5xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="signal-underline">{title}</span>
        </motion.h2>

        <motion.div
          className="mb-12 grid gap-8 md:grid-cols-2"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={projectVariants}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedProject(project)}
              className="surface-card group flex cursor-pointer flex-col overflow-hidden"
            >
              {/* Project Image/Icon Area */}
              <div className="relative h-48 overflow-hidden bg-sky-soft">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-5xl opacity-80">
                    📸
                  </div>
                )}
              </div>

              {/* Project Content */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="mb-2 line-clamp-2 font-display text-xl font-bold text-foreground transition-colors group-hover:text-pink-text">
                  {project.title}
                </h3>

                <p className="mb-4 line-clamp-3 flex-1 text-sm text-muted">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="mb-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="glass-chip rounded-full px-2.5 py-1 text-xs font-medium text-sky-deep"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3 border-t border-line pt-4">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target={project.liveUrl !== '#' ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (project.liveUrl === '#') e.preventDefault();
                      }}
                      className={`flex flex-1 items-center justify-center gap-2 rounded-control py-2 text-center font-semibold transition-colors duration-300 ${
                        project.liveUrl !== '#'
                          ? 'text-sky-deep hover:bg-sky-soft hover:text-pink-text'
                          : 'cursor-not-allowed bg-sky-soft text-muted'
                      }`}
                    >
                      <ExternalLink size={16} />
                      Live
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target={project.githubUrl !== '#' ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (project.githubUrl === '#') e.preventDefault();
                      }}
                      className={`flex flex-1 items-center justify-center gap-2 rounded-control py-2 text-center font-semibold transition-colors duration-300 ${
                        project.githubUrl !== '#'
                          ? 'text-sky-deep hover:bg-sky-soft hover:text-pink-text'
                          : 'cursor-not-allowed bg-sky-soft text-muted'
                      }`}
                    >
                      <FaGithub size={16} />
                      Code
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View More Button */}
        {showViewAll && (
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link
              href="/projects"
              className="btn-primary px-8 py-4"
            >
              Lihat Semua Proyek
              <ExternalLink size={18} />
            </Link>
          </motion.div>
        )}
      </div>

      {/* Modal Detail Project */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-[#021526]/70 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="glass-modal relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="glass-chip absolute right-4 top-4 z-10 rounded-full bg-[#04182B]/80 p-2 text-foreground backdrop-blur-md transition-colors hover:border-sky-deep"
                aria-label="Tutup detail proyek"
              >
                <X size={20} />
              </button>

              <div className="flex-1 overflow-y-auto">
                {/* Header Image */}
                <div className="relative h-64 w-full bg-sky-soft sm:h-80">
                  {selectedProject.image ? (
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-sky-soft text-6xl">
                      📸
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8">
                  <h3 className="mb-4 font-display text-2xl font-bold text-foreground sm:text-3xl">
                    {selectedProject.title}
                  </h3>

                  <div className="mb-6 flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="glass-chip rounded-full px-3 py-1 text-sm font-medium text-sky-deep"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mb-8 max-w-none text-muted">
                    <p className="text-base leading-relaxed sm:text-lg">
                      {selectedProject.description}
                    </p>
                  </div>

                  <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row">
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target={selectedProject.liveUrl !== '#' ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          if (selectedProject.liveUrl === '#') e.preventDefault();
                        }}
                        className={
                          selectedProject.liveUrl !== '#'
                            ? 'btn-primary flex-1 px-4 py-3'
                            : 'flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-control bg-sky-soft px-4 py-3 font-semibold text-muted'
                        }
                      >
                        <ExternalLink size={20} />
                        Kunjungi Live Demo
                      </a>
                    )}
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target={selectedProject.githubUrl !== '#' ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          if (selectedProject.githubUrl === '#') e.preventDefault();
                        }}
                        className={
                          selectedProject.githubUrl !== '#'
                            ? 'btn-secondary flex-1 px-4 py-3'
                            : 'flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-control bg-sky-soft px-4 py-3 font-semibold text-muted'
                        }
                      >
                        <FaGithub size={20} />
                        Lihat Kode (GitHub)
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
