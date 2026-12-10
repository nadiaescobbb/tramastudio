import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContactForm } from "@/components/ContactForm";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("ContactForm", () => {
  it("keeps the service required and budget optional", () => {
    const { container } = render(<ContactForm />);

    expect(container.querySelector('input[name="service"]')).toBeRequired();
    expect(container.querySelector('input[name="budget"]')).not.toBeRequired();
    expect(screen.getByText("¿Qué necesitás? *")).toBeInTheDocument();
    expect(screen.getByText("Presupuesto estimado")).toBeInTheDocument();
  });

  it("submits without a budget and shows the confirmation", async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(JSON.stringify({ success: "true" }), { status: 200 }),
    );
    vi.stubGlobal("fetch", fetchMock);
    render(<ContactForm />);

    fireEvent.change(screen.getByLabelText("Nombre y apellido *"), {
      target: { value: "Nadia Escobar" },
    });
    fireEvent.change(screen.getByLabelText("Email de contacto *"), {
      target: { value: "nadia@example.com" },
    });
    fireEvent.click(screen.getByLabelText("Sitios web y landing pages"));
    fireEvent.change(screen.getByLabelText("¿Qué necesitás resolver? *"), {
      target: { value: "Necesito presentar mi negocio en internet." },
    });

    const form = screen.getByRole("button", { name: "Enviar mi proyecto" }).closest("form");

    if (!form) {
      throw new Error("Contact form was not rendered");
    }

    fireEvent.submit(form);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(
      await screen.findByText(
        "Recibimos tu consulta. Gracias por contarnos sobre tu proyecto.",
      ),
    ).toBeInTheDocument();

    const request = fetchMock.mock.calls[0]?.[1];
    expect(request).toBeDefined();
    expect(JSON.parse(String(request?.body))).toMatchObject({
      service: "Sitios web y landing pages",
      budget: "",
    });
  }, 10000);

  it("shows the short-message validation and WhatsApp alternative", async () => {
    render(<ContactForm />);

    fireEvent.change(screen.getByLabelText("¿Qué necesitás resolver? *"), {
      target: { value: "Muy corto" },
    });
    const form = screen.getByRole("button", { name: "Enviar mi proyecto" }).closest("form");

    if (!form) {
      throw new Error("Contact form was not rendered");
    }

    fireEvent.submit(form);

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(
        "Contanos un poco más sobre tu proyecto (mínimo 10 caracteres).",
      );
    });
    expect(
      screen.getByRole("link", { name: /Enviar directamente por WhatsApp/ }),
    ).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/5493625142700?text="),
    );
  });
});
