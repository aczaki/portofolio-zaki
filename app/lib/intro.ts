const EXIT_DELAY_MS = 1350;
const EXIT_DURATION_MS = 430;

export const INTRO_TIMING = {
  storageKey: 'intro-seen',
  lettersStartMs: 140,
  letterStepMs: 40,
  letterRiseMs: 520,
  dotInMs: 420,
  dotLandingOffsetMs: 160,
  countDelayMs: 200,
  countDurationMs: 950,
  flashMs: 250,
  exitDelayMs: EXIT_DELAY_MS,
  exitDurationMs: EXIT_DURATION_MS,
  totalMs: EXIT_DELAY_MS + EXIT_DURATION_MS,
} as const;

/**
 * Skrip inline yang dijalankan sebelum paint untuk menentukan apakah preloader
 * tampil (`show`), dilewati (`skip`), atau sudah selesai (`done`).
 */
export function getIntroInitScript(): string {
  const { storageKey, totalMs } = INTRO_TIMING;

  return `(function(){var d=document.documentElement;try{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||sessionStorage.getItem("${storageKey}")){d.dataset.intro="skip";return}sessionStorage.setItem("${storageKey}","1");d.dataset.intro="show";window.setTimeout(function(){d.dataset.intro="done"},${totalMs + 100})}catch(e){d.dataset.intro="skip"}})();`;
}
