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

    // Etiqueta pequeña sobre el botón azul; "whatsapp-button" la oculta
    // durante la intro navideña, como a los demás flotantes.
    const label = screen.getByText("Atención inmediata");
    expect(screen.getByLabelText("Llamar al hotel")).toContainElement(label);
    expect(label.className).toContain("whatsapp-button");
    expect(label.className).toContain("absolute");
    expect(label.className).toContain("bottom-full");

    const call = screen.getByRole("link", { name: "Llamar al hotel" });
    expect(call).toHaveAttribute("href", "tel:+522313120174");
    expect(call.className).toContain("bottom-24");
    expect(call.className).toContain("md:bottom-5");
  });
});
