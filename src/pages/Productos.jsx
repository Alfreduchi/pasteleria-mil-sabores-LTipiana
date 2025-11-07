// src/pages/Productos.jsx
import { useState } from "react";
import { Button } from "react-bootstrap";
import productos from "../data/productos";
import ProductoCard from "../components/ProductoCard";
import { useToast } from "../context/ToastContext";

function Productos() {
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("Todas");
  const categorias = ["Todas", ...new Set(productos.map((p) => p.categoria))];
  const { mostrarToast } = useToast();

  const agregarAlCarrito = (producto) => {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    const existe = carrito.find((p) => p.codigo === producto.codigo);

    if (existe) {
      existe.cantidad += 1;
    } else {
      carrito.push({ ...producto, cantidad: 1 });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));

    window.dispatchEvent(new Event("carritoActualizado"));

    mostrarToast(`Agregaste "${producto.nombre}" al carrito 🛒`, "success");
  };

  // ✅ Emitir evento para actualizar el carrito flotante
  window.dispatchEvent(new Event("carritoActualizado"));

  const productosFiltrados =
    categoriaSeleccionada === "Todas"
      ? productos
      : productos.filter((p) => p.categoria === categoriaSeleccionada);

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Nuestros Productos</h2>

      {/* Botones de categorías */}
      <div className="text-center mb-4 flex-wrap d-flex justify-content-center gap-2">
        {categorias.map((cat) => (
          <Button
            key={cat}
            variant={categoriaSeleccionada === cat ? "danger" : "outline-danger"}
            onClick={() => setCategoriaSeleccionada(cat)}
          >
            {cat}
          </Button>
        ))}
      </div>

      {/* Lista de productos */}
      <div className="row">
        {productosFiltrados.length > 0 ? (
          productosFiltrados.map((p) => (
            <div key={p.codigo} className="col-md-4 col-lg-3 mb-4">
              <ProductoCard producto={p} agregarAlCarrito={agregarAlCarrito} />
            </div>
          ))
        ) : (
          <p className="text-center text-muted">
            No hay productos en esta categoría.
          </p>
        )}
      </div>
    </div>
  );
}

export default Productos;

