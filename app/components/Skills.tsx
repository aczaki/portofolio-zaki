'use client';

import { memo, useCallback, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Code2, Database, Palette, Plus, Zap } from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend',
    icon: Palette,
    span: 'md:col-span-7',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5', 'Framer Motion'],
  },
  {
    title: 'Backend',
    icon: Code2,
    span: 'md:col-span-5',
    skills: ['Node.js', 'PHP', 'Laravel', 'RESTful API', 'Golang', 'Authentication', 'Deployment'],
  },
  {
    title: 'Database',
    icon: Database,
    span: 'md:col-span-5',
    skills: ['MySQL', 'MongoDB', 'SQL', 'Database Design', 'Query Optimization'],
  },
  {
    title: 'Tools & DevOps',
    icon: Zap,
    span: 'md:col-span-7',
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

type SkillCategory = (typeof skillCategories)[number];

interface SkillCategoryCardProps {
  category: SkillCategory;
  isActive: boolean;
  isDimmed: boolean;
  isPinned: boolean;
  onHover: (title: string) => void;
  onLeave: () => void;
  onToggle: (title: string) => void;
  onClear: () => void;
}

const SkillCategoryCard = memo(function SkillCategoryCard({
  category,
  isActive,
  isDimmed,
  isPinned,
  onHover,
  onLeave,
  onToggle,
  onClear,
}: SkillCategoryCardProps) {
  const IconComponent = category.icon;

  return (
    <div
      data-active={isActive}
      role="button"
      tabIndex={0}
      aria-pressed={isPinned}
      onClick={() => onToggle(category.title)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onToggle(category.title);
        }
        if (event.key === 'Escape') {
          onClear();
          onLeave();
        }
      }}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') onHover(category.title);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') onLeave();
      }}
      onFocus={(event) => {
        if (event.currentTarget.matches(':focus-visible')) onHover(category.title);
      }}
      onBlur={onLeave}
      className={`glass-panel relative flex cursor-pointer flex-col p-6 text-left transition-[opacity,border-color,box-shadow,background-color] duration-300 ${category.span} ${
        isActive ? 'border-signal/60 shadow-[0_24px_60px_-30px_rgba(255,61,154,0.6)]' : ''
      } ${isDimmed ? 'opacity-[0.55]' : 'opacity-100'}`}
    >
      <span
        aria-hidden="true"
        data-active={isActive}
        className="pointer-events-none absolute inset-x-6 top-0 h-0.5 origin-left scale-x-0 rounded-full bg-signal shadow-[0_0_14px_rgba(255,61,154,0.8)] transition-transform duration-300 data-[active=true]:scale-x-100"
      />

      <div className="mb-4 flex items-center gap-3">
        <div
          className={`glass-chip inline-flex w-fit shrink-0 rounded-control p-3 transition-colors duration-300 ${
            isActive ? 'border-signal/40 bg-signal/15 text-pink-text' : 'text-sky-deep'
          }`}
        >
          <IconComponent className="h-6 w-6" aria-hidden="true" />
        </div>

        <h3 className="font-display text-xl font-bold text-foreground">{category.title}</h3>
      </div>

      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <span
            key={skill}
            className={`glass-chip rounded-full px-3 py-1.5 text-sm font-medium transition-colors duration-300 hover:border-signal/60 hover:text-foreground ${
              isActive ? 'text-foreground' : 'text-muted'
            }`}
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
});

interface SoftSkillsPanelProps {
  openSoftSkill: string | null;
  shouldReduceMotion: boolean;
  onToggle: (title: string) => void;
}

const SoftSkillsPanel = memo(function SoftSkillsPanel({
  openSoftSkill,
  shouldReduceMotion,
  onToggle,
}: SoftSkillsPanelProps) {
  return (
    <aside
      aria-labelledby="soft-skills-heading"
      className="glass-panel order-2 h-fit p-6 lg:order-1 lg:col-span-4"
    >
      <h3 id="soft-skills-heading" className="font-display text-2xl font-bold text-foreground">
        Soft Skills
      </h3>
      <span
        aria-hidden="true"
        className="mb-4 mt-3 block h-1 w-10 rounded-full bg-signal shadow-[0_0_18px_rgba(255,61,154,0.7)]"
      />

      <ul className="divide-y divide-line">
        {softSkills.map((skill, index) => {
          const isOpen = openSoftSkill === skill.title;
          const panelId = `soft-skill-panel-${index}`;

          return (
            <li key={skill.title}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={isOpen ? panelId : undefined}
                onClick={() => onToggle(skill.title)}
                className="group/soft flex w-full items-center justify-between gap-4 py-4 text-left"
              >
                <span
                  className={`font-semibold transition-colors duration-300 ${
                    isOpen ? 'text-pink-text' : 'text-foreground group-hover/soft:text-pink-text'
                  }`}
                >
                  {skill.title}
                </span>
                <Plus
                  aria-hidden="true"
                  size={18}
                  className={`shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-45 text-pink-text' : 'text-sky-deep'
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.25, ease: 'easeOut' }}
                    className="overflow-hidden"
                  >
                    <p className="pb-4 pr-6 text-sm leading-relaxed text-muted">{skill.desc}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </aside>
  );
});

export default function Skills() {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [pinnedCategory, setPinnedCategory] = useState<string | null>(null);
  const [openSoftSkill, setOpenSoftSkill] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const activeCategory = hoveredCategory ?? pinnedCategory;

  const handleHoverCategory = useCallback((title: string) => {
    setHoveredCategory(title);
  }, []);

  const handleLeaveCategory = useCallback(() => {
    setHoveredCategory(null);
  }, []);

  const handleToggleCategory = useCallback((title: string) => {
    setPinnedCategory((current) => (current === title ? null : title));
  }, []);

  const handleClearCategory = useCallback(() => {
    setPinnedCategory(null);
  }, []);

  const handleToggleSoftSkill = useCallback((title: string) => {
    setOpenSoftSkill((current) => (current === title ? null : title));
  }, []);

  return (
    <section id="skills" className="relative scroll-mt-16 px-4 py-24 sm:px-6 lg:px-8">
      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.h2
          className="mb-12 text-center font-display text-4xl font-bold text-on-sky md:text-5xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="signal-underline">Skills &amp; Expertise</span>
        </motion.h2>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Region kategori */}
          <div className="order-1 lg:order-2 lg:col-span-8">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
              {skillCategories.map((category) => (
                <SkillCategoryCard
                  key={category.title}
                  category={category}
                  isActive={activeCategory === category.title}
                  isDimmed={activeCategory !== null && activeCategory !== category.title}
                  isPinned={pinnedCategory === category.title}
                  onHover={handleHoverCategory}
                  onLeave={handleLeaveCategory}
                  onToggle={handleToggleCategory}
                  onClear={handleClearCategory}
                />
              ))}
            </div>
          </div>

          {/* Rail Soft Skills */}
          <SoftSkillsPanel
            openSoftSkill={openSoftSkill}
            shouldReduceMotion={shouldReduceMotion ?? false}
            onToggle={handleToggleSoftSkill}
          />
        </div>
      </div>
    </section>
  );
}
