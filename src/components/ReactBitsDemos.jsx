import SpotlightCard from "./react-bits/SpotlightCard.jsx";
import Magnet from "./react-bits/Magnet.jsx";

export default function ReactBitsDemos({ lang, t }) {
  const demos = [
    {
      name: "Spotlight Card",
      docs: "https://reactbits.dev/components/spotlight-card",
      description: t.spotlightDemo,
      preview: (
        <SpotlightCard className="spotlight-demo" spotlightColor="#d9c4ff" intensity={0.45} proximity={0}>
          <span className="spotlight-demo-mark">Aa</span>
        </SpotlightCard>
      ),
    },
    {
      name: "Magnet",
      docs: "https://reactbits.dev/animations/magnet",
      description: t.magnetDemo,
      preview: (
        <div className="magnet-demo">
          <Magnet padding={44} magnetStrength={4} maxOffset={16}>
            <span className={`magnet-sample ${lang === "my" ? "my" : ""}`}>{t.motionSample}</span>
          </Magnet>
        </div>
      ),
    },
  ];

  return (
    <section className="react-bits-demos" aria-labelledby="react-bits-heading">
      <h3 id="react-bits-heading">React Bits</h3>
      <div className="react-bits-grid">
        {demos.map(({ name, docs, description, preview }) => (
          <article key={name} className="nm-raise-sm">
            <div aria-hidden="true">{preview}</div>
            <div className="react-bits-copy">
              <h4>{name}</h4>
              <p className={lang === "my" ? "my" : ""}>{description}</p>
              <a className={lang === "my" ? "my" : ""} href={docs} aria-label={`${t.componentDocs} · ${name}`}>
                {t.componentDocs}
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
