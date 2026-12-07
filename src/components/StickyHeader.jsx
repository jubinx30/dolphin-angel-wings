import { PRACTICE_INFO } from '../data/practiceData';

export default function StickyHeader({ onNavigateHome }) {
  return (
    <header className="sticky top-0 z-20 bg-light-surface/95 backdrop-blur-sm px-page-margin py-gutter-md flex items-center justify-between border-b border-light-outline-variant/30">
      <button
        type="button"
        onClick={onNavigateHome}
        className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
        aria-label="Dolphin Angel Wings Home"
      >
        <img
          src="/images/logo.png"
          alt={`${PRACTICE_INFO.brand} — ${PRACTICE_INFO.subtitle}`}
          className="h-10 w-auto max-w-[230px] object-contain"
        />
      </button>

      <a
        href={PRACTICE_INFO.phoneHref}
        aria-label={`Call Susanna Joy at ${PRACTICE_INFO.phoneDisplay}`}
        className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-primary transition-colors duration-state-change ease-out hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
      >
        <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
          call
        </span>
      </a>
    </header>
  );
}
