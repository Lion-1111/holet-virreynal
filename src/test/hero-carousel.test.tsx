import { QueryClient } from "@tanstack/react-query";
import { createRouter, RouterContextProvider } from "@tanstack/react-router";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HeroCarousel } from "@/components/site/hero-carousel";
import { routeTree } from "@/routeTree.gen";

function renderHeroCarousel() {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
  return render(
    <RouterContextProvider router={router}>
      <HeroCarousel />
    </RouterContextProvider>,
  );
}

describe("HeroCarousel", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(cb: IntersectionObserverCallback) {
          cb([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver);
        }
        observe() { }
        unobserve() { }
        disconnect() { }
      },
    );
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("renders 3 hotel photos and synchronizes the 3-part description across slides", () => {
    const { container } = renderHeroCarousel();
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

  it("allows pausing the automatic scene rotation", () => {
    renderHeroCarousel();
    expect(screen.queryByRole("tablist")).not.toBeInTheDocument();
    expect(screen.getByLabelText("Llegada")).toHaveAttribute("type", "date");
    expect(screen.getByLabelText("Salida")).toHaveAttribute("type", "date");
    expect(screen.getByLabelText("Huéspedes")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Consultar disponibilidad/i })).toHaveAttribute(
      "href",
      expect.stringContaining("mailto:"),
    );
    expect(screen.getByRole("link", { name: "Habitaciones" })).toHaveAttribute(
      "href",
      "/habitaciones",
    );
    expect(screen.getByRole("link", { name: "Galería" })).toHaveAttribute("href", "/galeria");
    expect(screen.getByRole("link", { name: "Cómo llegar" })).toHaveAttribute("href", "/contacto");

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
      screen.getByText(/En el Hotel Virreynal de Teziutlán le ofrecemos la estancia placentera/i),
    ).toBeInTheDocument();
  });
});
