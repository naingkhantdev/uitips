import Swatch from "./Swatch.jsx";

export default function StyleCard({ style, lang, cue, onOpen }) {
  const my = lang === "my";

  return (
    <button
      type="button"
      onClick={onOpen}
      className="nm-raise nm-lift group flex w-full cursor-pointer flex-col p-3 text-left"
    >
      <div className="w-full overflow-hidden rounded-[9px]">
        <Swatch style={style} />
      </div>

      <div className="flex flex-1 flex-col gap-2 px-1.5 pt-4 pb-1">
        <div className="flex items-baseline justify-between gap-2.5">
          <h3
            className={
              my
                ? "my m-0 text-[14.5px] leading-[1.55] font-semibold text-ink"
                : "m-0 text-[15px] leading-tight font-semibold tracking-[-.01em] text-ink"
            }
          >
            {my ? style.mn : style.n}
          </h3>
          <span className="num font-mono text-[10px] whitespace-nowrap text-ink-3">
            {style.era}
          </span>
        </div>

        <p
          className={
            my
              ? "my m-0 text-[14px] text-ink-2"
              : "m-0 text-[13.5px] leading-[1.5] text-ink-2"
          }
        >
          {my ? style.m : style.e}
        </p>

        <span
          className={`label ${my ? "label-my" : ""} mt-auto flex items-center gap-1.5 pt-3 after:content-['→'] group-hover:text-ink`}
        >
          {cue}
        </span>
      </div>
    </button>
  );
}
