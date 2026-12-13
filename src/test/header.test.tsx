import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterContextProvider } from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Header } from "@/components/site/header";
import { SiteLanguageProvider } from "@/lib/site-language-provider";
import { routeTree } from "@/routeTree.gen";

function renderHeader(pathname: string) {
  const router = createRouter({
    routeTree,
    context: { queryClient: new QueryClient() },
    history: createMemoryHistory({ initialEntries: [pathname] }),
  });
  return render(
    <SiteLanguageProvider>
      <RouterContextProvider router={router}>
        <Header />
      </RouterContextProvider>
    </SiteLanguageProvider>,
  );
}

describe("Header", () => {
  it("shows the hotel logo and the menu toggle on the home page", () => {
    renderHeader("/");

    expect(screen.getByText("Virreynal")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Abrir menú" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Elegir idioma" })).toHaveTextContent("ES");
    expect(screen.getByRole("banner")).toHaveClass("sticky");
    expect(screen.queryByRole("link", { name: "CONTACTO" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "RESERVAR" })).not.toBeInTheDocument();
  });

  it("shows the contact and reserve actions after scrolling past the video", () => {
    const hero = document.createElement("section");
    hero.dataset["heroVideo"] = "";
    document.body.appendChild(hero);
    let heroBottom = 320;
    vi.spyOn(hero, "getBoundingClientRect").mockImplementation(
      () => ({ bottom: heroBottom }) as DOMRect,
    );

    renderHeader("/");

    expect(screen.queryByRole("link", { name: "CONTACTO" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "RESERVAR" })).not.toBeInTheDocument();

    heroBottom = -1;
    fireEvent.scroll(window);

    expect(screen.getByRole("link", { name: "CONTACTO" })).toHaveAttribute("href", "/contacto");
    expect(screen.getByRole("link", { name: "RESERVAR" })).toHaveAttribute(
      "href",
      expect.stringMatching(/^tel:/),
    );

    hero.remove();
    vi.restoreAllMocks();
  });

  it("opens the language menu and switches the header to English", () => {
    renderHeader("/");

    expect(screen.queryByRole("link", { name: "Llamar" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Elegir idioma" }));
    fireEvent.click(screen.getByRole("button", { name: "English" }));

    expect(screen.getByRole("link", { name: "Directions" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Choose language" })).toHaveTextContent("EN");
  });

  it("keeps the navigation and reserve call to action on other pages", () => {
    renderHeader("/habitaciones");

    expect(screen.getByRole("navigation")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Habitaciones" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Reservar ahora" })).toBeInTheDocument();
  });
});
