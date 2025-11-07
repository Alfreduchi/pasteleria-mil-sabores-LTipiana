import { render, screen, fireEvent } from "@testing-library/react";
import CarritoFlotante from "../components/CarritoFlotante";
import { ToastProvider } from "../context/ToastContext";
import { BrowserRouter } from "react-router-dom";

describe("CarritoFlotante.jsx", () => {
  test("abre el carrito correctamente y muestra mensaje vacío", () => {
    render(
      <BrowserRouter>
        <ToastProvider>
          <CarritoFlotante />
        </ToastProvider>
      </BrowserRouter>
    );

    const botonCarrito = screen.getByText("🛒");
    fireEvent.click(botonCarrito);

    // ✅ Verifica que el texto del carrito vacío se muestre
    expect(screen.getByText(/Tu carrito está vacío/i)).toBeInTheDocument();
  });
});
