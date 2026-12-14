import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ChristmasScene } from "@/components/site/christmas-scene";

describe("ChristmasScene", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("renders the local Christmas assets and replays the hat animation", () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);

    const { container } = render(<ChristmasScene />);

    expect(screen.getByRole("region", { name: /bienvenida navideña/i })).toBeInTheDocument();
    expect(screen.queryByText(/navidad 2026/i)).not.toBeInTheDocument();
    expect(container.querySelector(".scene-background")).toHaveAttribute(
      "src",
      "/images/christmas-2026/ornamental-background.webp",
    );
    expect(container.querySelector(".santa-hat")).toHaveAttribute(
      "src",
      "/images/christmas-2026/santa-hat-512.png",
    );
    expect(screen.getByRole("img", { name: /Virreynal Hotel & Suites/i })).toHaveAttribute(
      "src",
      "/images/christmas-2026/virreynal-logo.png",
    );
    expect(screen.getByRole("button", { name: "Mover el gorro" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Mover el gorro" }));

    expect(container.querySelector(".hat-touch")).toBeInTheDocument();
    expect(container.querySelectorAll(".hat-snow-release span")).toHaveLength(8);
  });

  it("automatically reveals the hotel page after the welcome animation", () => {
    vi.useFakeTimers();
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);

    render(<ChristmasScene />);

    expect(screen.getByRole("region", { name: /bienvenida navideña/i })).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(499);
    });
    expect(screen.getByRole("region", { name: /bienvenida navideña/i })).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1);
    });

    expect(screen.queryByRole("region", { name: /bienvenida navideña/i })).not.toBeInTheDocument();
  });

  it("reveals the mobile video after a brief welcome intro", () => {
    vi.useFakeTimers();
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    vi.spyOn(window, "matchMedia").mockImplementation((query) => ({
      matches: query === "(max-width: 767px)",
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    render(<ChristmasScene />);

    act(() => {
      vi.advanceTimersByTime(499);
    });
    expect(screen.getByRole("region", { name: /bienvenida navideña/i })).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(screen.queryByRole("region", { name: /bienvenida navideña/i })).not.toBeInTheDocument();
  });
});
