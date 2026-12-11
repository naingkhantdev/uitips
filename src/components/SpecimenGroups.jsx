const pad = (n) => String(n).padStart(2, "0");

/**
 * The grouped card grid shared by the Effects and Components tabs: a heading
 * per group, then one card per item with a live preview, what builds it, what
 * to watch out for and how to ask for it. `renderPreview` draws the specimen;
 * items with a `tryE` field also get a one-line "how to play with it" hint.
 */
export default function SpecimenGroups({ groups, items, renderPreview, t, my }) {
  return groups.map((group, g) => {
    const inGroup = items.filter((item) => item.g === g);
    return (
      <div key={group.e} className="mt-9 first:mt-0">
        <h3
          className={`m-0 mb-4 flex items-center gap-2.5 border-b border-rule pb-2.5 ${
            my ? "my text-[15px] font-semibold text-ink" : "text-[13px] font-semibold tracking-[-.01em] text-ink"
          }`}
        >
          {my ? group.m : group.e}
          <span className="num nm-sink px-2 py-1 font-mono text-[10px] tracking-[.08em] text-ink-3">
            {pad(inGroup.length)}
          </span>
        </h3>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4">
          {inGroup.map((item) => (
            <div key={item.id} className="nm-raise-sm flex flex-col gap-3 p-4">
              <b className={`m-0 text-[13.5px] leading-[1.3] font-semibold text-ink ${my ? "my text-[14px]" : ""}`}>
                {my ? item.mn : item.n}
              </b>

              <div className="overflow-hidden rounded-[10px] shadow-[inset_0_0_0_1px_var(--nm-rule)]">
                {renderPreview(item)}
              </div>

              {item.tryE && (
                <span className={`label ${my ? "label-my" : ""}`}>{my ? item.tryM : item.tryE}</span>
              )}

              <span className={`text-[12.5px] leading-[1.5] text-ink-2 ${my ? "my" : ""}`}>
                {my ? item.m : item.e}
              </span>

              <div className="flex flex-col gap-1">
                <span className={`label ${my ? "label-my" : ""}`}>{t.fxBuilt}</span>
                <code className="font-mono text-[10.5px] leading-[1.5] text-ink-3">{item.css}</code>
              </div>

              <div className="flex flex-col gap-1">
                <span className={`label ${my ? "label-my" : ""}`}>{t.fxWatch}</span>
                <p className={`m-0 text-[12px] leading-[1.5] text-ink-2 ${my ? "my" : ""}`}>
                  {my ? item.warnM : item.warn}
                </p>
              </div>

              <div className="nm-sink mt-auto flex flex-col gap-1 px-3 py-2.5">
                <span className={`label ${my ? "label-my" : ""}`}>{t.recLbl}</span>
                <p className={`m-0 text-[11.5px] leading-[1.5] text-ink-2 ${my ? "my" : ""}`}>
                  {my ? item.recM : item.rec}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  });
}
