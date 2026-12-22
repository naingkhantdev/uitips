import { useEffect, useRef, useState } from "react";
import SmokeHeadline from "./SmokeHeadline.jsx";
import StippleType from "./StippleType.jsx";
import VaporTextPreview from "./VaporTextPreview.jsx";

/**
 * Live, usable specimens for the Components tab. Where the component allows
 * it they carry the same word as every other specimen on the site - "Studio"
 * - so the behaviour is the only thing that changes.
 *
 * Styling lives in styles/components.css (class-driven, like the swatches and
 * effects). Everything here is original code with no animation library; the
 * point of the tab is that each one is small enough to understand.
 *
 * Motion that plays by itself stops under prefers-reduced-motion: the global
 * rule handles CSS, and `reducedMotion()` handles the JS-timed ones. Each base
 * state is written to read as a finished still.
 */
const WORD = "Studio";
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Pointer position relative to the element that is handling the event. */
function pointerIn(e) {
  const r = e.currentTarget.getBoundingClientRect();
  return { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height };
}

/* ── Text ──────────────────────────────────────────────────────── */

function SplitText() {
  return (
    <span className="cp-ttl cp-split-word">
      {[...WORD].map((ch, i) => (
        <span key={i} style={{ "--i": i }}>{ch}</span>
      ))}
    </span>
  );
}

function SmokeText({ lang }) {
  const [replay, setReplay] = useState(0);

  return (
    <div className="cp-text-demo">
      <SmokeHeadline key={replay} as="span" text={WORD} lang="en" className="cp-ttl" />
      <button type="button" className="cp-text-replay" onClick={() => setReplay((value) => value + 1)}>
        {lang === "my" ? "ပြန်ဖွင့်ရန်" : "Replay"}
      </button>
    </div>
  );
}

function CipherReveal({ lang }) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@%";
  const characters = Array.from(WORD);
  const finalFrame = 4 + characters.length * 3;
  const [frame, setFrame] = useState(finalFrame);
  const [replay, setReplay] = useState(0);

  useEffect(() => {
    if (reducedMotion()) {
      setFrame(finalFrame);
      return;
    }

    let next = 0;
    setFrame(next);
    const timer = setInterval(() => {
      next += 1;
      setFrame(next);
      if (next >= finalFrame) clearInterval(timer);
    }, 50);
    return () => clearInterval(timer);
  }, [replay, finalFrame]);

  const locked = Math.max(0, Math.floor((frame - 4) / 3));

  return (
    <div className="cp-text-demo cp-cipher-content">
      <span className="cp-cipher-word" role="img" aria-label={WORD}>
        {characters.map((character, index) => (
          <span key={index} aria-hidden="true" className={index < locked ? "is-decoded" : ""}>
            {index < locked ? character : alphabet[(frame * 13 + index * 17) % alphabet.length]}
          </span>
        ))}
      </span>
      <button type="button" className="cp-text-replay" onClick={() => setReplay((value) => value + 1)}>
        {lang === "my" ? "ပြန်ဖွင့်ရန်" : "Replay"}
      </button>
    </div>
  );
}

function ScrambleText() {
  const GLYPHS = "!<>-_/[]{}=+*^?#01";
  const [text, setText] = useState(WORD);
  const timer = useRef(0);

  const run = () => {
    if (reducedMotion()) return;
    clearInterval(timer.current);
    let frame = 0;
    timer.current = setInterval(() => {
      frame += 1;
      const solved = Math.floor(frame / 3);
      setText(
        [...WORD]
          .map((ch, i) => (i < solved ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join("")
      );
      if (solved >= WORD.length) clearInterval(timer.current);
    }, 45);
  };

  useEffect(() => {
    run();
    return () => clearInterval(timer.current);
  }, []);

  return (
    <div className="cp-fill" onPointerEnter={run}>
      <span className="cp-ttl cp-scramble-word">{text}</span>
    </div>
  );
}

function Typewriter() {
  const WORDS = [WORD, "Design", "Motion"];
  const [s, setS] = useState({ w: 0, len: WORD.length, del: false });

  useEffect(() => {
    if (reducedMotion()) return undefined;
    const word = WORDS[s.w];
    let delay = s.del ? 45 : 90;
    let next;
    if (!s.del && s.len === word.length) {
      delay = 1400;
      next = { ...s, del: true };
    } else if (s.del && s.len === 0) {
      delay = 250;
      next = { w: (s.w + 1) % WORDS.length, len: 0, del: false };
    } else {
      next = { ...s, len: s.len + (s.del ? -1 : 1) };
    }
    const id = setTimeout(() => setS(next), delay);
    return () => clearTimeout(id);
  }, [s]);

  return (
    <span className="cp-ttl">
      {WORDS[s.w].slice(0, s.len)}
      <i className="cp-caret" />
    </span>
  );
}

function CircularText() {
  return (
    <>
      <svg viewBox="0 0 120 120" focusable="false">
        <defs>
          <path id="cp-ring-path" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1 -92 0" />
        </defs>
        <text>
          <textPath href="#cp-ring-path">STUDIO · DESIGN · MOTION · SCROLL · </textPath>
        </text>
      </svg>
      <span className="cp-ring-core">View</span>
    </>
  );
}

/* ── Cursor & micro-interaction ────────────────────────────────── */

function SpotlightCard() {
  const onMove = (e) => {
    const { x, y } = pointerIn(e);
    e.currentTarget.style.setProperty("--x", `${x}px`);
    e.currentTarget.style.setProperty("--y", `${y}px`);
  };
  return (
    <div className="cp-spot-card" onPointerMove={onMove}>
      <span className="cp-ttl">{WORD}</span>
      <span className="cp-btn">View</span>
    </div>
  );
}

function TiltCard() {
  const onMove = (e) => {
    const { x, y, w, h } = pointerIn(e);
    const s = e.currentTarget.style;
    s.setProperty("--ry", `${(x / w - 0.5) * 22}deg`);
    s.setProperty("--rx", `${(0.5 - y / h) * 22}deg`);
    s.setProperty("--gx", `${(x / w) * 100}%`);
    s.setProperty("--gy", `${(y / h) * 100}%`);
  };
  const onLeave = (e) => {
    const s = e.currentTarget.style;
    s.setProperty("--ry", "0deg");
    s.setProperty("--rx", "0deg");
  };
  return (
    <div className="cp-fill" onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="cp-tilt-card">
        <span className="cp-ttl">{WORD}</span>
        <span className="cp-btn">View</span>
      </div>
    </div>
  );
}

function MagneticButton() {
  const onMove = (e) => {
    const { x, y, w, h } = pointerIn(e);
    const dx = x - w / 2;
    const dy = y - h / 2;
    const near = Math.hypot(dx, dy) < 110;
    e.currentTarget.style.setProperty("--mx", `${near ? dx * 0.35 : 0}px`);
    e.currentTarget.style.setProperty("--my", `${near ? dy * 0.35 : 0}px`);
  };
  const onLeave = (e) => {
    e.currentTarget.style.setProperty("--mx", "0px");
    e.currentTarget.style.setProperty("--my", "0px");
  };
  return (
    <div className="cp-fill" onPointerMove={onMove} onPointerLeave={onLeave}>
      <span className="cp-magnet-btn">View {WORD}</span>
    </div>
  );
}

function ClickSpark() {
  const [bursts, setBursts] = useState([]);
  const nextId = useRef(0);

  const onDown = (e) => {
    if (reducedMotion()) return;
    const { x, y } = pointerIn(e);
    nextId.current += 1;
    setBursts((list) => [...list, { id: nextId.current, x, y }]);
  };
  const remove = (id) => setBursts((list) => list.filter((b) => b.id !== id));

  return (
    <div className="cp-fill cp-spark-area" onPointerDown={onDown}>
      <span className="cp-ttl">{WORD}</span>
      {bursts.map((b) => (
        <span key={b.id} className="cp-burst" style={{ left: b.x, top: b.y }}>
          {Array.from({ length: 8 }, (_, i) => (
            <i
              key={i}
              style={{ "--a": `${i * 45}deg` }}
              onAnimationEnd={i === 0 ? () => remove(b.id) : undefined}
            />
          ))}
        </span>
      ))}
    </div>
  );
}

function Dock() {
  const TILES = ["#FF6B6B", "#FFB347", "#4FD1A5", "#4FA8FF", "#B388FF"];
  const refs = useRef([]);
  const [mouse, setMouse] = useState(null);

  /* offsetLeft ignores transforms, so the centres hold still while the
     icons scale and the magnification cannot feed back into itself. */
  const scaleFor = (i) => {
    const el = refs.current[i];
    if (mouse === null || !el) return 1;
    const dist = Math.abs(mouse - (el.offsetLeft + el.offsetWidth / 2));
    return 1 + 0.5 * Math.max(0, 1 - dist / 90);
  };

  return (
    <div
      className="cp-dock-bar"
      onPointerMove={(e) => setMouse(pointerIn(e).x)}
      onPointerLeave={() => setMouse(null)}
    >
      {TILES.map((color, i) => (
        <i
          key={color}
          ref={(el) => { refs.current[i] = el; }}
          style={{ background: color, transform: `scale(${scaleFor(i)})` }}
        />
      ))}
    </div>
  );
}

/* ── Background ────────────────────────────────────────────────── */

function DotGrid() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const GAP = 16;
    const m = { x: 0, y: 0, k: 0, target: 0 };
    let w = 0;
    let h = 0;
    let raf = 0;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) {
          const p = m.k * Math.max(0, 1 - Math.hypot(x - m.x, y - m.y) / 70);
          ctx.fillStyle = `rgba(${Math.round(90 + 165 * p)},${Math.round(110 + 145 * p)},255,${0.35 + 0.65 * p})`;
          ctx.beginPath();
          ctx.arc(x, y, 1.2 + p * 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };
    /* Only animates while the glow is changing; idle costs nothing. */
    const tick = () => {
      m.k += (m.target - m.k) * 0.14;
      draw();
      raf = Math.abs(m.target - m.k) > 0.005 ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (raf) return;
      raf = requestAnimationFrame(tick);
    };
    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      m.x = e.clientX - r.left;
      m.y = e.clientY - r.top;
      m.target = 1;
      wake();
    };
    const onLeave = () => {
      m.target = 0;
      wake();
    };
    const resize = new ResizeObserver(() => {
      const dpr = window.devicePixelRatio || 1;
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    });

    resize.observe(canvas);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="cp-dots-canvas" />
      <span className="cp-ttl cp-over">{WORD}</span>
    </>
  );
}

function Meteors() {
  return (
    <>
      {[0, 1, 2, 3, 4, 5].map((i) => <i key={i} className="cp-meteor" style={{ "--i": i }} />)}
      <span className="cp-ttl cp-over">{WORD}</span>
    </>
  );
}

function MovingGrid() {
  return (
    <>
      <i />
      <span className="cp-ttl cp-over">{WORD}</span>
    </>
  );
}

/* ── Layout & scroll ───────────────────────────────────────────── */

function Marquee() {
  const WORDS = [WORD, "Design", "Motion", "Type", "Colour", "Layout"];
  return (
    <div className="cp-marquee-mask">
      <div className="cp-marquee-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="cp-marquee-set">
            {WORDS.map((word) => <span key={word}>{word}</span>)}
          </div>
        ))}
      </div>
    </div>
  );
}

function ScrollReveal() {
  const LINES = [WORD, "Design", "Motion", "Type", "Colour", "Layout", "Grid", "Depth"];
  return (
    <div className="cp-scroller cp-reveal-list" tabIndex={0} role="region" aria-label="Scroll reveal demo">
      {LINES.map((line) => <p key={line}>{line}</p>)}
    </div>
  );
}

function StickyStack() {
  const CARDS = [
    [WORD, "#1B44D8"],
    ["Design", "#7C3AED"],
    ["Motion", "#DB2777"],
    ["Launch", "#EA7A12"]
  ];
  return (
    <div className="cp-scroller cp-stack-list" tabIndex={0} role="region" aria-label="Sticky card stack demo">
      {CARDS.map(([label, color], i) => (
        <div key={label} className="cp-stack-card" style={{ "--i": i, background: color }}>
          {label}
        </div>
      ))}
    </div>
  );
}

function Gallery() {
  const PANELS = [
    [WORD, "linear-gradient(160deg,#FF7A18,#AF002D)"],
    ["Design", "linear-gradient(160deg,#22D3EE,#1B44D8)"],
    ["Motion", "linear-gradient(160deg,#B388FF,#5B21B6)"],
    ["Type", "linear-gradient(160deg,#4FD1A5,#065F46)"]
  ];
  return (
    <div className="cp-gallery-row">
      {PANELS.map(([label, background]) => (
        <div key={label} className="cp-panel" style={{ background }}>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

function CommandPalette() {
  const COMMANDS = ["Open Studio", "New design", "Search motion", "Toggle theme", "Export colours", "Copy link"];
  const [query, setQuery] = useState("");
  const [sel, setSel] = useState(0);

  const hits = COMMANDS.filter((c) => c.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 4);
  const active = Math.min(sel, Math.max(hits.length - 1, 0));

  const onKey = (e) => {
    if (!hits.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel((active + 1) % hits.length);
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((active - 1 + hits.length) % hits.length);
    }
  };

  return (
    <div className="cp-palette-box">
      <input
        value={query}
        onChange={(e) => { setQuery(e.target.value); setSel(0); }}
        onKeyDown={onKey}
        placeholder="Type a command..."
        aria-label="Command palette demo"
      />
      <ul>
        {hits.map((cmd, i) => (
          <li key={cmd} className={i === active ? "on" : ""} onPointerEnter={() => setSel(i)}>{cmd}</li>
        ))}
        {!hits.length && <li className="none">No results</li>}
      </ul>
    </div>
  );
}

function SlidingTabs() {
  const TABS = ["Studio", "Design", "Motion"];
  const [on, setOn] = useState(0);
  return (
    <div className="cp-tabs-bar" style={{ "--on": on }}>
      <i className="cp-tabs-pill" />
      {TABS.map((tab, i) => (
        <button key={tab} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>
          {tab}
        </button>
      ))}
    </div>
  );
}

const PREVIEWS = {
  split: SplitText,
  smoketext: SmokeText,
  cipher: CipherReveal,
  stipple: StippleType,
  vapor: VaporTextPreview,
  scramble: ScrambleText,
  type: Typewriter,
  ring: CircularText,
  spotcard: SpotlightCard,
  tilt: TiltCard,
  magnet: MagneticButton,
  spark: ClickSpark,
  dock: Dock,
  dots: DotGrid,
  meteors: Meteors,
  floor: MovingGrid,
  marquee: Marquee,
  reveal: ScrollReveal,
  stack: StickyStack,
  gallery: Gallery,
  palette: CommandPalette,
  tabs: SlidingTabs
};

/* These contain real controls or a keyboard-scrollable region, so they stay
   in the accessibility tree. The rest are decoration. */
const OPERABLE = new Set(["smoketext", "cipher", "stipple", "vapor", "reveal", "stack", "palette", "tabs"]);

export default function ComponentPreview({ id, lang }) {
  const Preview = PREVIEWS[id];
  return (
    <div className={`cp cp-${id}`} aria-hidden={OPERABLE.has(id) ? undefined : "true"}>
      <Preview lang={lang} />
    </div>
  );
}
