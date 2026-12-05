import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ChristmasScene } from "@/components/site/christmas-scene";

describe("ChristmasScene", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders the local Christmas assets and replays the hat animation", () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);

    const { container } = render(<ChristmasScene />);

    expect(screen.getByRole("region", { name: /animación navideña/i })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Virreynal Hotel & Suites/i })).toHaveAttribute(
      "src",
      "/images/christmas-2026/virreynal-logo.png",
    );
    expect(screen.getByRole("button", { name: "Mover el gorro" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Mover el gorro" }));

    expect(container.querySelector(".hat-touch")).toBeInTheDocument();
    expect(container.querySelectorAll(".hat-snow-release span")).toHaveLength(8);
  });
});
