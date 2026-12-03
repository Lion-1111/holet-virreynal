import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ExperiencesTimeline } from "@/components/site/experiences-timeline";

const SOURCE_RECTS = [
  { left: 100, top: 120, width: 64, height: 64 },
  { left: 260, top: 120, width: 64, height: 64 },
  { left: 420, top: 190, width: 64, height: 64 },
  { left: 580, top: 190, width: 64, height: 64 },
  { left: 740, top: 260, width: 64, height: 64 },
];

const TARGET_RECTS = [
  { left: 60, top: 900, width: 240, height: 240 },
  { left: 320, top: 900, width: 240, height: 240 },
  { left: 580, top: 900, width: 240, height: 240 },
  { left: 840, top: 900, width: 240, height: 240 },
  { left: 1100, top: 900, width: 240, height: 240 },
];

function makeRect(r: { left: number; top: number; width: number; height: number }): DOMRect {
  return {
    ...r,
    right: r.left + r.width,
    bottom: r.top + r.height,
    x: r.left,
    y: r.top,
    toJSON: () => r,
  } as DOMRect;
}

describe("ExperiencesTimeline", () => {
  let intersectionCallbacks: IntersectionObserverCallback[] = [];
  let rafQueue: FrameRequestCallback[] = [];
  let nowMs = 0;
  let timelineTop = 500;

  beforeEach(() => {
    intersectionCallbacks = [];
    rafQueue = [];
    nowMs = 0;
    timelineTop = 500;

    Object.defineProperty(document.documentElement, "clientWidth", {
      configurable: true,
      value: 1280,
    });
    Object.defineProperty(window, "innerHeight", {
      configurable: true,
      writable: true,
      value: 900,
    });
    Object.defineProperty(window, "scrollY", {
      configurable: true,
      writable: true,
      value: 0,
    });
    Object.defineProperty(document, "fonts", {
      configurable: true,
      value: { ready: Promise.resolve() },
    });

    vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
      if (this.classList.contains("virreynal-inline-slot")) {
        const all = Array.from(document.querySelectorAll(".virreynal-inline-slot"));
        const idx = all.indexOf(this);
        return makeRect(SOURCE_RECTS[idx] ?? SOURCE_RECTS[0]!);
      }
      if (this.classList.contains("virreynal-slot-wrapper")) {
        const all = Array.from(document.querySelectorAll(".virreynal-slot-wrapper"));
        const idx = all.indexOf(this);
        return makeRect(TARGET_RECTS[idx] ?? TARGET_RECTS[0]!);
      }
      if (this.classList.contains("virreynal-timeline-inner")) {
        return makeRect({ left: 60, top: timelineTop, width: 1200, height: 356 });
      }
      if (this.classList.contains("virreynal-exp-statement")) {
        return makeRect({ left: 0, top: 100, width: 1280, height: 700 });
      }
      return makeRect({ left: 0, top: 0, width: 1280, height: 900 });
    });

    vi.stubGlobal(
      "IntersectionObserver",
      class {
        callback: IntersectionObserverCallback;
        constructor(cb: IntersectionObserverCallback) {
          this.callback = cb;
          intersectionCallbacks.push(cb);
        }
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );

    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        disconnect() {}
      },
    );

    vi.spyOn(performance, "now").mockImplementation(() => nowMs);
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
      rafQueue.push(cb);
      return rafQueue.length;
    });
    vi.stubGlobal("cancelAnimationFrame", () => {
      rafQueue = [];
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("renders 5 empty inline spans and keeps all 5 images permanently inside slot wrappers", () => {
    const { container } = render(<ExperiencesTimeline />);
    const spans = container.querySelectorAll(".virreynal-inline-slot");
    const slots = container.querySelectorAll(".virreynal-slot-wrapper");
    const imgs = container.querySelectorAll(".virreynal-media-wrapper img");

    expect(spans).toHaveLength(5);
    spans.forEach((span) => expect(span.childNodes).toHaveLength(0));
    expect(slots).toHaveLength(5);
    expect(imgs).toHaveLength(5);
    slots.forEach((slot) => expect(slot.querySelectorAll("img")).toHaveLength(1));
  });

  it("computes the exact inline FLIP pose and reverses smoothly on direction change", async () => {
    const { container } = render(<ExperiencesTimeline />);

    const media0 = container.querySelectorAll(".virreynal-media-wrapper")[0] as HTMLDivElement;
    const expectedScale = 64 / 240;
    expect(media0.style.transform).toContain("translate3d(-48px, -868px, 0)");
    expect(media0.style.transform).toContain(`scale(${expectedScale})`);

    // Simulate section entering viewport
    act(() => {
      const sectionObs = intersectionCallbacks[0]!;
      sectionObs([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver);
    });

    // Scroll down while timeline inner is active -> triggers timeline pose (0, 0, 1)
    act(() => {
      (window as { scrollY: number }).scrollY = 200;
      fireEvent.scroll(window);
    });

    // Step at 50ms increments (under 64ms dt clamp) to mid-flight (~750ms) and verify rotation
    for (let t = 0; t <= 750; t += 50) {
      nowMs = t;
      const cb = rafQueue.shift();
      if (cb) act(() => cb(nowMs));
    }
    expect(media0.style.transform).not.toBe("translate3d(0px, 0px, 0) scale(1) rotate(0deg)");

    // Finish 1.5s duration -> reaches identity (0, 0, 1, 0deg)
    for (let t = 800; t <= 2200; t += 50) {
      nowMs = t;
      const cb = rafQueue.shift();
      if (cb) act(() => cb(nowMs));
    }
    expect(media0.style.transform).toBe("translate3d(0px, 0px, 0) scale(1) rotate(0deg)");

    // Scroll back up -> reverses back to inline pose
    act(() => {
      (window as { scrollY: number }).scrollY = 100;
      fireEvent.scroll(window);
    });
    for (let t = 2250; t <= 4200; t += 50) {
      nowMs = t;
      const cb = rafQueue.shift();
      if (cb) act(() => cb(nowMs));
    }
    expect(media0.style.transform).toContain("translate3d(-48px, -868px, 0)");
  });

  it("hides broken image on error while retaining layout and pause/replay controls", () => {
    const { container } = render(<ExperiencesTimeline />);
    const imgs = container.querySelectorAll(".virreynal-media-wrapper img");
    fireEvent.error(imgs[2]!);
    expect(container.querySelectorAll(".virreynal-media-wrapper img")).toHaveLength(4);
    expect(screen.getByRole("button", { name: /Pausar/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Repetir/i })).toBeInTheDocument();
  });

  it("respects prefers-reduced-motion without starting RAF", () => {
    vi.spyOn(window, "matchMedia").mockImplementation(
      (query: string) =>
        ({
          matches: query === "(prefers-reduced-motion: reduce)",
          media: query,
          onchange: null,
          addListener: () => {},
          removeListener: () => {},
          addEventListener: () => {},
          removeEventListener: () => {},
          dispatchEvent: () => false,
        }) as MediaQueryList,
    );

    const { container } = render(<ExperiencesTimeline />);

    act(() => {
      const sectionObs = intersectionCallbacks[0]!;
      sectionObs([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver);
      (window as { scrollY: number }).scrollY = 250;
      fireEvent.scroll(window);
    });

    const media0 = container.querySelectorAll(".virreynal-media-wrapper")[0] as HTMLDivElement;
    expect(media0.style.transform).toBe("translate3d(0px, 0px, 0) scale(1) rotate(0deg)");
    expect(screen.getByRole("button", { name: /Pausar/i })).toBeDisabled();
  });
});
