import { useEffect, useRef } from "react";

export default function Tabs({ tabs, active, onChange, onActivate, lang }) {
  const rowRef = useRef(null);
  const activeRef = useRef(null);

  useEffect(() => {
    const row = rowRef.current;
    const item = activeRef.current;
    if (!row || !item) return;
    const bounds = row.getBoundingClientRect();
    const pill = item.getBoundingClientRect();
    if (pill.left < bounds.left || pill.right > bounds.right) {
      row.scrollLeft += pill.left - bounds.left - (bounds.width - pill.width) / 2;
    }
  }, [active, lang]);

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
      <div
        ref={rowRef}
        className="section-tabs"
        role="tablist"
        aria-label={lang === "my" ? "ကဏ္ဍများ" : "Sections"}
      >
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            ref={active === tab.id ? activeRef : null}
            id={`tab-${tab.id}`}
            type="button"
            role="tab"
            tabIndex={active === tab.id ? 0 : -1}
            aria-selected={active === tab.id}
            aria-controls="section-content"
            className={lang === "my" ? "my" : ""}
            onClick={() => onActivate(tab.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            <span className="section-tab-label">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
