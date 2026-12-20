'use client';

import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { motion } from 'framer-motion';

const contactMethods = [
  {
    icon: Mail,
    title: 'Email',
    value: 'achmadzakir.work@gmail.com',
    link: 'mailto:achmadzakir.work@gmail.com',
  },
  {
    icon: FaLinkedin,
    title: 'LinkedIn',
    value: 'Achmad Zaki Ramadani',
    link: 'https://www.linkedin.com/in/achmad-zaki-ramadani-4626a6365/',
  },
  {
    icon: FaGithub,
    title: 'GitHub',
    value: 'aczaki',
    link: 'https://github.com/aczaki',
  },
  {
    icon: FaInstagram,
    title: 'Instagram',
    value: 'aczaki.r',
    link: 'https://www.instagram.com/aczaki.r/',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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

export default function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-16 py-24 px-4 sm:px-6 lg:px-8">
      <div className="relative z-10 mx-auto max-w-4xl">
        <motion.h2
          className="mb-4 text-center font-display text-4xl font-bold text-on-sky md:text-5xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="signal-underline">Mari Berkolaborasi</span>
        </motion.h2>

        <motion.p
          className="mb-12 text-center text-lg text-on-sky"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Memiliki pertanyaan atau ingin memulai project? <br />
          Hubungi saya sekarang juga!
        </motion.p>

        {/* Contact Methods */}
        <motion.div
          className="mb-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6 lg:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {contactMethods.map((contact) => {
            const IconComponent = contact.icon;
            return (
              <motion.a
                key={contact.title}
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                variants={itemVariants}
                className="surface-card group flex flex-col items-center p-4 text-center md:p-6"
              >
                <div className="glass-chip mb-3 inline-flex h-10 w-10 items-center justify-center rounded-control text-sky-deep transition-colors group-hover:bg-signal/20 group-hover:text-pink-text md:mb-4 md:h-12 md:w-12">
                  <IconComponent className="h-5 w-5 md:h-6 md:w-6" />
                </div>
                <h3 className="mb-1 text-base font-semibold text-foreground transition-colors group-hover:text-pink-text md:mb-2 md:text-lg">
                  {contact.title}
                </h3>
                <p className="line-clamp-3 break-all text-xs text-muted transition-colors hover:text-pink-text md:text-sm">
                  {contact.value}
                </p>
              </motion.a>
            );
          })}
        </motion.div>

        {/* Divider */}
        <div className="relative mb-12">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-line"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
