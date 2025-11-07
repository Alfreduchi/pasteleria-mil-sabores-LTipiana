// src/pages/ProductoDetalle.jsx
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import productos from "../data/productos";
import { Button, Row, Col, Card } from "react-bootstrap";
import { useToast } from "../context/ToastContext";

function ProductoDetalle() {
  const { codigo } = useParams();
  console.log("🔍 Código recibido desde URL:", codigo);
  const navigate = useNavigate();
  const { mostrarToast } = useToast();

  // Buscar producto actual por su código
  const producto = productos.find(
        (p) => p.codigo.toLowerCase() === codigo.toLowerCase()
    );

  if (!producto) {
    return <h4 className="text-center mt-5">Producto no encontrado 😕</h4>;
  }

  const agregarAlCarrito = () => {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    const existe = carrito.find((p) => p.codigo === producto.codigo);

    if (existe) {
      existe.cantidad += 1;
    } else {
      carrito.push({ ...producto, cantidad: 1 });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarToast(`Agregaste "${producto.nombre}" al carrito 🛒`, "success");
  };

  // Obtener productos sugeridos (de la misma categoría)
  const sugeridos = productos
    .filter((p) => p.categoria === producto.categoria && p.codigo !== producto.codigo)
    .slice(0, 3);

  return (
    <div className="container my-5">
      <Row className="align-items-center mb-5">
        <Col md={6}>
          <img
            src={`/img/${producto.imagen}`}
            alt={producto.nombre}
            className="img-fluid rounded shadow"
          />
        </Col>
        <Col md={6}>
          <h2 className="fw-bold">{producto.nombre}</h2>
          <p className="text-muted">{producto.descripcion}</p>
          <p>
            <strong>Categoría:</strong> {producto.categoria}
          </p>
          <h4 className="text-danger fw-bold mb-3">
            ${producto.precio.toLocaleString("es-CL")}
          </h4>
          <Button variant="danger" className="me-2" onClick={agregarAlCarrito}>
            Agregar al carrito
          </Button>
          <Button variant="outline-secondary" onClick={() => navigate("/productos")}>
            Volver a productos
          </Button>
        </Col>
      </Row>

      {/* 🔸 Recomendaciones */}
      {sugeridos.length > 0 && (
        <section className="mt-5">
          <h4 className="fw-bold mb-4 text-center">También te puede gustar</h4>
          <Row className="g-4">
            {sugeridos.map((s) => (
              <Col key={s.codigo} md={4}>
                <Card className="shadow-sm h-100">
                  <Card.Img
                    variant="top"
                    src={`/img/${s.imagen}`}
                    style={{ height: "220px", objectFit: "cover" }}
                  />
                  <Card.Body>
                    <Card.Title>{s.nombre}</Card.Title>
                    <Card.Text className="text-danger fw-bold">
                      ${s.precio.toLocaleString("es-CL")}
                    </Card.Text>
                    <Button
                      variant="outline-danger"
                      onClick={() => navigate(`/producto/${s.codigo}`)}
                    >
                      Ver detalles
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </section>
      )}
    </div>
  );
}

export default ProductoDetalle;
