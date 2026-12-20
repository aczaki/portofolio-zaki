import type { CSSProperties } from 'react';
import { INTRO_TIMING } from '../lib/intro';

const words = ['Achmad', 'Zaki'];
const totalLetters = words.reduce((count, word) => count + word.length, 0);

const introStyle = {
  '--intro-letters-start': `${INTRO_TIMING.lettersStartMs}ms`,
  '--intro-letter-step': `${INTRO_TIMING.letterStepMs}ms`,
  '--intro-letter-rise': `${INTRO_TIMING.letterRiseMs}ms`,
  '--intro-dot-in': `${INTRO_TIMING.dotInMs}ms`,
  '--intro-count-delay': `${INTRO_TIMING.countDelayMs}ms`,
  '--intro-count-duration': `${INTRO_TIMING.countDurationMs}ms`,
  '--intro-flash': `${INTRO_TIMING.flashMs}ms`,
  '--intro-dot-delay': `${INTRO_TIMING.lettersStartMs + (totalLetters - 1) * INTRO_TIMING.letterStepMs + INTRO_TIMING.dotLandingOffsetMs}ms`,
  '--intro-exit-delay': `${INTRO_TIMING.exitDelayMs}ms`,
  '--intro-exit-duration': `${INTRO_TIMING.exitDurationMs}ms`,
} as CSSProperties;

export default function Intro() {
  let letterIndex = 0;

  return (
    <div className="intro" data-intro-root aria-hidden="true" style={introStyle}>
      <div className="intro-center">
        <p className="intro-title">
          {words.map((word) => (
            <span key={word} className="intro-word">
              {word.split('').map((char) => {
                const index = letterIndex++;
                return (
                  <span key={index} className="intro-letter-mask">
                    <span className="intro-letter" style={{ '--i': index } as CSSProperties}>
                      {char}
                    </span>
                  </span>
                );
              })}
            </span>
          ))}
          <span className="intro-dot" />
        </p>

        <div className="intro-meter">
          <div className="intro-progress">
            <span className="intro-progress-fill" />
          </div>
          <span className="intro-counter" />
        </div>
      </div>
    </div>
  );
}
