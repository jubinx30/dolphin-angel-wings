const TABS = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'readings', label: 'Readings', icon: 'auto_awesome' },
  { id: 'book', label: 'Book', icon: 'calendar_month' },
  { id: 'about', label: 'About', icon: 'person' },
];

export default function BottomNav({ activeTab, onSelectTab }) {
  return (
    <nav
      aria-label="Primary Navigation"
      className="sticky bottom-0 z-30 mt-auto w-full bg-light-surface-container-lowest/95 backdrop-blur-sm border-t border-light-outline-variant/60"
    >
      <div className="grid grid-cols-4 py-2 px-gutter-sm">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 py-1 rounded-sm transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                isActive
                  ? 'text-light-primary'
                  : 'text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[22px] ${isActive ? 'filled' : ''}`}
                aria-hidden="true"
              >
                {tab.icon}
              </span>
              <span className="font-label text-label-md">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
