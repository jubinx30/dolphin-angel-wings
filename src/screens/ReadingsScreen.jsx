import { useMemo, useState } from 'react';
import { CATALOG_CATEGORIES, MODALITIES } from '../data/practiceData';

export default function ReadingsScreen({ onSelectModality, onBookModality }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredModalities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MODALITIES.filter((item) => {
      const matchesCat =
        selectedCategory === 'all' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q) ||
        item.fullDesc.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="flex flex-col gap-gutter-xs">
        <h1 className="font-display text-display-lg-mobile text-light-on-surface">
          Readings Catalog
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Explore all 12 spiritual modalities. Tap any reading for details or combine up to 3 in a 60-minute session.
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <span
          className="material-symbols-outlined text-[20px] text-light-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        >
          search
        </span>
        <input
          id="readings-search"
          name="readings-search"
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search 12 modalities (e.g., Akashic, Pet, Tarot)..."
          aria-label="Search spiritual modalities"
          className="w-full rounded-full bg-light-surface-container-lowest border border-light-outline-variant/70 pl-10 pr-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
        />
      </div>

      {/* Category Filter Chips */}
      <div
        className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar -mx-page-margin px-page-margin pb-1"
        role="tablist"
        aria-label="Filter catalog by category"
      >
        {CATALOG_CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedCategory(cat.id)}
              className={`shrink-0 inline-flex items-center rounded-full px-gutter-md py-2 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                isSelected
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container'
              }`}
            >
              <span className="font-label text-label-md">{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Modalities List */}
      {filteredModalities.length === 0 ? (
        <div className="rounded-md bg-light-surface-container-low p-gutter-xl text-center flex flex-col items-center gap-2">
          <span
            className="material-symbols-outlined text-[32px] text-light-outline"
            aria-hidden="true"
          >
            search_off
          </span>
          <p className="font-title text-title-lg text-light-on-surface">
            No matching modalities
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Try clearing your search or selecting &ldquo;All 12&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="mt-1 rounded-full bg-light-surface-container px-gutter-md py-1.5 font-label text-label-md text-light-primary"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-gutter-md">
          {filteredModalities.map((item) => (
            <article
              key={item.id}
              onClick={() => onSelectModality(item)}
              className="rounded-md bg-light-surface-container-lowest p-gutter-md shadow-[0_6px_20px_-6px_rgba(51,26,86,0.08)] flex flex-col gap-3 cursor-pointer transition-colors duration-state-change hover:bg-light-surface-container-low/40"
            >
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-full bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    {item.icon}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-title text-title-lg text-light-on-surface leading-snug">
                      {item.name}
                    </h2>
                    <span className="material-symbols-outlined text-[18px] text-light-outline shrink-0 mt-1" aria-hidden="true">
                      chevron_right
                    </span>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
                    {item.duration} • {item.price}
                  </p>
                </div>
              </div>

              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {item.shortDesc}
              </p>

              <div className="flex items-center justify-between pt-1">
                <span className="font-label text-label-sm text-light-secondary">
                  Tap for full description
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onBookModality(item.id);
                  }}
                  className="inline-flex items-center justify-center rounded-full bg-light-surface-container text-light-primary px-gutter-md py-1.5 font-label text-label-md hover:bg-light-surface-container-high transition-colors"
                >
                  Book Reading
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
