import { useEffect, useState } from "react";
import productos from "../data/productos";
import ProductoCard from "../components/ProductoCard";
import { useToast } from "../context/ToastContext";

function Ofertas() {
  const [productosOferta, setProductosOferta] = useState([]);
  const { mostrarToast } = useToast();

  // ✅ Cargar productos en oferta (precios estáticos)
  useEffect(() => {
    const descuentos = [
      { codigo: "TC001", descuento: 0.2 }, // -20%
      { codigo: "TT001", descuento: 0.15 }, // -15%
      { codigo: "PI001", descuento: 0.25 }, // -25%
      { codigo: "PV001", descuento: 0.3 }, // -30%
    ];

    const enOferta = productos
      .filter((p) => descuentos.find((d) => d.codigo === p.codigo))
      .map((p) => {
        const desc = descuentos.find((d) => d.codigo === p.codigo).descuento;
        return {
          ...p,
          precioOriginal: p.precio,
          precioOferta: Math.round(p.precio * (1 - desc)),
          descuento: desc * 100,
        };
      });

    setProductosOferta(enOferta);
  }, []);

  // ✅ Función para agregar producto al carrito
  const agregarAlCarrito = (producto) => {
    // 👇 declarar la variable ANTES de usarla
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    const productoConDescuento = {
      ...producto,
      precio: producto.precioOferta,
    };

    const existe = carrito.find((p) => p.codigo === producto.codigo);

    if (existe) {
      existe.cantidad += 1;
    } else {
      carrito.push({ ...productoConDescuento, cantidad: 1 });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));

    // 👇 Evita el error de actualización cruzada
    setTimeout(() => {
      window.dispatchEvent(new Event("carritoActualizado"));
    }, 0);

    mostrarToast(`Agregaste "${producto.nombre}" (en oferta 🏷️) al carrito 🛒`, "success");
  };

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">🎉 Productos en Oferta 🎉</h2>
      <p className="text-center text-muted mb-5">
        Aprovecha nuestros descuentos especiales por tiempo limitado.
      </p>

      <div className="row">
        {productosOferta.map((p) => (
          <div key={p.codigo} className="col-md-4 col-lg-3 mb-4">
            <div className="card shadow-sm border-0 h-100">
              <img
                src={`/img/${p.imagen}`}
                alt={p.nombre}
                className="card-img-top img-fluid"
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h5 className="card-title">{p.nombre}</h5>
                <p className="text-muted small mb-1">{p.categoria}</p>
                <p className="mb-1">
                  <span className="text-decoration-line-through text-muted me-2">
                    ${p.precioOriginal.toLocaleString()}
                  </span>
                  <strong className="text-danger">
                    ${p.precioOferta.toLocaleString()}
                  </strong>
                </p>
                <p className="text-success fw-bold">
                  -{p.descuento}% de descuento
                </p>
                <button
                  className="btn btn-outline-danger w-100"
                  onClick={() => agregarAlCarrito(p)}
                >
                  🛒 Agregar al carrito
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Ofertas;
