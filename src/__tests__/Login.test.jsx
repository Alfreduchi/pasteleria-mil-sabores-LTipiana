import { render, screen, fireEvent } from "@testing-library/react";
import Login from "../pages/Login";
import { AuthProvider } from "../context/AuthContext";
import { ToastProvider } from "../context/ToastContext";
import { BrowserRouter } from "react-router-dom";

describe("Login.jsx", () => {
  test("muestra error si las credenciales son incorrectas", () => {
    render(
      <BrowserRouter>
        <AuthProvider>
          <ToastProvider>
            <Login />
          </ToastProvider>
        </AuthProvider>
      </BrowserRouter>
    );

    fireEvent.change(screen.getByPlaceholderText(/Correo/i), {
      target: { value: "usuario@invalido.com" },
    });
    fireEvent.change(screen.getByPlaceholderText(/Contraseña/i), {
      target: { value: "incorrecta" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Ingresar/i }));

    expect(screen.getByText(/Credenciales incorrectas/i)).toBeInTheDocument();
  });

  test("muestra mensaje si se deja un campo vacío", () => {
    render(
      <BrowserRouter>
        <AuthProvider>
          <ToastProvider>
            <Login />
          </ToastProvider>
        </AuthProvider>
      </BrowserRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /Ingresar/i }));

    // ✅ Verificamos que el toast aparezca
    expect(screen.getByTestId("toast-mensaje")).toBeInTheDocument();
  });
});

