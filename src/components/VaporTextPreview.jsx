import { useEffect, useRef, useState } from "react";

const WORDS = ["Studio", "Design", "Motion"];
const WIDTH = 300;
const HEIGHT = 118;
const CONDENSE = 1250;
const HOLD = 1350;
const DISSOLVE = 1050;
const CYCLE = CONDENSE + HOLD + DISSOLVE;
const ease = (value) => value * value * (3 - 2 * value);

export default function VaporTextPreview({ lang }) {
  const canvasRef = useRef(null);
  const [replay, setReplay] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mask = document.createElement("canvas");
    mask.width = WIDTH;
    mask.height = HEIGHT;
    const maskCtx = mask.getContext("2d", { willReadFrequently: true });
    if (!maskCtx) return;

    const font = "700 60px Arial, sans-serif";
    function configureText(context) {
      context.font = font;
      context.textAlign = "center";
      context.textBaseline = "middle";
    }
    configureText(ctx);
    configureText(maskCtx);

    const clouds = WORDS.map((word) => {
      maskCtx.clearRect(0, 0, WIDTH, HEIGHT);
      maskCtx.fillStyle = "white";
      maskCtx.fillText(word, WIDTH / 2, HEIGHT / 2 + 5);
      const pixels = maskCtx.getImageData(0, 0, WIDTH, HEIGHT).data;
      const points = [];
      for (let y = 0; y < HEIGHT; y += 2) {
        for (let x = 0; x < WIDTH; x += 2) {
          if (pixels[(y * WIDTH + x) * 4 + 3] > 90) {
            const phase = Math.sin(x * 2.13 + y * 5.71);
            points.push({ x, y, phase, drift: Math.cos(x * .31 - y * 1.63) });
          }
        }
      }
      return points;
    });

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let raf = 0;
    let start = 0;

    function solid(word, opacity = 1) {
      ctx.globalAlpha = opacity;
      ctx.fillStyle = "#e6edff";
      ctx.fillText(word, WIDTH / 2, HEIGHT / 2 + 5);
      ctx.globalAlpha = 1;
    }

    function draw(elapsed) {
      const wordIndex = Math.floor(elapsed / CYCLE) % WORDS.length;
      const phaseTime = elapsed % CYCLE;
      ctx.clearRect(0, 0, WIDTH, HEIGHT);

      if (phaseTime >= CONDENSE && phaseTime < CONDENSE + HOLD) {
        solid(WORDS[wordIndex]);
        return;
      }

      const entering = phaseTime < CONDENSE;
      const progress = entering ? phaseTime / CONDENSE : (phaseTime - CONDENSE - HOLD) / DISSOLVE;
      const spread = ease(entering ? 1 - progress : progress);
      const ink = Math.max(0, 1 - spread * 3.5);
      if (ink > 0) solid(WORDS[wordIndex], ink);

      for (const point of clouds[wordIndex]) {
        const curl = Math.sin(point.y * .09 + point.x * .025 + elapsed * .003 + point.phase * 2);
        const x = point.x + (point.drift * 38 + curl * 18) * spread;
        const y = point.y - (16 + Math.abs(point.phase) * 48) * spread;
        const alpha = (.35 + Math.abs(point.phase) * .4) * (1 - spread * .65) * (1 - ink);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = point.phase > .1 ? "#c8b2ff" : "#8daef5";
        const size = 1 + spread * 1.4;
        ctx.fillRect(x, y, size, size);
      }
      ctx.globalAlpha = 1;
    }

    function frame(now) {
      if (!start) start = now;
      draw(now - start);
      raf = requestAnimationFrame(frame);
    }

    function updatePlayback() {
      cancelAnimationFrame(raf);
      raf = 0;
      start = 0;
      ctx.clearRect(0, 0, WIDTH, HEIGHT);
      solid(WORDS[0]);
      if (visible && !motion.matches) raf = requestAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    });
    observer.observe(canvas);
    motion.addEventListener("change", updatePlayback);
    updatePlayback();

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      motion.removeEventListener("change", updatePlayback);
    };
  }, [replay]);

  return (
    <div className="cp-vapor-content">
      <canvas ref={canvasRef} width={WIDTH} height={HEIGHT} role="img" aria-label="Studio, Design, Motion vapor lettering">Studio</canvas>
      <button type="button" className="cp-text-replay" onClick={() => setReplay((value) => value + 1)}>
        {lang === "my" ? "ပြန်ဖွင့်ရန်" : "Replay"}
      </button>
    </div>
  );
}
