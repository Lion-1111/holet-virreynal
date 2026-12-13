import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterContextProvider } from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BookingBar } from "@/components/site/booking-bar";
import { Header } from "@/components/site/header";
import { SiteLanguageProvider } from "@/lib/site-language-provider";
import { routeTree } from "@/routeTree.gen";

function renderBookingComponents() {
  const router = createRouter({
    routeTree,
    context: { queryClient: new QueryClient() },
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });

  return render(
    <SiteLanguageProvider>
      <RouterContextProvider router={router}>
        <Header />
        <BookingBar />
      </RouterContextProvider>
    </SiteLanguageProvider>,
  );
}

describe("BookingBar", () => {
  it("includes the selected stay details in the reservation email", () => {
    renderBookingComponents();

    fireEvent.change(screen.getByLabelText("Llegada"), { target: { value: "2026-12-20" } });
    fireEvent.change(screen.getByLabelText("Salida"), { target: { value: "2026-12-24" } });
    fireEvent.change(screen.getByLabelText("Adultos"), { target: { value: "3" } });
    fireEvent.change(screen.getByLabelText("Niños*"), { target: { value: "1" } });

    const reservationLink = screen.getByRole("link", { name: "Reservar" });
    const reservationDetails = decodeURIComponent(reservationLink.getAttribute("href") ?? "");
    expect(screen.getByRole("link", { name: "Ver habitaciones" })).toHaveAttribute(
      "href",
      "/habitaciones",
    );

    expect(reservationDetails).toContain("Llegada: 2026-12-20");
    expect(reservationDetails).toContain("Salida: 2026-12-24");
    expect(reservationDetails).toContain("Adultos: 3");
    expect(reservationDetails).toContain("Niños: 1");
  });

  it("translates the reservation form when English is selected", () => {
    renderBookingComponents();
    fireEvent.click(screen.getByRole("button", { name: "Elegir idioma" }));
    fireEvent.click(screen.getByRole("button", { name: "English" }));

    expect(
      screen.getByRole("heading", { name: "Where would you like to go?" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Arrival")).toBeInTheDocument();
    expect(screen.getByLabelText("Children*")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Book now" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "View rooms" })).toHaveAttribute(
      "href",
      "/habitaciones",
    );
    expect(screen.getByText(/Prefer to call\?/)).toBeInTheDocument();
  });
});
