const TABS = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'readings', label: 'Readings', icon: 'auto_awesome' },
  { id: 'book', label: 'Book', icon: 'calendar_month' },
  { id: 'about', label: 'About', icon: 'person' },
];

export default function BottomNav({ activeTab, onSelectTab }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex justify-center px-4 pt-6 pb-[calc(1rem+env(safe-area-inset-bottom))] bg-gradient-to-t from-light-surface/60 via-light-surface/50 to-transparent">
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto w-full rounded-full bg-light-surface-container-lowest/95 backdrop-blur-md border border-light-outline-variant/40 shadow-[0_8px_28px_-4px_rgba(51,26,86,0.18)] p-1.5"
      >
        <div className="grid grid-cols-4 gap-1">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-0.5 py-2 px-1 rounded-full transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  isActive
                    ? 'bg-light-surface-variant/85 text-light-primary font-bold'
                    : 'text-light-on-surface-variant hover:text-light-primary hover:bg-light-surface-container-low/60'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[21px] ${isActive ? 'filled' : ''}`}
                  aria-hidden="true"
                >
                  {tab.icon}
                </span>
                <span className="font-label text-[11px] leading-tight tracking-[0.01em]">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
