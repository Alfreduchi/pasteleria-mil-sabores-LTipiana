// src/__tests__/Home.test.jsx
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Home from "../pages/Home";

describe("Home.jsx", () => {
  test("renderiza correctamente el título de promociones", () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    );

    expect(
      screen.getByText(/Promociones de la Semana/i)
    ).toBeInTheDocument();
  });
});
