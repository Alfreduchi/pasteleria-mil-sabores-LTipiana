// src/pages/Checkout.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


function Checkout() {
  const navigate = useNavigate();
  const [nombre, setNombre] = useState("");
  const [direccion, setDireccion] = useState("");
  const [metodoPago, setMetodoPago] = useState("Tarjeta");
  const [carrito, setCarrito] = useState([]);

  // Cargar el carrito desde localStorage cuando se entra a checkout
  React.useEffect(() => {
    const carritoGuardado = JSON.parse(localStorage.getItem("carrito")) || [];
    setCarrito(carritoGuardado);
  }, []);

  const finalizarCompra = () => {
    if (!nombre || !direccion) {
      alert("Por favor completa tu nombre y dirección antes de continuar.");
      return;
    }

    const compra = {
      nombre,
      direccion,
      metodoPago,
      carrito,
    };

    // Guardamos por si se necesita luego
    localStorage.setItem("ultimaCompra", JSON.stringify(compra));

    // Enviamos los datos a ResumenCompra
    navigate("/resumen-compra", { state: { compra } });
  };

  return (
    <div className="container my-5">
      <h2 className="mb-4 text-center">🧾 Finalizar Compra</h2>

      <div className="card shadow-sm p-4">
        <div className="mb-3">
          <label className="form-label fw-bold">Nombre completo</label>
          <input
            type="text"
            className="form-control"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ej: María González"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-bold">Dirección de envío</label>
          <input
            type="text"
            className="form-control"
            value={direccion}
            onChange={(e) => setDireccion(e.target.value)}
            placeholder="Ej: Calle Las Flores 123, Santiago"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-bold">Método de pago</label>
          <select
            className="form-select"
            value={metodoPago}
            onChange={(e) => setMetodoPago(e.target.value)}
          >
            <option value="Tarjeta">Tarjeta de Crédito / Débito</option>
            <option value="Transferencia">Transferencia Bancaria</option>
            <option value="Efectivo">Pago en Efectivo</option>
          </select>
        </div>

        <button
          className="btn btn-danger w-100 mt-3"
          onClick={finalizarCompra}
        >
          💳 Finalizar Compra
        </button>
      </div>
    </div>
  );
}

export default Checkout;
