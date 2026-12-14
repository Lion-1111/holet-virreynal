import { QueryClient } from "@tanstack/react-query";
import { createRouter, RouterContextProvider } from "@tanstack/react-router";
import { render, screen } from "@testing-library/react";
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

describe("HeroCarousel", () => {
  it("shows the hotel introduction video", () => {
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
  });

  it("does not render its own reservation form", () => {
    renderHeroCarousel();
    expect(screen.queryByLabelText("Llegada")).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /Consultar disponibilidad/i }),
    ).not.toBeInTheDocument();
  });
});
