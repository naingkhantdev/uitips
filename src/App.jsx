import { useEffect, useRef, useState } from "react";
import { STYLES, GROUPS, RAIL, COLOR, LIBRARIES, EFFECTS, FX_GROUPS, COMPONENTS, COMP_GROUPS, UI } from "./data/content.js";
import Topbar from "./components/Topbar.jsx";
import Masthead from "./components/Masthead.jsx";
import ComboLibrary from "./components/ComboLibrary.jsx";
import EffectPreview from "./components/EffectPreview.jsx";
import ComponentPreview from "./components/ComponentPreview.jsx";
import SpecimenGroups from "./components/SpecimenGroups.jsx";
import SectionHead from "./components/SectionHead.jsx";
import StyleCard from "./components/StyleCard.jsx";
import DetailSheet from "./components/DetailSheet.jsx";
import Rail from "./components/Rail.jsx";
import ReactBitsDemos from "./components/ReactBitsDemos.jsx";
import ContactSection from "./components/ContactSection.jsx";

const pad = (n) => String(n).padStart(2, "0");
const languageStorageKey = "rkydesign-language";

function getInitialLanguage() {
  try {
    return localStorage.getItem(languageStorageKey) === "en" ? "en" : "my";
  } catch {
    return "my";
  }
}

export default function App() {
  const [lang, setLang] = useState(getInitialLanguage);
  const [openIndex, setOpenIndex] = useState(null);
  const [tab, setTab] = useState("styles");
  const panelRef = useRef(null);
  const t = UI[lang];
  const my = lang === "my";

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(languageStorageKey, lang);
    } catch {
      // The language switch still works when browser storage is unavailable.
    }
  }, [lang]);

  const TABS = [
    { id: "styles", label: t.tabStyles },
    { id: "color", label: t.tabColor },
    { id: "combos", label: t.tabCombos },
    { id: "effects", label: t.tabEffects },
    { id: "components", label: t.tabComponents },
    { id: "resources", label: t.tabResources }
  ];

  function showSection(id, { focusPanel = false } = {}) {
    setTab(id);
    requestAnimationFrame(() => {
      if (focusPanel) panelRef.current?.focus({ preventScroll: true });
      panelRef.current?.scrollIntoView({ block: "start" });
    });
  }

  return (
    <div id="page-top" className="mx-auto max-w-[1220px] px-5 pb-20 sm:px-8">
      <Topbar
        lang={lang}
        setLang={setLang}
        contactLabel={t.contactMe}
        tabs={TABS}
        active={tab}
        onChange={setTab}
        onActivate={showSection}
      />
      <Masthead
        t={t}
        lang={lang}
        onExploreComponents={() => showSection("components", { focusPanel: true })}
        onOpenStyle={setOpenIndex}
      />

      <main ref={panelRef} id="section-panel" tabIndex={-1}>
        <div role="tabpanel" aria-labelledby={`tab-${tab}`} id="section-content" tabIndex={0}>
        {tab === "styles" && GROUPS.map((group, g) => {
          const items = STYLES.map((s, i) => [s, i]).filter(([s]) => s.g === g);
          return (
            <section key={group.e} className="pt-14">
              <SectionHead
                lang={lang}
                title={my ? group.m : group.e}
                count={pad(items.length)}
                intro={my ? group.pm : group.pe}
              />
              {/* The screen-style family is the only one that arrived in a
                  clear order, so it gets the chronology. */}
              {g === 2 && <Rail items={RAIL} lang={lang} />}
              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-5">
                {items.map(([style, i]) => (
                  <StyleCard
                    key={style.c}
                    style={style}
                    lang={lang}
                    cue={t.open}
                    onOpen={() => setOpenIndex(i)}
                  />
                ))}
              </div>
            </section>
          );
        })}

        {tab === "color" && (
          <section className="pt-14">
            <SectionHead lang={lang} title={t.colorH} count={pad(COLOR.length)} intro={t.colorP} />
            <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-4">
              {COLOR.map((c) => (
                <div key={c[0]} className="nm-raise-sm flex flex-col gap-2.5 p-4">
                  {c[4] && (
                    <div className="flex gap-1.5">
                      {c[4].map((hex) => (
                        <span
                          key={hex}
                          className="h-5 w-5 rounded-full shadow-[inset_0_0_0_1px_var(--nm-rule)]"
                          style={{ background: hex }}
                        />
                      ))}
                    </div>
                  )}
                  <b className={`m-0 text-[13.5px] font-semibold text-ink ${my ? "my text-[14px]" : ""}`}>
                    {my ? c[1] : c[0]}
                  </b>
                  <span className={`text-[12.5px] leading-[1.5] text-ink-2 ${my ? "my" : ""}`}>
                    {my ? c[3] : c[2]}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {tab === "combos" && <ComboLibrary lang={lang} t={t} />}

        {tab === "effects" && (
          <section className="pt-14">
            <SectionHead lang={lang} title={t.fxH} count={pad(EFFECTS.length)} intro={t.fxP} />

            <SpecimenGroups
              groups={FX_GROUPS}
              items={EFFECTS}
              renderPreview={(fx) => <EffectPreview id={fx.id} />}
              t={t}
              my={my}
            />
          </section>
        )}

        {tab === "components" && (
          <section className="pt-14">
            <SectionHead lang={lang} title={t.compH} intro={t.compP} />
            <ReactBitsDemos lang={lang} t={t} />
            <SpecimenGroups
              groups={COMP_GROUPS}
              items={COMPONENTS}
              renderPreview={(c) => <ComponentPreview id={c.id} lang={lang} />}
              t={t}
              my={my}
            />
          </section>
        )}

        {tab === "resources" && (
          <section className="pt-14">
            <SectionHead lang={lang} title={t.libH} count={pad(LIBRARIES.length)} intro={t.libP} />
            <div className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-4">
              {LIBRARIES.map((lib) => (
                <a
                  key={lib.n}
                  href={lib.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nm-raise-sm nm-lift group flex flex-col gap-2 p-4"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="m-0 text-[14.5px] leading-tight font-semibold tracking-[-.01em] text-ink">
                      {lib.n}
                    </h3>
                    <span className="label shrink-0 after:ml-1 after:content-['↗'] group-hover:text-ink">
                      {t.visit}
                    </span>
                  </div>
                  <p className={`m-0 text-[13px] leading-[1.5] text-ink-2 ${my ? "my" : ""}`}>
                    {my ? lib.fm : lib.fe}
                  </p>
                  <span className="num mt-auto pt-1 font-mono text-[10.5px] tracking-[.06em] text-ink-3">
                    {my ? lib.sm : lib.se}
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}
        </div>
      </main>

      <footer className="mt-16 border-t border-rule pt-10 sm:pt-14">
        <ContactSection t={t} lang={lang} />

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-5">
          <span className="font-mono text-[13px] font-semibold tracking-[.2em] text-ink uppercase">
            rkydev
          </span>
          <span className="num font-mono text-[11px] tracking-[.06em] text-ink-3">
            © {new Date().getFullYear()} rkydev. All rights reserved.
          </span>
        </div>
      </footer>

      {openIndex !== null && (
        <DetailSheet
          style={STYLES[openIndex]}
          lang={lang}
          t={t}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </div>
  );
}
