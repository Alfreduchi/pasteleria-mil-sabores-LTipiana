// src/components/ProductoCard.jsx
import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function ProductoCard({ producto, agregarAlCarrito }) {
  return (
    <Card className="h-100 shadow-sm">
      <Card.Img
        variant="top"
        src={`/img/${producto.imagen}`}
        alt={producto.nombre}
        style={{ height: "200px", objectFit: "cover" }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{producto.nombre}</Card.Title>
        <Card.Text className="text-muted mb-2">{producto.categoria}</Card.Text>
        <Card.Text className="flex-grow-1">
          {producto.descripcion.slice(0, 60)}...
        </Card.Text>
        <h5 className="text-danger mb-3">${producto.precio.toLocaleString()}</h5>
        <div className="d-flex justify-content-between mt-auto">
          <Button variant="outline-danger" onClick={() => agregarAlCarrito(producto)}>
            🛒 Agregar
          </Button>
          <Link to={`/producto/${producto.codigo}`} className="btn btn-outline-secondary">
            Ver Detalles
          </Link>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProductoCard;
