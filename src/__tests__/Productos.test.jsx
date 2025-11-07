import { render, screen, fireEvent } from "@testing-library/react";
import Productos from "../pages/Productos";
import { ToastProvider } from "../context/ToastContext";
import { BrowserRouter } from "react-router-dom";

describe("Productos.jsx", () => {
  beforeEach(() => {
    // ✅ Moqueamos localStorage completo
    const localStorageMock = (function () {
      let store = {};
      return {
        getItem: jest.fn((key) => store[key] || null),
        setItem: jest.fn((key, value) => {
          store[key] = String(value);
        }),
        clear: jest.fn(() => {
          store = {};
        }),
        removeItem: jest.fn((key) => {
          delete store[key];
        }),
      };
    })();
    Object.defineProperty(window, "localStorage", {
      value: localStorageMock,
    });
  });

  test("agrega un producto al carrito y guarda en localStorage", () => {
    render(
      <BrowserRouter>
        <ToastProvider>
          <Productos />
        </ToastProvider>
      </BrowserRouter>
    );

    // ✅ Busca el primer botón con "Agregar"
    const botonAgregar = screen.getAllByText(/🛒\s?Agregar/i)[0];
    fireEvent.click(botonAgregar);

    // ✅ Verifica que se haya guardado algo en localStorage
    expect(window.localStorage.setItem).toHaveBeenCalled();
  });
});
