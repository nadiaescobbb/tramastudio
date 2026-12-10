import { describe, it, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "@/App";

describe("App routes", () => {
  it("renders NotFound for unknown project routes", async () => {
    render(
      <MemoryRouter initialEntries={["/proyectos/slug-inexistente"]}>
        <App />
      </MemoryRouter>
    );

    expect(
      await screen.findByText(/No encontramos esta página/i, {}, { timeout: 10000 })
    ).toBeInTheDocument();

    expect(screen.getByRole("link", { name: /Volver al inicio/i })).toHaveAttribute(
      "href",
      "/",
    );
    await waitFor(() =>
      expect(document.querySelector('meta[name="robots"]')).toHaveAttribute(
        "content",
        "noindex,follow",
      ),
    );
  });
});