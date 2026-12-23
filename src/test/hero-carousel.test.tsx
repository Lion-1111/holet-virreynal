import { QueryClient } from "@tanstack/react-query";
import { createRouter, RouterContextProvider } from "@tanstack/react-router";
import { render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HeroCarousel } from "@/components/site/hero-carousel";
import { SiteLanguageContext } from "@/lib/site-language";
import { routeTree } from "@/routeTree.gen";

function renderHeroCarousel() {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
  return render(
    <RouterContextProvider router={router}>
      <SiteLanguageContext.Provider value={{ language: "es", setLanguage: () => {} }}>
        <HeroCarousel />
      </SiteLanguageContext.Provider>
    </RouterContextProvider>,
  );
}

function mockDesktopViewport() {
  const original = window.matchMedia;
  window.matchMedia = ((query: string) =>
    ({
      matches: query === "(min-width: 768px)",
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList) as typeof window.matchMedia;
  return () => {
    window.matchMedia = original;
  };
}

describe("HeroCarousel", () => {
  it("shows the hotel introduction video on mobile", () => {
    const { container } = renderHeroCarousel();
    const video = container.querySelector("video.hero-reel-video");

    expect(video).toBeInTheDocument();
    expect(video).toHaveAttribute(
      "src",
      "/hotel-virreynal-fachada-restaurante-celular-optimizado.mp4",
    );
    expect(video).toHaveAttribute("poster", "/images/hero-video-poster.jpg");
    expect(video).toHaveAttribute("autoplay");
    expect(video).toHaveAttribute("playsinline");
    expect(video).toHaveProperty("muted", true);
    expect(container.querySelector(".hero-reel-photo")).not.toBeInTheDocument();
  });

  it("shows the hotel photo reel instead of the video on desktop", () => {
    const restoreViewport = mockDesktopViewport();
    try {
      const { container } = renderHeroCarousel();
      const photos = container.querySelectorAll("img.hero-reel-photo");

      expect(container.querySelector("video.hero-reel-video")).not.toBeInTheDocument();
      expect(container.innerHTML).not.toContain(".mp4");
      expect(photos).toHaveLength(2);
      expect(photos[0]).toHaveAttribute("src", "/images/hero-restaurante.png");
      expect(photos[1]).toHaveAttribute("src", "/images/hero-salon.png");
      expect(photos[0]).toHaveAccessibleName(/Restaurante del Hotel Suites Virreynal/);
      expect(photos[1]).toHaveAccessibleName(/Salón del Hotel Suites Virreynal/);
      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
        "Siempre comprometidos con la calidad en el servicio",
      );
    } finally {
      restoreViewport();
    }
  });

  it("keeps the video source out of the server markup", () => {
    const html = renderToString(
      <SiteLanguageContext.Provider value={{ language: "es", setLanguage: () => {} }}>
        <HeroCarousel />
      </SiteLanguageContext.Provider>,
    );

    expect(html).toContain("/images/hero-video-poster.jpg");
    expect(html).toContain("/images/hero-restaurante.png");
    expect(html).toContain("/images/hero-salon.png");
    expect(html).not.toContain(".mp4");
  });

  it("does not render its own reservation form", () => {
    renderHeroCarousel();
    expect(screen.queryByLabelText("Llegada")).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /Consultar disponibilidad/i }),
    ).not.toBeInTheDocument();
  });
});
