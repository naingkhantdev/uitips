export default function ComboPreview({ combo }) {
  const [background, ink, accent] = combo.colors;
  const [heading, body] = combo.sample;

  return (
    <div
      className="combo-specimen"
      lang="en"
      style={{
        backgroundColor: combo.sampleBackground ?? background,
        borderRadius: combo.radius,
        color: combo.sampleInk ?? ink,
        "--combo-specimen-accent": accent,
      }}
    >
      <p
        className="combo-specimen-heading"
        style={{ fontFamily: `"${combo.head}", var(--sans)`, fontStyle: combo.sampleItalic ? "italic" : undefined }}
      >
        {heading}
      </p>
      <p className="combo-specimen-body" style={{ fontFamily: `"${combo.body}", var(--sans)` }}>
        {body}
      </p>
    </div>
  );
}
