export default function Tabs({ tabs, active, onChange, onActivate, lang }) {
  const my = lang === "my";
  const sectionsLabel = my ? "ကဏ္ဍများ" : "Sections";

  function handleKeyDown(event, index) {
    const positions = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    const next = positions[event.key];
    if (typeof next !== "number") return;

    event.preventDefault();
    onChange(tabs[next].id);
    event.currentTarget.parentElement.children[next].focus();
  }

  return (
    <div className="site-navigation">
      <div className="section-tabs" role="tablist" aria-label={sectionsLabel}>
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            type="button"
            role="tab"
            tabIndex={active === tab.id ? 0 : -1}
            aria-selected={active === tab.id}
            aria-controls="section-content"
            className={my ? "my" : ""}
            onClick={() => onActivate(tab.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <label className={`section-picker ${my ? "my" : ""}`}>
        <span>{sectionsLabel}</span>
        <select
          value={active}
          aria-controls="section-content"
          onChange={(event) => onActivate(event.target.value)}
        >
          {tabs.map((tab) => <option key={tab.id} value={tab.id}>{tab.label}</option>)}
        </select>
        <svg className="section-picker-chevron" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="m5.5 8 4.5 4.5L14.5 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </label>
    </div>
  );
}
