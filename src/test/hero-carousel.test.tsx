import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HeroCarousel } from "@/components/site/hero-carousel";

describe("HeroCarousel", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(cb: IntersectionObserverCallback) {
          cb([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver);
        }
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("renders 3 hotel photos and synchronizes the 3-part description across slides", () => {
    const { container } = render(<HeroCarousel />);
    const images = container.querySelectorAll("img.hero-reel-img");
    expect(images).toHaveLength(3);

    expect(
      screen.getByText(/En el Hotel Virreynal de Teziutlán le ofrecemos la estancia placentera/i),
    ).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(6000);
    });
    expect(
      screen.getByText(/Un lugar donde el descanso, la tranquilidad y el servicio se funden/i),
    ).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(6000);
    });
    expect(
      screen.getByText(/Es para nosotros un placer atenderle con la calidez/i),
    ).toBeInTheDocument();
  });

  it("allows manual scene selection and pausing", () => {
    render(<HeroCarousel />);
    const tabs = screen.getAllByRole("tab");
    expect(tabs).toHaveLength(3);

    fireEvent.click(tabs[2]!);
    expect(
      screen.getByText(/siempre comprometidos con la calidad en el servicio/i),
    ).toBeInTheDocument();

    const pauseBtn = screen.getByRole("button", { name: /Pausar carrusel/i });
    fireEvent.click(pauseBtn);
    expect(screen.getByRole("button", { name: /Reanudar carrusel/i })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    act(() => {
      vi.advanceTimersByTime(12000);
    });
    expect(
      screen.getByText(/siempre comprometidos con la calidad en el servicio/i),
    ).toBeInTheDocument();
  });
});

