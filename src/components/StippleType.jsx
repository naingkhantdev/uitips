import { useEffect, useRef, useState } from "react";

const WIDTH = 300;
const HEIGHT = 118;
const PALETTE = ["#e9bc73", "#f8e5b3", "#e3909e", "#b67cc9", "#764f9b"];

export default function StippleType({ lang }) {
  const canvasRef = useRef(null);
  const [replay, setReplay] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return;

    // Sample a text mask once, so the dot field retains the original letterforms.
    context.clearRect(0, 0, WIDTH, HEIGHT);
    context.font = "700 72px Georgia, serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = "white";
    context.fillText("Studio", WIDTH / 2, HEIGHT / 2);
    const pixels = context.getImageData(0, 0, WIDTH, HEIGHT).data;
    const dots = [];

    for (let y = 0; y < HEIGHT; y += 2) {
      for (let x = 0; x < WIDTH; x += 2) {
        if (pixels[(y * WIDTH + x) * 4 + 3] > 100) {
          dots.push({ x, y, phase: Math.sin(x * 1.37 + y * 2.41) });
        }
      }
    }

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: WIDTH / 2, y: HEIGHT / 2, strength: 0 };
    let raf = 0;
    let time = 0;

    function draw() {
      context.clearRect(0, 0, WIDTH, HEIGHT);
      for (const dot of dots) {
        const dx = dot.x - pointer.x;
        const dy = dot.y - pointer.y;
        const influence = Math.max(0, 1 - Math.hypot(dx, dy) / 74) * pointer.strength;
        const twist = influence * (.95 + Math.sin(time * .07 + dot.phase) * .3);
        const x = dot.x + (dx * Math.cos(twist) - dy * Math.sin(twist) - dx) * .8;
        const y = dot.y + (dx * Math.sin(twist) + dy * Math.cos(twist) - dy) * .8;
        const ink = Math.sin(x * .047 + Math.sin(y * .1 + time * .018) * 2.1)
          + Math.cos(y * .12 - x * .028 + dot.phase * .45);
        const colorIndex = Math.min(PALETTE.length - 1, Math.floor((ink + 2) / 4 * PALETTE.length));
        context.fillStyle = PALETTE[colorIndex];
        context.beginPath();
        context.arc(x, y, .65 + (dot.phase + 1) * .16, 0, Math.PI * 2);
        context.fill();
      }
    }

    function tick() {
      time += 1;
      pointer.strength *= .955;
      draw();
      if (pointer.strength > .01 && !motion.matches) {
        raf = requestAnimationFrame(tick);
      } else {
        pointer.strength = 0;
        draw();
        raf = 0;
      }
    }

    function stir(event) {
      if (motion.matches) return;
      const bounds = canvas.getBoundingClientRect();
      pointer.x = (event.clientX - bounds.left) / bounds.width * WIDTH;
      pointer.y = (event.clientY - bounds.top) / bounds.height * HEIGHT;
      pointer.strength = 1;
      if (!raf) raf = requestAnimationFrame(tick);
    }

    draw();
    if (!motion.matches) {
      pointer.strength = .85;
      raf = requestAnimationFrame(tick);
    }
    canvas.addEventListener("pointermove", stir);
    canvas.addEventListener("pointerdown", stir);
    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointermove", stir);
      canvas.removeEventListener("pointerdown", stir);
    };
  }, [replay]);

  return (
    <div className="cp-stipple-content">
      <canvas ref={canvasRef} width={WIDTH} height={HEIGHT} role="img" aria-label="Studio in marbled stipple lettering">Studio</canvas>
      <button type="button" className="cp-text-replay" onClick={() => setReplay((value) => value + 1)}>
        {lang === "my" ? "ပြန်လှုပ်ရန်" : "Stir"}
      </button>
    </div>
  );
}
