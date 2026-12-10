import { QueryClient } from "@tanstack/react-query";
import { createRouter, RouterContextProvider } from "@tanstack/react-router";
import { render, screen } from "@testing-library/react";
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

  it("renders the single entrance photo with its description", () => {
    const { container } = renderHeroCarousel();
    const images = container.querySelectorAll("img.hero-reel-img");
    expect(images).toHaveLength(1);

    expect(
      screen.getByText(/En el Hotel Virreynal de Teziutlán le ofrecemos la estancia placentera/i),
    ).toBeInTheDocument();
  });

  it("does not render its own reservation form", () => {
    renderHeroCarousel();
    expect(screen.queryByLabelText("Llegada")).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /Consultar disponibilidad/i }),
    ).not.toBeInTheDocument();
  });
});
