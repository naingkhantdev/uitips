import MetallicPaint from "./react-bits/MetallicPaint.jsx";
import logo from "./swatchbook-logo.svg";

const BRAND_NAME = "RkyDesign";
const BRAND_WORDS = [BRAND_NAME];
// The source is installed locally by the licensed React Bits Pro registry.
const [vaporModule] = Object.values(
  import.meta.glob("./**/{vapor-type,vapor-type-tw,VaporType}.{js,jsx,ts,tsx}", { eager: true }),
);
const VaporType = vaporModule?.VaporType ?? vaporModule?.default;

export default function Topbar({ lang, setLang, children }) {
  return (
    <div className="topbar">
      <div className="site-mark">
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
      </div>

      {children}

      <div className="language-switch" role="group" aria-label={lang === "my" ? "ဘာသာစကား" : "Language"}>
        {[["en", "English"], ["my", "မြန်မာ"]].map(([code, label]) => (
          <button
            key={code}
            type="button"
            lang={code}
            className={code === "my" ? "my" : ""}
            aria-pressed={lang === code}
            onClick={() => setLang(code)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
