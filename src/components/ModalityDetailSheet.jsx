import { useEffect } from 'react';

export default function ModalityDetailSheet({ modality, onClose, onBookModality }) {
  useEffect(() => {
    if (!modality) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [modality, onClose]);

  if (!modality) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-[2px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modality-sheet-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[390px] max-h-[88vh] overflow-y-auto bg-light-surface-container-lowest rounded-t-xl sm:rounded-lg shadow-2xl p-gutter-lg flex flex-col gap-gutter-md animate-sheet-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-gutter-md">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                {modality.icon}
              </span>
            </div>
            <div>
              <h2
                id="modality-sheet-title"
                className="font-title text-title-lg text-light-on-surface"
              >
                {modality.name}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {modality.duration} • {modality.formats}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface-variant flex items-center justify-center hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-light-secondary-container text-light-on-secondary-container px-gutter-sm py-1 font-label text-label-md">
            {modality.price}
          </span>
          <span className="inline-flex items-center rounded-full bg-light-surface-container-low text-light-on-surface-variant px-gutter-sm py-1 font-label text-label-md">
            Combinable (1–3 modalities)
          </span>
        </div>

        <p className="font-body text-body-lg text-light-on-surface text-pretty">
          {modality.fullDesc}
        </p>

        <div className="rounded-md bg-light-surface-container-low p-gutter-md flex flex-col gap-2">
          <h3 className="font-label text-label-lg text-light-primary">
            What to Expect
          </h3>
          <ul className="flex flex-col gap-2">
            {modality.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 font-body text-body-md text-light-on-surface-variant"
              >
                <span
                  className="material-symbols-outlined text-[18px] text-accent shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  spark
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={() => onBookModality(modality.id)}
          className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-3.5 shadow-sm transition-colors duration-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            calendar_month
          </span>
          <span className="font-label text-label-lg">Book This Reading</span>
        </button>
      </div>
    </div>
  );
}
