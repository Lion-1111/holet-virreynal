import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { SiteLanguageProvider } from "@/lib/site-language-provider";

describe("WhatsAppButton", () => {
  it("shows the green WhatsApp button stacked above the call button", () => {
    render(
      <SiteLanguageProvider>
        <WhatsAppButton />
      </SiteLanguageProvider>,
    );

    const whatsapp = screen.getByRole("link", {
      name: "Reservar por WhatsApp al +52 231 138 0551",
    });
    expect(whatsapp).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/522311380551"),
    );
    // Circular verde, fijo y por encima de la llamada sin taparla:
    // móvil 168px (llamada a 96px + 60px de alto + 12px de separación),
    // escritorio 92px (20 + 60 + 12). La llamada queda a 96px en móvil,
    // por encima de la barra fija de reserva (72px).
    expect(whatsapp.className).toContain("fixed");
    expect(whatsapp.className).toContain("rounded-full");
    expect(whatsapp.className).toContain("bg-[#25d366]");
    expect(whatsapp.className).toContain("bottom-[168px]");
    expect(whatsapp.className).toContain("md:bottom-[92px]");

    // Etiqueta pequeña sobre el botón verde; "whatsapp-button" la oculta
    // durante la intro navideña, como a los demás flotantes.
    const label = screen.getByText("Atención inmediata");
    expect(whatsapp).toContainElement(label);
    expect(label.className).toContain("whatsapp-button");
    expect(label.className).toContain("absolute");
    expect(label.className).toContain("bottom-full");

    const call = screen.getByRole("link", { name: "Llamar al hotel" });
    expect(call).toHaveAttribute("href", "tel:+522313120174");
    expect(call.className).toContain("bottom-24");
    expect(call.className).toContain("md:bottom-5");
  });
});
