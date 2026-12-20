'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code,
  Palette,
  Rocket,
  Search,
  Wrench,
} from 'lucide-react';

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

export default function Workflow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeStep = steps[activeIndex];
  const ActiveIcon = activeStep.icon;

  const selectStep = (index: number) => {
    setActiveIndex(Math.min(Math.max(index, 0), steps.length - 1));
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') nextIndex = Math.min(index + 1, steps.length - 1);
    if (event.key === 'ArrowLeft') nextIndex = Math.max(index - 1, 0);
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = steps.length - 1;

    if (nextIndex === null) return;

    event.preventDefault();
    selectStep(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  const navButtonClass =
    'glass-chip inline-flex items-center gap-1.5 rounded-control px-3 py-2 text-sm font-semibold text-foreground transition-colors duration-300 hover:border-signal/60 hover:text-pink-text disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-white/20 disabled:hover:text-foreground';

  return (
    <section id="workflow" className="relative scroll-mt-16 px-4 py-24 sm:px-6 lg:px-8">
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
          className="mx-auto mb-12 max-w-2xl text-center text-lg text-on-sky"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Berikut adalah proses yang saya ikuti untuk memastikan project Anda berjalan dengan sukses.
        </motion.p>

        <div className="glass-panel p-5 sm:p-6">
          {/* Rel langkah horizontal */}
          <div className="snap-x snap-mandatory overflow-x-auto pb-2">
            <div className="relative min-w-[720px] lg:min-w-0">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[calc(100%/12)] right-[calc(100%/12)] top-5 h-0.5 -translate-y-1/2 rounded-full bg-line"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[calc(100%/12)] right-[calc(100%/12)] top-5 h-0.5 -translate-y-1/2 origin-left rounded-full bg-signal shadow-[0_0_14px_rgba(255,61,154,0.8)] transition-transform duration-300"
                style={{
                  transform: `scaleX(${activeIndex / (steps.length - 1)})`,
                }}
              />

              <div role="tablist" aria-label="Langkah workflow" className="relative grid grid-cols-6 gap-2">
                {steps.map((step, index) => {
                  const status = index === activeIndex ? 'active' : index < activeIndex ? 'past' : 'future';
                  const IconComponent = step.icon;

                  return (
                    <button
                      key={step.number}
                      ref={(element) => {
                        tabRefs.current[index] = element;
                      }}
                      id={`workflow-tab-${index}`}
                      type="button"
                      role="tab"
                      aria-selected={status === 'active'}
                      aria-controls="workflow-detail"
                      tabIndex={status === 'active' ? 0 : -1}
                      onClick={() => selectStep(index)}
                      onKeyDown={(event) => handleTabKeyDown(event, index)}
                      className="group/tab flex snap-center flex-col items-center gap-2.5 rounded-control px-1 pb-2 text-center"
                    >
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-full border font-display text-sm font-bold transition-[background-color,border-color,color,box-shadow] duration-300 ${
                          status === 'active'
                            ? 'border-signal bg-signal text-[#06131C] shadow-[0_0_20px_rgba(255,61,154,0.65)]'
                            : status === 'past'
                              ? 'border-signal/50 bg-signal/15 text-pink-text'
                              : 'glass-chip text-muted group-hover/tab:border-signal/50 group-hover/tab:text-pink-text'
                        }`}
                      >
                        {step.number}
                      </span>
                      <span
                        className={`flex items-center gap-1.5 text-xs font-semibold leading-tight transition-colors duration-300 ${
                          status === 'active'
                            ? 'text-foreground'
                            : status === 'past'
                              ? 'text-pink-text'
                              : 'text-muted group-hover/tab:text-foreground'
                        }`}
                      >
                        <IconComponent className="hidden h-3.5 w-3.5 shrink-0 lg:block" aria-hidden="true" />
                        {step.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Panel detail langkah aktif */}
          <div className="mt-6 border-t border-line pt-6">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeStep.number}
                id="workflow-detail"
                role="tabpanel"
                aria-labelledby={`workflow-tab-${activeIndex}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: 'easeOut' }}
                className="flex flex-col gap-5 sm:flex-row sm:items-start"
              >
                <div className="glass-chip flex h-14 w-14 shrink-0 items-center justify-center rounded-control text-sky-deep">
                  <ActiveIcon className="h-7 w-7" aria-hidden="true" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="mb-1 font-display text-sm font-bold text-pink-text">
                    {activeStep.number} / {String(steps.length).padStart(2, '0')}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-foreground">{activeStep.title}</h3>
                  <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">
                    {activeStep.description}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2 self-end sm:self-start">
                  <button
                    type="button"
                    onClick={() => selectStep(activeIndex - 1)}
                    disabled={activeIndex === 0}
                    className={navButtonClass}
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    Sebelumnya
                  </button>
                  <button
                    type="button"
                    onClick={() => selectStep(activeIndex + 1)}
                    disabled={activeIndex === steps.length - 1}
                    className={navButtonClass}
                  >
                    Berikutnya
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
