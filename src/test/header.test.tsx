import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterContextProvider } from "@tanstack/react-router";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Header } from "@/components/site/header";
import { routeTree } from "@/routeTree.gen";

function renderHeader(pathname: string) {
  const router = createRouter({
    routeTree,
    context: { queryClient: new QueryClient() },
    history: createMemoryHistory({ initialEntries: [pathname] }),
  });
  return render(
    <RouterContextProvider router={router}>
      <Header />
    </RouterContextProvider>,
  );
}

describe("Header", () => {
  it("shows the hotel logo and the menu toggle on the home page", () => {
    renderHeader("/");

    expect(screen.getByText("Virreynal")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Abrir menú" })).toBeInTheDocument();
  });

  it("keeps the navigation and reserve call to action on other pages", () => {
    renderHeader("/habitaciones");

    expect(screen.getByRole("navigation")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Habitaciones" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Reservar ahora" })).toBeInTheDocument();
  });
});
