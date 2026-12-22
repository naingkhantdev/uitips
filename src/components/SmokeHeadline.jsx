export default function SmokeHeadline({ text, lang, className, as: Element = "h1" }) {
  const words = text.split(/(\s+)/u);
  let index = 0;

  return (
    <Element className={className} aria-label={text}>
      <span aria-hidden="true">
        {words.map((word, wordIndex) => {
          if (/^\s+$/u.test(word)) return word;

          // Keep Myanmar words intact so their combining marks shape correctly.
          const units = lang === "my" ? [word] : Array.from(word);

          return (
            <span className="smoke-word" key={wordIndex}>
              {units.map((unit, unitIndex) => (
                <span
                  className="smoke-letter"
                  key={unitIndex}
                  data-smoke={unit}
                  style={{ "--smoke-delay": `${index++ * (lang === "my" ? 140 : 45)}ms` }}
                >
                  <span className="smoke-letter-ink">{unit}</span>
                </span>
              ))}
            </span>
          );
        })}
      </span>
    </Element>
  );
}
