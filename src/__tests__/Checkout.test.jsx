// src/__tests__/Checkout.test.jsx
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { ToastProvider } from "../context/ToastContext";
import Checkout from "../pages/Checkout";

describe("Checkout.jsx", () => {
  test("no permite continuar si faltan datos de envío", () => {
    render(
      <BrowserRouter>
        <ToastProvider>
          <Checkout />
        </ToastProvider>
      </BrowserRouter>
    );

    // Busca solo el botón, no el título duplicado
    const boton = screen.getByRole("button", { name: /Finalizar Compra/i });
    fireEvent.click(boton);

    expect(screen.getByTestId('toast-mensaje')).toBeInTheDocument();
  });
});
