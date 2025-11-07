import React, { useState } from "react";
import { Container, Card, Button } from "react-bootstrap";
import productos from "../data/productos";

function Categorias() {
  const categorias = [...new Set(productos.map((p) => p.categoria))];
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(null);

  const productosFiltrados = categoriaSeleccionada
    ? productos.filter((p) => p.categoria === categoriaSeleccionada)
    : [];

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4 fw-bold text-danger">Categorías</h2>

      {/* Vista principal: tarjetas de categorías */}
      {!categoriaSeleccionada && (
        <div className="d-flex flex-wrap justify-content-center gap-4">
          {categorias.map((cat, index) => (
            <Card
              key={index}
              className="shadow-sm border-0 text-center hover-card"
              style={{ width: "14rem", cursor: "pointer" }}
              onClick={() => setCategoriaSeleccionada(cat)}
            >
              <Card.Img
                variant="top"
                src={`/img/${productos.find((p) => p.categoria === cat)?.imagen}`}
                alt={cat}
                style={{
                  height: "150px",
                  objectFit: "cover",
                  borderRadius: "10px 10px 0 0",
                }}
              />
              <Card.Body>
                <Card.Title className="text-danger fw-bold">{cat}</Card.Title>
              </Card.Body>
            </Card>
          ))}
        </div>
      )}

      {/* Vista de productos por categoría */}
      {categoriaSeleccionada && (
        <div className="mt-5">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="text-danger fw-bold">{categoriaSeleccionada}</h3>
            <Button
              variant="outline-danger"
              onClick={() => setCategoriaSeleccionada(null)}
            >
              ← Volver a Categorías
            </Button>
          </div>

          <div className="row">
            {productosFiltrados.map((p) => (
              <div key={p.codigo} className="col-md-4 col-lg-3 mb-4">
                <Card className="shadow-sm border-0 h-100 hover-card">
                  <Card.Img
                    variant="top"
                    src={`/img/${p.imagen}`}
                    alt={p.nombre}
                    style={{
                      height: "180px",
                      objectFit: "cover",
                      borderRadius: "10px 10px 0 0",
                    }}
                  />
                  <Card.Body>
                    <Card.Title>{p.nombre}</Card.Title>
                    <Card.Text className="text-muted small">
                      {p.descripcion}
                    </Card.Text>
                    <Card.Text className="fw-bold text-danger">
                      ${p.precio.toLocaleString("es-CL")}
                    </Card.Text>
                    <Button variant="danger" size="sm">
                      Agregar al carrito
                    </Button>
                  </Card.Body>
                </Card>
              </div>
            ))}
          </div>
        </div>
      )}
    </Container>
  );
}

export default Categorias;
