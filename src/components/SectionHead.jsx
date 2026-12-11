export default function SectionHead({ title, count, intro, lang }) {
  const my = lang === "my";

  return (
    <div className="mb-6 grid gap-2">
      <div className="flex flex-wrap items-baseline gap-x-3">
        <h2
          className={
            my
              ? "my m-0 text-[24px] leading-[1.5] font-semibold text-ink"
              : "m-0 text-[30px] leading-[1.1] font-bold tracking-[-.03em] text-ink"
          }
        >
          {title}
        </h2>
        {count && <span className="num text-[12px] text-ink-3">{count}</span>}
      </div>
      <p
        className={`m-0 max-w-[68ch] text-[14px] text-ink-2 ${my ? "my" : ""}`}
      >
        {intro}
      </p>
    </div>
  );
}
