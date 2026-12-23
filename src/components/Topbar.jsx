import { useEffect, useRef, useState } from "react";
import MetallicPaint from "./react-bits/MetallicPaint.jsx";
import { Close, Mail, Menu } from "@builderstack/react";
import logo from "./swatchbook-logo.svg";
import Tabs from "./Tabs.jsx";

const BRAND_NAME = "RkyDesign";
const BRAND_WORDS = [BRAND_NAME];
// The source is installed locally by the licensed React Bits Pro registry.
const [vaporModule] = Object.values(
  import.meta.glob("./**/{vapor-type,vapor-type-tw,VaporType}.{js,jsx,ts,tsx}", { eager: true }),
);
const VaporType = vaporModule?.VaporType ?? vaporModule?.default;

export default function Topbar({ lang, setLang, contactLabel, tabs, active, onChange, onActivate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);
  const my = lang === "my";

  useEffect(() => {
    if (!menuOpen) return;

    const header = headerRef.current;
    header.querySelector('[aria-selected="true"]')?.focus({ preventScroll: true });

    function closeOutside(event) {
      if (!header.contains(event.target)) setMenuOpen(false);
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    const desktop = window.matchMedia("(min-width: 1180px)");
    function closeOnDesktop(event) {
      if (event.matches) setMenuOpen(false);
    }

    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", handleEscape);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", handleEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className="topbar" data-menu-open={menuOpen}>
      <a href="#page-top" className="site-mark" aria-label={BRAND_NAME} onClick={() => setMenuOpen(false)}>
        <div className="site-logo" aria-hidden="true">
          <img className="site-logo-fallback" src={logo} alt="" width="32" height="32" />
          <MetallicPaint
            className="site-logo-paint"
            imageSrc={logo}
            color="#c8a5f4"
            density={1.5}
            scale={1}
            speed={0.65}
            mouseTilt={0.2}
            lightMode
            intro={false}
          />
        </div>
        {VaporType ? (
          <>
            <span className="sr-only">{BRAND_NAME}</span>
            <span aria-hidden="true">
              <VaporType
                words={BRAND_WORDS}
                align="start"
                condense={0.9}
                density={0.8}
                spread={0.5}
                particleSize={0.8}
                vaporColor="currentColor"
                loop={false}
                interactive={false}
                clickAdvance={false}
              />
            </span>
          </>
        ) : (
          <span>{BRAND_NAME}</span>
        )}
      </a>

      <div id="site-nav-panel" className="topbar-navigation">
        <Tabs
          tabs={tabs}
          active={active}
          onChange={onChange}
          onActivate={(id) => {
            setMenuOpen(false);
            onActivate(id, { focusPanel: menuOpen });
          }}
          lang={lang}
        />
      </div>

      <div className="topbar-actions">
        <div className="language-switch" role="group" aria-label={my ? "ဘာသာစကား" : "Language"}>
          {[["en", "EN", "English"], ["my", "မြန်မာ", "မြန်မာ"]].map(([code, label, accessibleLabel]) => (
            <button
              key={code}
              type="button"
              lang={code}
              className={code === "my" ? "my" : ""}
              aria-label={accessibleLabel}
              aria-pressed={lang === code}
              onClick={() => setLang(code)}
            >
              {label}
            </button>
          ))}
        </div>
        <a className={`topbar-contact ${my ? "my" : ""}`} href="#contact" aria-label={contactLabel} onClick={() => setMenuOpen(false)}>
          <Mail size={19} variant="linear" />
          <span>{contactLabel}</span>
        </a>
        <button
          ref={menuButtonRef}
          type="button"
          className="topbar-menu"
          aria-label={my ? (menuOpen ? "မီနူးပိတ်ရန်" : "မီနူးဖွင့်ရန်") : (menuOpen ? "Close menu" : "Open menu")}
          aria-expanded={menuOpen}
          aria-controls="site-nav-panel"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <Close size={22} variant="linear" /> : <Menu size={22} variant="linear" />}
        </button>
      </div>
    </header>
  );
}
