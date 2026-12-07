import { PRACTICE_INFO } from '../data/practiceData';

export default function StickyHeader({ onNavigateHome }) {
  return (
    <header className="shrink-0 z-20 bg-light-surface-variant/65 backdrop-blur-sm px-page-margin py-2.5 flex items-center justify-between border-b border-light-outline-variant/40">
      <button
        type="button"
        onClick={onNavigateHome}
        className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
        aria-label="Dolphin Angel Wings Home"
      >
        <img
          src="/images/logo.png"
          alt={`${PRACTICE_INFO.brand} — ${PRACTICE_INFO.subtitle}`}
          className="h-9 w-auto max-w-[210px] object-contain"
        />
      </button>

      <a
        href={PRACTICE_INFO.phoneHref}
        aria-label={`Call Susanna Joy at ${PRACTICE_INFO.phoneDisplay}`}
        className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest/90 text-light-primary shadow-xs transition-colors duration-state-change ease-out hover:bg-light-surface-container-lowest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
      >
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
          call
        </span>
      </a>
    </header>
  );
}
