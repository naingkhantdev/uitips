import { STYLES } from "../data/content.js";
import Swatch from "./Swatch.jsx";
import SmokeHeadline from "./SmokeHeadline.jsx";

const featuredStyles = ["trad", "glass"].map((code) => STYLES.findIndex((style) => style.c === code));
export default function Masthead({ t, lang, onExploreComponents, onOpenStyle }) {
  const my = lang === "my";
  const titleClass = my ? "masthead-title my" : "masthead-title";

  return (
    <header className="masthead">
      <div>
        <SmokeHeadline key={lang} text={t.title} lang={lang} className={titleClass} />
        <p className={`masthead-intro ${my ? "my" : ""}`}>{t.intro}</p>
        <button type="button" className={`primary-button ${my ? "my" : ""}`} onClick={onExploreComponents}>
          {t.exploreComponents}
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M4 10h11m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <figure className="featured-swatches">
        <div className="featured-swatches-grid">
          {featuredStyles.map((index) => {
            const style = STYLES[index];
            return (
              <button key={style.c} className="featured-swatch" type="button" onClick={() => onOpenStyle(index)}>
                <div className="featured-preview" aria-hidden="true">
                  <Swatch style={style} />
                </div>
                <span className={my ? "my" : ""}>{my ? style.mn : style.n}</span>
              </button>
            );
          })}
        </div>
        <figcaption className={my ? "my" : ""}>{t.featuredSwatches}</figcaption>
      </figure>
    </header>
  );
}
