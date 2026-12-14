import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterContextProvider } from "@tanstack/react-router";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BookingBar } from "@/components/site/booking-bar";
import { Footer } from "@/components/site/footer";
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
        <Footer />
      </RouterContextProvider>
    </SiteLanguageProvider>,
  );
}

describe("BookingBar", () => {
  it("keeps reservation and front-desk calls clearly separated", () => {
    renderBookingComponents();

    expect(screen.getByRole("link", { name: /Reservar por teléfono/ })).toHaveAttribute(
      "href",
      "tel:+522311380551",
    );
    const frontDeskLinks = screen.getAllByRole("link", { name: "+52 231 312 0174" });
    expect(frontDeskLinks.length).toBeGreaterThan(0);
    for (const frontDeskLink of frontDeskLinks) {
      expect(frontDeskLink).toHaveAttribute("href", "tel:+522313120174");
    }

    const bookingSection = screen.getByRole("region", { name: "Reserva tu estancia" });
    expect(within(bookingSection).queryByText("+52 231 138 0551")).not.toBeInTheDocument();
    expect(
      within(bookingSection).queryByRole("link", { name: "+52 231 312 0174" }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ver habitaciones" })).toHaveAttribute(
      "href",
      "/habitaciones",
    );
  });

  it("translates the reservation form when English is selected", () => {
    renderBookingComponents();
    fireEvent.click(screen.getByRole("button", { name: "Elegir idioma" }));
    fireEvent.click(screen.getByRole("button", { name: "English" }));

    expect(
      screen.getByRole("heading", { name: "Reserve your stay" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Arrival")).toBeInTheDocument();
    expect(screen.getByLabelText("Children")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Reserve by phone/ })).toHaveAttribute(
      "href",
      "tel:+522311380551",
    );
    expect(screen.getByRole("link", { name: "View rooms" })).toHaveAttribute(
      "href",
      "/habitaciones",
    );
    expect(screen.queryByText(/Prefer to call the front desk\?/)).not.toBeInTheDocument();
  });
});
