import { QueryClient } from "@tanstack/react-query";
import { createRouter, RouterContextProvider } from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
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
  it("shows a hotel photo and lets visitors move through the carousel", () => {
    const { container } = renderHeroCarousel();
    const images = container.querySelectorAll("img.hero-reel-img");
    expect(images).toHaveLength(1);
    expect(images[0]).toHaveAccessibleName("Habitación doble del Hotel & Suites Virreynal");

    fireEvent.click(screen.getByRole("button", { name: "Ver imagen siguiente" }));
    expect(container.querySelector("img.hero-reel-img")).toHaveAccessibleName(
      "Patio colonial con tragaluz del Hotel Virreynal",
    );

    fireEvent.click(screen.getByRole("button", { name: "Ver imagen anterior" }));
    expect(container.querySelector("img.hero-reel-img")).toHaveAccessibleName(
      "Habitación doble del Hotel & Suites Virreynal",
    );
  });

  it("does not render its own reservation form", () => {
    renderHeroCarousel();
    expect(screen.queryByLabelText("Llegada")).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /Consultar disponibilidad/i }),
    ).not.toBeInTheDocument();
  });
});
