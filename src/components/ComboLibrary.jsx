import { useState } from "react";
import { FiCheck, FiChevronRight, FiCopy } from "react-icons/fi";
import { COMBOS } from "../data/content.js";
import ComboPreview from "./ComboPreview.jsx";
import SectionHead from "./SectionHead.jsx";
import "../styles/combos.css";

const groups = [
  ["web", "platWeb"],
  ["mobile", "platMobile"],
  ["both", "platBoth"],
].map(([platform, label]) => ({
  platform,
  label,
  items: COMBOS.filter((combo) => combo.plat === platform),
}));

const defaultColorRoles = ["background", "text", "accent"];

function ComboDetails({ combo, lang, t }) {
  const [feedback, setFeedback] = useState(null);
  const roles = combo.colorRoles ?? defaultColorRoles;
  const brief = lang === "my" ? combo.recM : combo.rec;
  const copied = (key) => feedback?.key === key && !feedback.failed;

  async function copy(key, value) {
    try {
      await navigator.clipboard.writeText(value);
      setFeedback({ key, failed: false });
    } catch {
      setFeedback({ key, failed: true });
    }
  }

  return (
    <article className="combo-details" aria-labelledby="combo-title">
      <header className="combo-details-header">
        <div>
          <h3 id="combo-title">{lang === "my" ? combo.mn : combo.n}</h3>
          <p>{lang === "my" ? combo.m : combo.e}</p>
        </div>
        <button className="combo-copy-brief" type="button" onClick={() => copy("brief", brief)}>
          {copied("brief") ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
          {copied("brief") ? t.comboCopied : t.comboCopyBrief}
        </button>
      </header>

      {feedback?.failed && feedback.key === "brief" && <p className="combo-copy-feedback">{t.comboCopyFailed}</p>}
      <ComboPreview combo={combo} />

      <div className="combo-reference">
        <section aria-labelledby="combo-palette-title">
          <h4 id="combo-palette-title">{t.comboPalette}</h4>
          <ul className="combo-palette">
            {combo.colors.map((hex, index) => (
              <li key={hex}>
                <button
                  type="button"
                  className="combo-color"
                  aria-label={`${t.comboCopyColor} ${hex}`}
                  onClick={() => copy(hex, hex)}
                >
                  <span className="combo-color-swatch" style={{ backgroundColor: hex }} />
                  <span className="combo-color-role">{t.comboColorRoles[roles[index]]}</span>
                  <span className="combo-color-value">
                    <code>{hex}</code>
                    {copied(hex) ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {feedback?.failed && feedback.key !== "brief" && <p className="combo-copy-feedback">{t.comboCopyFailed}</p>}
        </section>

        <section aria-labelledby="combo-type-title">
          <h4 id="combo-type-title">{t.comboType}</h4>
          <dl className="combo-specs">
            <div><dt>{t.headLbl}</dt><dd>{combo.head}</dd></div>
            <div><dt>{t.bodyLbl}</dt><dd>{combo.body}</dd></div>
            <div><dt>{t.comboRadius}</dt><dd><code>{combo.radius}px</code></dd></div>
          </dl>
        </section>
      </div>

      <div className="combo-brief">
        <h4>{t.comboBrief}</h4>
        <p>{brief}</p>
      </div>

      <p role="status" className="sr-only">
        {feedback && (feedback.failed ? t.comboCopyFailed : `${t.comboCopied}${feedback.key === "brief" ? "" : ` ${feedback.key}`}`)}
      </p>
    </article>
  );
}

export default function ComboLibrary({ lang, t }) {
  const [selectedName, setSelectedName] = useState(COMBOS[0].n);
  const combo = COMBOS.find((item) => item.n === selectedName);
  const my = lang === "my";

  return (
    <section className="pt-14">
      <SectionHead lang={lang} title={t.combosH} intro={t.combosP} />

      <div className={`combo-library ${my ? "my" : ""}`}>
        <div className="combo-picker">
          <label htmlFor="combo-select">{t.comboChoose}</label>
          <select id="combo-select" value={selectedName} onChange={(event) => setSelectedName(event.target.value)}>
            {groups.map(({ platform, label, items }) => (
              <optgroup key={platform} label={t[label]}>
                {items.map((item) => <option key={item.n} value={item.n}>{my ? item.mn : item.n}</option>)}
              </optgroup>
            ))}
          </select>
        </div>

        <nav className="combo-index" aria-label={t.comboChoose}>
          {groups.map(({ platform, label, items }) => (
            <div className="combo-index-group" key={platform}>
              <p id={`combo-index-${platform}`}>{t[label]}</p>
              <ul aria-labelledby={`combo-index-${platform}`}>
                {items.map((item) => (
                  <li key={item.n}>
                    <button type="button" aria-current={item.n === selectedName ? "true" : undefined} onClick={() => setSelectedName(item.n)}>
                      <span>{my ? item.mn : item.n}</span>
                      <FiChevronRight aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <ComboDetails key={`${selectedName}-${lang}`} combo={combo} lang={lang} t={t} />
      </div>
    </section>
  );
}
