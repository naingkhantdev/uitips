import { useEffect, useRef } from "react";

export default function Tabs({ tabs, active, onChange, onActivate, lang }) {
  const my = lang === "my";
  const sectionsLabel = my ? "ကဏ္ဍများ" : "Sections";
  const tabsRef = useRef(null);

  useEffect(() => {
    const rail = tabsRef.current;
    const selected = rail?.querySelector('[aria-selected="true"]');
    if (!selected) return;

    function keepSelectedVisible() {
      const railBounds = rail.getBoundingClientRect();
      const tabBounds = selected.getBoundingClientRect();
      if (tabBounds.left < railBounds.left) {
        rail.scrollLeft += tabBounds.left - railBounds.left;
      } else if (tabBounds.right > railBounds.right) {
        rail.scrollLeft += tabBounds.right - railBounds.right;
      }
    }

    keepSelectedVisible();
    const observer = new ResizeObserver(keepSelectedVisible);
    observer.observe(rail);
    return () => observer.disconnect();
  }, [active, lang]);

  function handleKeyDown(event, index) {
    const positions = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      ArrowUp: (index + tabs.length - 1) % tabs.length,
      ArrowDown: (index + 1) % tabs.length,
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
    <nav className="site-navigation" aria-label={sectionsLabel}>
      <div ref={tabsRef} className="section-tabs" role="tablist" aria-label={sectionsLabel}>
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
    </nav>
  );
}
