import { useEffect, useRef, useState, type ReactElement } from "react";

const SCENE_BACKGROUND = "/images/christmas-2026/ornamental-background.webp";
const HOTEL_LOGO = "/images/christmas-2026/virreynal-logo.png";
const SANTA_HAT = "/images/christmas-2026/santa-hat-512.png";
const INTRO_EXIT_DELAY_MS = 2800;
const MOBILE_INTRO_EXIT_DELAY_MS = 2900;
const INTRO_FADE_DURATION_MS = 250;

function Snow({ paused, enabled }: { paused: boolean; enabled: boolean }): ReactElement {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let previous = 0;
    let elapsed = 0;
    const styles = getComputedStyle(canvas);
    const color = "#f6f1e7";
    const density = Number(styles.getPropertyValue("--snow-density"));
    const fallSpeed = Number(styles.getPropertyValue("--snow-fall-speed"));
    const drift = Number(styles.getPropertyValue("--snow-drift"));
    const flakes = Array.from({ length: density }, () => {
      const depth = Math.random();
      return {
        x: Math.random(),
        y: Math.random(),
        depth,
        radius: 0.45 + depth ** 3 * 3.5,
        speed: fallSpeed * (0.4 + depth * 1.2),
        phase: Math.random() * Math.PI * 2,
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.35,
      };
    });

    const crystal = document.createElement("canvas");
    crystal.width = 64;
    crystal.height = 64;
    const crystalContext = crystal.getContext("2d");
    if (crystalContext) {
      crystalContext.translate(32, 32);
      crystalContext.strokeStyle = color;
      crystalContext.lineWidth = 1.7;
      crystalContext.lineCap = "round";
      for (let arm = 0; arm < 6; arm += 1) {
        crystalContext.rotate(Math.PI / 3);
        crystalContext.beginPath();
        crystalContext.moveTo(0, 0);
        crystalContext.lineTo(0, -25);
        crystalContext.moveTo(-6, -20);
        crystalContext.lineTo(0, -14);
        crystalContext.lineTo(6, -20);
        crystalContext.moveTo(-4, -11);
        crystalContext.lineTo(0, -7);
        crystalContext.lineTo(4, -11);
        crystalContext.stroke();
      }
    }

    const powder = document.createElement("canvas");
    powder.width = 32;
    powder.height = 32;
    const powderContext = powder.getContext("2d");
    if (powderContext) {
      const softness = powderContext.createRadialGradient(16, 16, 0, 16, 16, 15);
      softness.addColorStop(0, color);
      softness.addColorStop(0.35, color);
      softness.addColorStop(1, "transparent");
      powderContext.fillStyle = softness;
      powderContext.fillRect(0, 0, 32, 32);
    }

    const pixelRatio = Math.min(window.devicePixelRatio, 2);
    const resize = () => {
      canvas.width = Math.round(canvas.clientWidth * pixelRatio);
      canvas.height = Math.round(canvas.clientHeight * pixelRatio);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    const draw = (now: number) => {
      const delta = previous === 0 ? 0 : Math.min((now - previous) / 1000, 0.05);
      previous = now;
      if (!paused && !reduced) elapsed += delta;
      context.clearRect(0, 0, canvas.width, canvas.height);

      if (enabled) {
        for (const flake of flakes) {
          const sway = Math.sin(elapsed * 0.42 + flake.phase) * drift * (0.4 + flake.depth);
          const breeze = elapsed * drift * 0.16 * flake.depth;
          const x = ((flake.x + sway + breeze + 1) % 1) * canvas.width;
          const y = ((flake.y + elapsed * flake.speed) % 1) * (canvas.height + 24) - 12;
          const edgeFade = Math.min(1, Math.max(0, y / 32), Math.max(0, (canvas.height - y) / 32));
          const size = flake.radius * pixelRatio * 2;
          context.save();
          context.globalAlpha = (0.18 + flake.depth * 0.52) * edgeFade;
          context.translate(x, y);
          context.rotate(flake.rotation + elapsed * flake.spin);
          context.drawImage(
            flake.depth > 0.72 ? crystal : powder,
            -size / 2,
            -size / 2,
            size,
            size,
          );
          context.restore();
        }
      }

      if (!reduced && !paused && enabled) frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [paused, enabled]);

  return <canvas className="snow-layer" ref={canvasRef} aria-hidden="true" />;
}

export function ChristmasScene(): ReactElement | null {
  const [replay, setReplay] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [visible, setVisible] = useState(true);

  const skipIntro = () => {
    setLeaving(true);
    setTimeout(() => {
      setVisible(false);
      document.documentElement.classList.remove("christmas-intro-active");
    }, INTRO_FADE_DURATION_MS);
  };

  useEffect(() => {
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const isMobile = window.matchMedia?.("(max-width: 767px)").matches ?? false;
    const exitDelay = reducedMotion
      ? 0
      : isMobile
        ? MOBILE_INTRO_EXIT_DELAY_MS
        : INTRO_EXIT_DELAY_MS;
    const fadeDuration = reducedMotion ? 0 : INTRO_FADE_DURATION_MS;
    document.documentElement.classList.add("christmas-intro-active");
    const exitTimer = window.setTimeout(() => setLeaving(true), exitDelay);
    const removeTimer = window.setTimeout(() => {
      setVisible(false);
      document.documentElement.classList.remove("christmas-intro-active");
    }, exitDelay + fadeDuration);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
      document.documentElement.classList.remove("christmas-intro-active");
    };
  }, []);

  if (!visible) return null;

  return (
    <section
      className={`christmas-scene christmas-scene--intro${leaving ? " christmas-scene--leaving" : ""}`}
      aria-label="Bienvenida navideña del Hotel Suites Virreynal"
      onClick={skipIntro}
    >
      <img src={SCENE_BACKGROUND} className="scene-background" alt="" aria-hidden="true" />
      <Snow paused={false} enabled />
      <div className="scene-header">
        <span className="hotel-label">HOTEL &amp; SUITES</span>
      </div>
      <div className="identity-stage">
        <div className="logo-stage">
          <div className="lettering-reveal">
            <img src={HOTEL_LOGO} className="hotel-logo" alt="Hotel Suites Virreynal" />
            <img src={HOTEL_LOGO} className="lettering-sheen" alt="" aria-hidden="true" />
          </div>
          <button
            type="button"
            className="hat-hit"
            onClick={() => setReplay((value) => value + 1)}
            aria-label="Mover el gorro"
            title="Mover el gorro"
          >
            <span className="hat-entrance">
              <span key={replay} className={replay > 0 ? "hat-touch" : "hat-rest"}>
                <span className="hat-breeze">
                  <img src={SANTA_HAT} className="santa-hat" alt="" />
                </span>
              </span>
            </span>
          </button>
          {replay > 0 ? (
            <div key={replay} className="hat-snow-release" aria-hidden="true">
              {Array.from({ length: 8 }, (_, index) => (
                <span key={index} />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
