import { useState } from 'react';
import { HOME_CATEGORIES, MODALITIES, PRACTICE_INFO } from '../data/practiceData';

export default function HomeScreen({
  nextOpen,
  onBookSession,
  onBookNextOpen,
  onSeeAllReadings,
  onSelectModality,
}) {
  const [activeFilter, setActiveFilter] = useState('all');

  const featuredModalities = MODALITIES.filter((m) => m.featured);
  const filteredReadings =
    activeFilter === 'all'
      ? featuredModalities
      : featuredModalities.filter((m) => m.category === activeFilter);

  return (
    <div className="flex flex-col gap-section">
      {/* Practitioner Spotlight Card */}
      <section aria-label="Practitioner Spotlight">
        <article className="rounded-lg bg-light-surface-container-lowest shadow-[0_8px_24px_-6px_rgba(51,26,86,0.08)] overflow-hidden flex flex-col">
          <div className="w-full aspect-[16/9] bg-light-surface-container-low overflow-hidden">
            <img
              src={PRACTICE_INFO.portraitUrl}
              alt="Susanna Joy in her sunlit spiritual consultation sanctuary with amethyst crystal and angel figurine"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-sm">
                <span
                  role="status"
                  className="inline-flex items-center gap-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container px-gutter-sm py-1"
                >
                  <span className="font-label text-label-md">
                    {PRACTICE_INFO.location} • In-Person &amp; Zoom
                  </span>
                </span>
              </div>
              <h1 className="font-display text-display-lg-mobile text-light-on-surface text-balance pt-gutter-xs">
                Awaken Your Soul with Susanna Joy
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                PhD, ND, ESM, D.Min • Soul-2-Soul Seer &amp; Spirit Medium offering private 1-on-1 guidance for clarity and peace.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onBookSession()}
              className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-3 shadow-sm transition-colors duration-state-change ease-out hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                calendar_month
              </span>
              <span className="font-label text-label-lg">Book a 1-on-1 Session</span>
            </button>
          </div>
        </article>
      </section>

      {/* Next Available Strip */}
      <section aria-label="Next Available Appointment">
        <button
          type="button"
          onClick={onBookNextOpen}
          className="w-full text-left rounded-md bg-light-surface-container-low p-gutter-md flex items-center justify-between gap-gutter-md transition-colors duration-state-change ease-out hover:bg-light-surface-container cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <div className="flex items-start gap-gutter-md">
            <div className="pt-1.5 shrink-0">
              <span
                role="status"
                aria-label={nextOpen ? 'Booking open' : 'No open slots'}
                className={`inline-block w-2.5 h-2.5 rounded-full ${
                  nextOpen ? 'bg-light-primary' : 'bg-light-outline'
                }`}
              />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-body text-title-md text-light-on-surface tabular-nums">
                {nextOpen
                  ? `Next open: ${nextOpen.day.dayName}, ${nextOpen.slot}`
                  : 'All upcoming slots are reserved'}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {nextOpen
                  ? '60 min • Studio, Phone, or Zoom'
                  : 'Tap to view schedule or call Susanna Joy'}
              </p>
            </div>
          </div>
          <span
            className="material-symbols-outlined text-[20px] text-light-primary shrink-0"
            aria-hidden="true"
          >
            arrow_forward
          </span>
        </button>
      </section>

      {/* Featured Readings & Filter Chips */}
      <section aria-label="Reading Categories" className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Featured Readings
          </h2>
          <button
            type="button"
            onClick={onSeeAllReadings}
            className="font-label text-label-md text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
          >
            See all 12
          </button>
        </div>

        <div
          className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar -mx-page-margin px-page-margin pb-1"
          role="tablist"
          aria-label="Filter readings"
        >
          {HOME_CATEGORIES.map((cat) => {
            const isSelected = activeFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(cat.id)}
                className={`shrink-0 inline-flex items-center gap-gutter-xs rounded-full px-gutter-md py-2 transition-colors duration-state-change ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${isSelected
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container'
                  }`}
              >
                <span className="font-label text-label-md">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Featured Reading Cards */}
        <div className="grid grid-cols-1 gap-gutter-md">
          {filteredReadings.map((reading) => (
            <article
              key={reading.id}
              onClick={() => onSelectModality(reading)}
              className="rounded-md bg-light-surface-container-lowest p-gutter-lg shadow-[0_8px_24px_-6px_rgba(51,26,86,0.08)] flex flex-col gap-gutter-md cursor-pointer transition-transform duration-state-change hover:-translate-y-0.5"
            >
              <div className="flex items-start justify-between gap-gutter-md">
                <header className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    {reading.name}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                    {reading.duration} • {reading.formats}
                  </p>
                </header>
                {reading.image ? (
                  <img
                    src={reading.image}
                    alt={reading.name}
                    className="w-16 h-16 rounded-sm object-cover shrink-0"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                      {reading.icon}
                    </span>
                  </div>
                )}
              </div>

              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {reading.shortDesc}
              </p>

              <footer className="flex items-center justify-between pt-gutter-xs">
                <span className="font-label text-label-lg text-light-primary tabular-nums">
                  {reading.price}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onBookSession(reading.id);
                  }}
                  className="inline-flex items-center justify-center rounded-full bg-light-surface-container text-light-primary px-gutter-md py-2 transition-colors duration-state-change ease-out hover:bg-light-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <span className="font-label text-label-md">Book Reading</span>
                </button>
              </footer>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
