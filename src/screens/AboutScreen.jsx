import { useState } from 'react';
import { FAQS, PRACTICE_INFO } from '../data/practiceData';

export default function AboutScreen({ onBookSession }) {
  const [openFaqId, setOpenFaqId] = useState('remote');

  return (
    <div className="flex flex-col gap-section">
      {/* Sanctuary Story Card */}
      <article className="rounded-lg bg-light-surface-container-lowest shadow-[0_8px_24px_-6px_rgba(51,26,86,0.08)] overflow-hidden flex flex-col">
        <div className="w-full aspect-[16/9] bg-light-surface-container-low overflow-hidden">
          <img
            src={PRACTICE_INFO.aboutPortraitUrl}
            alt="Susanna Joy seated in her sunlit spiritual sanctuary with an amethyst crystal cluster and golden angel figurine"
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-1">
            <span className="inline-flex self-start items-center rounded-full bg-light-secondary-container text-light-on-secondary-container px-gutter-sm py-1 font-label text-label-md">
              {PRACTICE_INFO.credentials}
            </span>
            <h1 className="font-display text-display-lg-mobile text-light-on-surface pt-1">
              About Susanna Joy
            </h1>
            <p className="font-body text-body-md text-light-secondary font-bold">
              Dolphin Angel Wings — Whispering Voices • {PRACTICE_INFO.location}
            </p>
          </div>

          <p className="font-body text-body-md text-light-on-surface text-pretty">
            Inspired by the joyful, heart-centered intelligence of dolphins and the gentle guidance of angelic spirit helpers, Susanna Joy has dedicated her life to helping seekers hear the quiet truth of their own soul.
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Holding doctorates in Metaphysical Science, Naturopathy (ND), Esoteric Studies (ESM), and Ministry (D.Min), Susanna blends grounded spiritual counseling with evidential Spirit Mediumship and Soul-2-Soul Seer intuition.
          </p>

          <button
            type="button"
            onClick={onBookSession}
            className="w-full rounded-full bg-light-primary text-light-on-primary py-3 font-label text-label-lg hover:bg-light-primary-container transition-colors"
          >
            Schedule a Private Reading
          </button>
        </div>
      </article>

      {/* Direct Contact Actions */}
      <section aria-label="Direct Contact" className="flex flex-col gap-gutter-sm">
        <h2 className="font-headline text-headline-md text-light-on-surface">
          Connect Directly
        </h2>
        <div className="grid grid-cols-2 gap-3">
          <a
            href={PRACTICE_INFO.phoneHref}
            className="rounded-md bg-light-surface-container-lowest p-gutter-md shadow-[0_6px_18px_-6px_rgba(51,26,86,0.08)] flex flex-col gap-1.5 hover:bg-light-surface-container-low transition-colors"
          >
            <div className="w-9 h-9 rounded-full bg-light-primary/10 text-light-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                call
              </span>
            </div>
            <span className="font-label text-label-md text-light-on-surface">
              Call Studio
            </span>
            <span className="font-body text-[13px] text-light-primary tabular-nums">
              {PRACTICE_INFO.phoneDisplay}
            </span>
          </a>

          <a
            href={PRACTICE_INFO.emailHref}
            className="rounded-md bg-light-surface-container-lowest p-gutter-md shadow-[0_6px_18px_-6px_rgba(51,26,86,0.08)] flex flex-col gap-1.5 hover:bg-light-surface-container-low transition-colors"
          >
            <div className="w-9 h-9 rounded-full bg-light-primary/10 text-light-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                mail
              </span>
            </div>
            <span className="font-label text-label-md text-light-on-surface">
              Send Email
            </span>
            <span className="font-body text-[12px] text-light-primary truncate">
              {PRACTICE_INFO.email}
            </span>
          </a>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section aria-label="Frequently Asked Questions" className="flex flex-col gap-gutter-sm">
        <h2 className="font-headline text-headline-md text-light-on-surface">
          Frequently Asked Questions
        </h2>
        <div className="flex flex-col gap-2.5">
          {FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-md bg-light-surface-container-lowest shadow-[0_4px_16px_-6px_rgba(51,26,86,0.08)] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-gutter-md flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <span className="font-title text-[18px] leading-snug text-light-on-surface">
                    {faq.question}
                  </span>
                  <span
                    className={`material-symbols-outlined text-[20px] text-light-primary shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </button>
                {isOpen && (
                  <div className="px-gutter-md pb-gutter-md pt-0 font-body text-body-md text-light-on-surface-variant text-pretty">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
