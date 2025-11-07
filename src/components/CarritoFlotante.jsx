import { useEffect, useState } from "react";
import { Offcanvas, Button, Table } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useToast } from "../context/ToastContext";

function CarritoFlotante() {
  const [mostrar, setMostrar] = useState(false);
  const [carrito, setCarrito] = useState([]);
  const [total, setTotal] = useState(0);
  const navigate = useNavigate();
  const { mostrarToast } = useToast();

  // 🔹 Cargar el carrito desde localStorage
  useEffect(() => {
    const cargarCarrito = () => {
      const cart = JSON.parse(localStorage.getItem("carrito")) || [];
      setCarrito(cart);
      calcularTotal(cart);
    };

    cargarCarrito();
    window.addEventListener("carritoActualizado", cargarCarrito);
    return () => window.removeEventListener("carritoActualizado", cargarCarrito);
  }, []);

  // 🔹 Calcular total
  const calcularTotal = (cart) => {
    const totalCalc = cart.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
    setTotal(totalCalc);
  };

  // 🔹 Actualizar carrito y localStorage
  const actualizarCarrito = (nuevoCarrito) => {
    setCarrito(nuevoCarrito);
    localStorage.setItem("carrito", JSON.stringify(nuevoCarrito));
    calcularTotal(nuevoCarrito);
  };

  // 🔹 Aumentar cantidad
  const aumentarCantidad = (codigo) => {
    const nuevoCarrito = carrito.map((p) =>
      p.codigo === codigo ? { ...p, cantidad: p.cantidad + 1 } : p
    );
    actualizarCarrito(nuevoCarrito);
  };

  // 🔹 Disminuir cantidad
  const disminuirCantidad = (codigo) => {
    const nuevoCarrito = carrito
      .map((p) =>
        p.codigo === codigo ? { ...p, cantidad: p.cantidad - 1 } : p
      )
      .filter((p) => {
        if (p.cantidad <= 0) {
          mostrarToast(`"${p.nombre}" eliminado del carrito 🗑️`, "warning");
          return false;
        }
        return true;
      });
    actualizarCarrito(nuevoCarrito);
  };

  // 🔹 Eliminar producto
  const eliminarProducto = (codigo) => {
    const nuevoCarrito = carrito.filter((p) => p.codigo !== codigo);
    actualizarCarrito(nuevoCarrito);
    mostrarToast("Producto eliminado del carrito 🗑️", "warning");
  };

  // 🔹 Vaciar carrito
  const vaciarCarrito = () => {
    setCarrito([]);
    localStorage.removeItem("carrito");
    setTotal(0);
    mostrarToast("Carrito vaciado 🧹", "info");
  };

  // 🔹 Ir al Checkout
  const irACheckout = () => {
    if (carrito.length === 0) {
      mostrarToast("Tu carrito está vacío ❗", "danger");
      return;
    }
    setMostrar(false);
    mostrarToast("Redirigiendo al pago 💳", "success");
    setTimeout(() => navigate("/checkout"), 800);
  };

  return (
    <>
      {/* 🛒 Botón flotante */}
      <Button
        variant="danger"
        className="rounded-circle position-fixed shadow"
        style={{
          bottom: "30px",
          right: "30px",
          width: "60px",
          height: "60px",
          zIndex: 1050,
          fontSize: "1.5rem",
        }}
        onClick={() => setMostrar(true)}
      >
        🛒
      </Button>

      {/* 🧁 Panel lateral del carrito */}
      <Offcanvas show={mostrar} onHide={() => setMostrar(false)} placement="end">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>🧁 Tu Carrito</Offcanvas.Title>
        </Offcanvas.Header>

        <Offcanvas.Body>
          {carrito.length === 0 ? (
            <p className="text-center text-muted mt-4">Tu carrito está vacío.</p>
          ) : (
            <>
              <Table bordered hover responsive>
                <thead>
                  <tr className="text-center align-middle">
                    <th>Producto</th>
                    <th style={{ width: "120px" }}>Cantidad</th>
                    <th>Precio</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {carrito.map((p) => (
                    <tr key={p.codigo} className="align-middle">
                      <td>{p.nombre}</td>
                      <td className="text-center">
                        <div className="d-flex justify-content-center align-items-center">
                          <Button
                            variant="outline-secondary"
                            size="sm"
                            onClick={() => disminuirCantidad(p.codigo)}
                          >
                            ➖
                          </Button>
                          <span className="mx-2 fw-bold">{p.cantidad}</span>
                          <Button
                            variant="outline-secondary"
                            size="sm"
                            onClick={() => aumentarCantidad(p.codigo)}
                          >
                            ➕
                          </Button>
                        </div>
                      </td>
                      <td className="text-center">
                        ${(p.precio * p.cantidad).toLocaleString()}
                      </td>
                      <td className="text-center">
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => eliminarProducto(p.codigo)}
                        >
                          ✖
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>

              {/* Total */}
              <div className="d-flex justify-content-between align-items-center mt-3">
                <h5 className="mb-0">Total:</h5>
                <h5 className="text-success mb-0">${total.toLocaleString()}</h5>
              </div>

              {/* Botones finales */}
              <div className="d-flex justify-content-between mt-4">
                <Button variant="outline-secondary" onClick={vaciarCarrito}>
                  Vaciar
                </Button>
                <Button variant="success" onClick={irACheckout}>
                  Finalizar Compra
                </Button>
              </div>
            </>
          )}
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}

export default CarritoFlotante;
