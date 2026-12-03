import { Pause, Play, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { media } from "@/lib/media";

type Pose = "inline" | "timeline";

interface InlineMetrics {
  x: number;
  y: number;
  scale: number;
}

interface ItemAnimState {
  x: number;
  y: number;
  scale: number;
  angle: number;
  startX: number;
  startY: number;
  startScale: number;
  startAngle: number;
  targetX: number;
  targetY: number;
  targetScale: number;
  peakAngle: number;
  elapsedMs: number;
  durationMs: number;
  active: boolean;
}

const ITEMS = [
  {
    id: "patio",
    src: media.patioTragaluz,
    alt: "Patio central del Hotel Virreynal con tragaluz y columnas salomónicas",
  },
  {
    id: "restaurante",
    src: media.mesaTalavera,
    alt: "Mesa vestida con talavera poblana en el restaurante del hotel",
  },
  {
    id: "cafe",
    src: media.cafeManana,
    alt: "Taza de café por la mañana bajo los arcos del patio central",
  },
  {
    id: "salones",
    src: media.salonCantera,
    alt: "Chimenea de cantera tallada en los salones coloniales del hotel",
  },
  {
    id: "eventos",
    src: media.patioEvento,
    alt: "Celebración cultural en el patio del Hotel Virreynal",
  },
] as const;

const FLIP_DURATION_MS = 1500;
const DOWN_STAGGER_MS = 100;
const UP_STAGGER_MS = 50;
const HALF_FLIP_MS = 750;
const ENTRANCE_DURATION_MS = 2000;
const ENTRANCE_OFFSET_PX = 300;
const ENTRANCE_ROT_DEG = 15;

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

function cubicIn(t: number): number {
  return t * t * t;
}

function cubicOut(t: number): number {
  const inv = 1 - t;
  return 1 - inv * inv * inv;
}

function cubicInOut(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function sampleCubicBezierX(s: number, x1: number, x2: number): number {
  const inv = 1 - s;
  return 3 * inv * inv * s * x1 + 3 * inv * s * s * x2 + s * s * s;
}

function sampleCubicBezierY(s: number, y1: number, y2: number): number {
  const inv = 1 - s;
  return 3 * inv * inv * s * y1 + 3 * inv * s * s * y2 + s * s * s;
}

// Matches CSS cubic-bezier(0.2, 0.715, 0.205, 0.99)
function easeEntrance(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  let lo = 0;
  let hi = 1;
  let mid = t;
  for (let i = 0; i < 20; i++) {
    mid = (lo + hi) * 0.5;
    const x = sampleCubicBezierX(mid, 0.2, 0.205);
    if (x < t) lo = mid;
    else hi = mid;
  }
  return sampleCubicBezierY(mid, 0.715, 0.99);
}

function randomTilt(): number {
  const sign = Math.random() < 0.5 ? -1 : 1;
  return sign * (5 + Math.random() * 10);
}

function createInitialStates(): ItemAnimState[] {
  return ITEMS.map(() => ({
    x: 0,
    y: 0,
    scale: 1,
    angle: 0,
    startX: 0,
    startY: 0,
    startScale: 1,
    startAngle: 0,
    targetX: 0,
    targetY: 0,
    targetScale: 1,
    peakAngle: 0,
    elapsedMs: 0,
    durationMs: FLIP_DURATION_MS,
    active: false,
  }));
}

function applyWrapperTransform(el: HTMLDivElement | null, x: number, y: number, scale: number, angle: number) {
  if (!el) return;
  el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale}) rotate(${angle}deg)`;
}

function hasOpenModal(): boolean {
  if (typeof document === "undefined") return false;
  const dialogs = document.querySelectorAll('[aria-modal="true"], [role="dialog"]');
  for (const node of dialogs) {
    if (node instanceof HTMLElement && node.offsetParent !== null) return true;
    const style = window.getComputedStyle(node);
    if (style.display !== "none" && style.visibility !== "hidden") return true;
  }
  return false;
}

export function ExperiencesTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);
  const timelineInnerRef = useRef<HTMLDivElement>(null);
  const sourceRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mediaRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);

  const measuredRef = useRef<InlineMetrics[]>(ITEMS.map(() => ({ x: 0, y: 0, scale: 1 })));
  const animRef = useRef<ItemAnimState[]>(createInitialStates());
  const poseRef = useRef<Pose>("inline");
  const directionRef = useRef<"up" | "down">("up");
  const prevScrollYRef = useRef<number>(0);

  const entrancePhaseRef = useRef<"waiting" | "running" | "done">("waiting");
  const entranceElapsedRef = useRef<number>(0);

  const inViewRef = useRef<boolean>(false);
  const hiddenRef = useRef<boolean>(false);
  const modalOpenRef = useRef<boolean>(false);
  const pausedRef = useRef<boolean>(false);
  const reducedMotionRef = useRef<boolean>(false);
  const assetsReadyRef = useRef<boolean>(false);

  const rafIdRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const rootWidthRef = useRef<number>(0);

  const [paused, setPaused] = useState(false);
  const [frameFailed, setFrameFailed] = useState(false);
  const [brokenItems, setBrokenItems] = useState<Record<string, boolean>>({});
  const [reducedMotion, setReducedMotion] = useState(false);

  const applyImmediatePose = useCallback((pose: Pose) => {
    poseRef.current = pose;
    directionRef.current = pose === "timeline" ? "down" : "up";
    ITEMS.forEach((_, idx) => {
      const target = pose === "timeline" ? { x: 0, y: 0, scale: 1 } : measuredRef.current[idx]!;
      const st = animRef.current[idx]!;
      st.x = target.x;
      st.y = target.y;
      st.scale = target.scale;
      st.angle = 0;
      st.startX = target.x;
      st.startY = target.y;
      st.startScale = target.scale;
      st.startAngle = 0;
      st.targetX = target.x;
      st.targetY = target.y;
      st.targetScale = target.scale;
      st.peakAngle = 0;
      st.elapsedMs = 0;
      st.active = false;
      applyWrapperTransform(mediaRefs.current[idx] ?? null, st.x, st.y, st.scale, st.angle);
    });
  }, []);

  const applyEntranceTransform = useCallback((elapsedMs: number) => {
    const img0 = imgRefs.current[0];
    if (!img0) return;
    if (reducedMotionRef.current || elapsedMs >= ENTRANCE_DURATION_MS) {
      img0.style.transform = "translate3d(0px, 0px, 0) rotate(0deg)";
      return;
    }
    const progress = easeEntrance(Math.max(0, Math.min(1, elapsedMs / ENTRANCE_DURATION_MS)));
    const dropY = -ENTRANCE_OFFSET_PX * (1 - progress);
    const dropRot = ENTRANCE_ROT_DEG * (1 - progress);
    img0.style.transform = `translate3d(0px, ${dropY}px, 0) rotate(${dropRot}deg)`;
  }, []);

  const measureRects = useCallback(() => {
    ITEMS.forEach((_, idx) => {
      const sourceEl = sourceRefs.current[idx];
      const slotEl = slotRefs.current[idx];
      if (!sourceEl || !slotEl) return;
      const source = sourceEl.getBoundingClientRect();
      const target = slotEl.getBoundingClientRect();
      if (target.width <= 0) return;
      measuredRef.current[idx] = {
        scale: source.width / target.width,
        x: source.left - target.left + (source.width - target.width) / 2,
        y: source.top - target.top + (source.height - target.height) / 2,
      };
    });
  }, []);

  const stopRaf = useCallback(() => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    lastTimeRef.current = null;
  }, []);

  const isRunningAllowed = useCallback(() => {
    if (reducedMotionRef.current) return false;
    if (pausedRef.current || hiddenRef.current || modalOpenRef.current) return false;
    const anyFlipActive = animRef.current.some((s) => s.active);
    const entranceActive = entrancePhaseRef.current === "running";
    if (!anyFlipActive && !entranceActive) return false;
    if (!inViewRef.current) {
      // Allow entrance if statement top - 300 is inside viewport bottom and section hasn't exited above
      const stRect = statementRef.current?.getBoundingClientRect();
      const secRect = sectionRef.current?.getBoundingClientRect();
      const nearStatement =
        !!stRect && !!secRect && stRect.top - ENTRANCE_OFFSET_PX <= window.innerHeight && secRect.bottom > 0;
      if (!(entranceActive && nearStatement)) return false;
    }
    return true;
  }, []);

  const tick = useCallback(
    (now: number) => {
      if (!isRunningAllowed()) {
        stopRaf();
        return;
      }

      const prev = lastTimeRef.current ?? now;
      const dt = Math.min(Math.max(0, now - prev), 64);
      lastTimeRef.current = now;

      let stillNeedsFrame = false;

      // 1. Item 0 2s drop-in entrance (composes on child <img>, never overwrites parent FLIP)
      if (entrancePhaseRef.current === "running") {
        entranceElapsedRef.current = Math.min(ENTRANCE_DURATION_MS, entranceElapsedRef.current + dt);
        applyEntranceTransform(entranceElapsedRef.current);
        if (entranceElapsedRef.current >= ENTRANCE_DURATION_MS) {
          entrancePhaseRef.current = "done";
        } else {
          stillNeedsFrame = true;
        }
      }

      // 2. Measured FLIP animations for all 5 items
      ITEMS.forEach((_, idx) => {
        const st = animRef.current[idx]!;
        if (!st.active) return;

        st.elapsedMs += dt;
        if (st.elapsedMs <= 0) {
          stillNeedsFrame = true;
          return;
        }

        const u = Math.min(st.elapsedMs, st.durationMs);
        const p = u / st.durationMs;
        const k = cubicInOut(p);

        st.x = st.startX + (st.targetX - st.startX) * k;
        st.y = st.startY + (st.targetY - st.startY) * k;
        st.scale = st.startScale + (st.targetScale - st.startScale) * k;

        if (u <= HALF_FLIP_MS) {
          const k1 = cubicIn(u / HALF_FLIP_MS);
          st.angle = st.startAngle + (st.peakAngle - st.startAngle) * k1;
        } else {
          const k2 = cubicOut((u - HALF_FLIP_MS) / HALF_FLIP_MS);
          st.angle = st.peakAngle * (1 - k2);
        }

        applyWrapperTransform(mediaRefs.current[idx] ?? null, st.x, st.y, st.scale, st.angle);

        if (st.elapsedMs >= st.durationMs) {
          st.x = st.targetX;
          st.y = st.targetY;
          st.scale = st.targetScale;
          st.angle = 0;
          st.active = false;
          applyWrapperTransform(mediaRefs.current[idx] ?? null, st.x, st.y, st.scale, 0);
        } else {
          stillNeedsFrame = true;
        }
      });

      if (stillNeedsFrame) {
        rafIdRef.current = requestAnimationFrame(tick);
      } else {
        stopRaf();
      }
    },
    [applyEntranceTransform, isRunningAllowed, stopRaf],
  );

  const ensureRaf = useCallback(() => {
    if (rafIdRef.current !== null) return;
    if (!isRunningAllowed()) return;
    lastTimeRef.current = null;
    rafIdRef.current = requestAnimationFrame(tick);
  }, [isRunningAllowed, tick]);

  const triggerPose = useCallback(
    (nextPose: Pose) => {
      poseRef.current = nextPose;
      directionRef.current = nextPose === "timeline" ? "down" : "up";

      if (reducedMotionRef.current) {
        stopRaf();
        applyImmediatePose(nextPose);
        return;
      }

      const stagger = nextPose === "timeline" ? DOWN_STAGGER_MS : UP_STAGGER_MS;
      ITEMS.forEach((_, idx) => {
        const st = animRef.current[idx]!;
        const target = nextPose === "timeline" ? { x: 0, y: 0, scale: 1 } : measuredRef.current[idx]!;
        st.startX = st.x;
        st.startY = st.y;
        st.startScale = st.scale;
        st.startAngle = st.angle;
        st.targetX = target.x;
        st.targetY = target.y;
        st.targetScale = target.scale;
        st.peakAngle = randomTilt();
        st.durationMs = FLIP_DURATION_MS;
        st.elapsedMs = -(idx * stagger);
        st.active = true;
      });

      ensureRaf();
    },
    [applyImmediatePose, ensureRaf, stopRaf],
  );

  const maybeStartEntrance = useCallback(() => {
    if (!assetsReadyRef.current || entrancePhaseRef.current !== "waiting") return;
    const stEl = statementRef.current;
    if (!stEl) return;
    const rect = stEl.getBoundingClientRect();
    if (rect.top - ENTRANCE_OFFSET_PX > window.innerHeight) return;

    if (reducedMotionRef.current) {
      entrancePhaseRef.current = "done";
      entranceElapsedRef.current = ENTRANCE_DURATION_MS;
      applyEntranceTransform(ENTRANCE_DURATION_MS);
      return;
    }

    entrancePhaseRef.current = "running";
    entranceElapsedRef.current = 0;
    applyEntranceTransform(0);
    ensureRaf();
  }, [applyEntranceTransform, ensureRaf]);

  const handleTogglePause = () => {
    const next = !pausedRef.current;
    pausedRef.current = next;
    setPaused(next);
    if (next) {
      stopRaf();
    } else {
      ensureRaf();
    }
  };

  const handleReplay = () => {
    if (pausedRef.current) {
      pausedRef.current = false;
      setPaused(false);
    }
    stopRaf();
    measureRects();

    if (reducedMotionRef.current) {
      entrancePhaseRef.current = "done";
      entranceElapsedRef.current = ENTRANCE_DURATION_MS;
      applyEntranceTransform(ENTRANCE_DURATION_MS);
      const timelineRect = timelineInnerRef.current?.getBoundingClientRect();
      const inTimelineArea = !!timelineRect && timelineRect.top < window.innerHeight * 0.7;
      applyImmediatePose(inTimelineArea ? "timeline" : "inline");
      return;
    }

    // Reset item 0 entrance and replay both drop-in and FLIP toward current area
    entrancePhaseRef.current = "running";
    entranceElapsedRef.current = 0;
    applyEntranceTransform(0);

    applyImmediatePose("inline");

    const timelineRect = timelineInnerRef.current?.getBoundingClientRect();
    const timelineVisible = !!timelineRect && timelineRect.top < window.innerHeight && timelineRect.bottom > 0;
    if (timelineVisible) {
      triggerPose("timeline");
    } else {
      ensureRaf();
    }
  };

  // Synchronous pre-paint measurement so there is no blank frame or flash
  useIsomorphicLayoutEffect(() => {
    rootWidthRef.current = document.documentElement.clientWidth;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    setReducedMotion(mq.matches);

    measureRects();
    const timelineRect = timelineInnerRef.current?.getBoundingClientRect();
    const initialPose: Pose = timelineRect && timelineRect.bottom <= 0 ? "timeline" : "inline";
    applyImmediatePose(initialPose);
    applyEntranceTransform(mq.matches ? ENTRANCE_DURATION_MS : 0);
  }, [applyEntranceTransform, applyImmediatePose, measureRects]);

  useEffect(() => {
    let disposed = false;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = () => {
      reducedMotionRef.current = mq.matches;
      setReducedMotion(mq.matches);
      if (mq.matches) {
        stopRaf();
        entrancePhaseRef.current = "done";
        entranceElapsedRef.current = ENTRANCE_DURATION_MS;
        applyEntranceTransform(ENTRANCE_DURATION_MS);
        applyImmediatePose(poseRef.current);
      }
    };
    mq.addEventListener("change", onMotionChange);

    // Wait for fonts and images to decode before finalizing initial measurement
    const imgPromises = imgRefs.current.map((img) => {
      if (!img) return Promise.resolve();
      if (img.complete) {
        return typeof img.decode === "function" ? img.decode().catch(() => undefined) : Promise.resolve();
      }
      return new Promise<void>((resolve) => {
        const done = () => {
          img.removeEventListener("load", done);
          img.removeEventListener("error", done);
          resolve();
        };
        img.addEventListener("load", done);
        img.addEventListener("error", done);
      });
    });

    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    Promise.allSettled([fontsReady, ...imgPromises]).then(() => {
      if (disposed) return;
      requestAnimationFrame(() => {
        if (disposed) return;
        measureRects();
        applyImmediatePose(poseRef.current);
        assetsReadyRef.current = true;
        maybeStartEntrance();
      });
    });

    // Remeasure and reset any in-flight interpolation when root width changes
    const resizeObserver = new ResizeObserver(() => {
      const nextWidth = document.documentElement.clientWidth;
      if (nextWidth === rootWidthRef.current) return;
      rootWidthRef.current = nextWidth;
      stopRaf();
      measureRects();
      applyImmediatePose(poseRef.current);
    });
    resizeObserver.observe(document.documentElement);

    // Direction-triggered scroll listener active ONLY while the whole section is in view
    const onScroll = () => {
      const currentY = window.scrollY;
      const deltaY = currentY - prevScrollYRef.current;
      prevScrollYRef.current = currentY;
      if (deltaY === 0) return;

      maybeStartEntrance();

      const timelineRect = timelineInnerRef.current?.getBoundingClientRect();
      if (!timelineRect) return;
      const isTimelineActive = timelineRect.top < window.innerHeight && timelineRect.bottom > 0;
      if (!isTimelineActive) {
        if (deltaY > 0 && timelineRect.bottom <= 0 && directionRef.current !== "down") {
          triggerPose("timeline");
        } else if (deltaY < 0 && timelineRect.top >= window.innerHeight && directionRef.current !== "up") {
          triggerPose("inline");
        }
        return;
      }

      const nextDir = deltaY > 0 ? "down" : "up";
      if (nextDir === directionRef.current) return;
      triggerPose(nextDir === "down" ? "timeline" : "inline");
    };

    const sectionObserver = new IntersectionObserver(
      ([entry]) => {
        const visible = Boolean(entry?.isIntersecting);
        inViewRef.current = visible;
        if (visible) {
          prevScrollYRef.current = window.scrollY;
          window.addEventListener("scroll", onScroll, { passive: true });
          maybeStartEntrance();
          ensureRaf();
        } else {
          window.removeEventListener("scroll", onScroll);
          stopRaf();
        }
      },
      { threshold: 0 },
    );
    if (sectionRef.current) sectionObserver.observe(sectionRef.current);

    // Entrance trigger when statement top - 300 meets viewport bottom
    const entranceObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          maybeStartEntrance();
        }
      },
      { rootMargin: "0px 0px 300px 0px", threshold: 0 },
    );
    if (statementRef.current) entranceObserver.observe(statementRef.current);

    // Pause when document is hidden
    const onVisibility = () => {
      hiddenRef.current = document.hidden;
      if (document.hidden) stopRaf();
      else ensureRaf();
    };
    document.addEventListener("visibilitychange", onVisibility);

    // Pause when a global modal overlay is active
    const syncModalState = () => {
      const open = hasOpenModal();
      modalOpenRef.current = open;
      if (open) stopRaf();
      else ensureRaf();
    };
    const modalObserver = new MutationObserver(syncModalState);
    modalObserver.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["aria-modal", "role", "open", "style", "class"],
    });
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") queueMicrotask(syncModalState);
    };
    window.addEventListener("keydown", onEscape);

    return () => {
      disposed = true;
      stopRaf();
      mq.removeEventListener("change", onMotionChange);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onEscape);
      document.removeEventListener("visibilitychange", onVisibility);
      resizeObserver.disconnect();
      sectionObserver.disconnect();
      entranceObserver.disconnect();
      modalObserver.disconnect();
    };
  }, [
    applyEntranceTransform,
    applyImmediatePose,
    ensureRaf,
    maybeStartEntrance,
    measureRects,
    stopRaf,
    triggerPose,
  ]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="experiencias-heading"
      className="virreynal-experiences relative z-10 overflow-visible bg-background text-foreground"
    >
      {/* Statement area */}
      <div ref={statementRef} className="virreynal-exp-area virreynal-exp-statement">
        <div className="mx-auto w-full max-w-[1400px]">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <p className="eyebrow text-terracotta">Experiencias</p>
            <div className="flex items-center gap-2" role="group" aria-label="Controles de animación de experiencias">
              <button
                type="button"
                onClick={handleTogglePause}
                aria-pressed={paused}
                disabled={reducedMotion}
                className="eyebrow inline-flex items-center gap-2 border border-border bg-card/70 px-4 py-2 text-navy transition-colors hover:border-gold hover:text-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-50"
              >
                {paused ? <Play className="size-3.5" aria-hidden="true" /> : <Pause className="size-3.5" aria-hidden="true" />}
                {paused ? "Reanudar" : "Pausar"}
              </button>
              <button
                type="button"
                onClick={handleReplay}
                className="eyebrow inline-flex items-center gap-2 border border-border bg-card/70 px-4 py-2 text-navy transition-colors hover:border-gold hover:text-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Repetir
              </button>
            </div>
          </div>

          <h2 id="experiencias-heading" className="virreynal-statement-copy font-display font-medium text-navy">
            El Virreynal reúne{" "}
            <span
              ref={(el) => {
                sourceRefs.current[0] = el;
              }}
              className="virreynal-inline-slot"
              aria-hidden="true"
            />{" "}
            cada instante de su estancia. Sabores en talavera{" "}
            <span
              ref={(el) => {
                sourceRefs.current[1] = el;
              }}
              className="virreynal-inline-slot"
              aria-hidden="true"
            />
            , mañanas de café{" "}
            <span
              ref={(el) => {
                sourceRefs.current[2] = el;
              }}
              className="virreynal-inline-slot"
              aria-hidden="true"
            />
            , salones de cantera{" "}
            <span
              ref={(el) => {
                sourceRefs.current[3] = el;
              }}
              className="virreynal-inline-slot"
              aria-hidden="true"
            />{" "}
            y celebraciones{" "}
            <span
              ref={(el) => {
                sourceRefs.current[4] = el;
              }}
              className="virreynal-inline-slot"
              aria-hidden="true"
            />{" "}
            bajo el tragaluz de Teziutlán.
          </h2>
        </div>
      </div>

      {/* Timeline area */}
      <div className="virreynal-exp-area virreynal-exp-timeline">
        <div
          ref={timelineInnerRef}
          className="virreynal-timeline-inner"
          style={frameFailed ? { backgroundColor: "#141414", borderRadius: "1.25rem" } : undefined}
        >
          {!frameFailed && (
            <img
              src={media.timelineFrame}
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              onError={() => setFrameFailed(true)}
              className="virreynal-timeline-frame"
            />
          )}

          <div className="virreynal-timeline-row">
            {ITEMS.map((item, idx) => (
              <div
                key={item.id}
                ref={(el) => {
                  slotRefs.current[idx] = el;
                }}
                className="virreynal-slot-wrapper"
              >
                <div
                  ref={(el) => {
                    mediaRefs.current[idx] = el;
                  }}
                  className="virreynal-media-wrapper"
                >
                  {!brokenItems[item.id] && (
                    <img
                      ref={(el) => {
                        imgRefs.current[idx] = el;
                      }}
                      src={item.src}
                      alt={item.alt}
                      loading="eager"
                      decoding="async"
                      onError={() => setBrokenItems((prev) => ({ ...prev, [item.id]: true }))}
                      className="size-full rounded-[4px] object-cover select-none"
                      draggable={false}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
