// src/pages/Nosotros.jsx
import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

function Nosotros() {
  return (
    <Container className="my-5">
      {/* Encabezado */}
      <div className="text-center mb-5">
        <h1 className="fw-bold text-danger">Sobre Nosotros</h1>
        <p className="text-muted fs-5">
          En <strong>Pastelería Mil Sabores</strong>, horneamos momentos dulces desde el corazón.
        </p>
        <hr className="w-25 mx-auto border-danger border-2" />
      </div>

      {/* Sección historia + imagen */}
      <Row className="align-items-center mb-5">
        <Col md={6} className="mb-4 mb-md-0">
          <img
            src="/img/nosotros_tienda.jpg"
            alt="Nuestra pastelería"
            className="img-fluid rounded-4 shadow"
          />
        </Col>
        <Col md={6}>
          <h3 className="fw-bold text-danger mb-3">Nuestra Historia</h3>
          <p className="text-muted" style={{ lineHeight: "1.8" }}>
            Nacimos en el corazón de Santiago con una pasión: combinar recetas tradicionales
            con toques modernos. Desde nuestras primeras tortas caseras hasta los postres
            gourmet actuales, cada creación refleja dedicación, amor y calidad.
          </p>
          <p className="text-muted" style={{ lineHeight: "1.8" }}>
            Nuestro compromiso es ofrecer experiencias únicas a través del sabor, cuidando
            cada detalle, desde la selección de ingredientes hasta la presentación final.
          </p>
        </Col>
      </Row>

      {/* Misión, Visión, Valores */}
      <Row className="text-center g-4">
        <Col md={4}>
          <Card className="border-0 shadow-sm h-100 p-3">
            <Card.Img
              variant="top"
              src="/img/mision.jpg"
              className="rounded-3"
              style={{ height: "180px", objectFit: "cover" }}
            />
            <Card.Body>
              <Card.Title className="text-danger fw-bold">Nuestra Misión</Card.Title>
              <Card.Text>
                Crear postres que inspiren felicidad, elaborados con ingredientes frescos y amor por lo artesanal.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="border-0 shadow-sm h-100 p-3">
            <Card.Img
              variant="top"
              src="/img/vision.jpg"
              className="rounded-3"
              style={{ height: "180px", objectFit: "cover" }}
            />
            <Card.Body>
              <Card.Title className="text-danger fw-bold">Nuestra Visión</Card.Title>
              <Card.Text>
                Ser reconocidos como la pastelería artesanal más querida de Chile, innovando sin perder lo tradicional.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="border-0 shadow-sm h-100 p-3">
            <Card.Img
              variant="top"
              src="/img/valores.jpg"
              className="rounded-3"
              style={{ height: "180px", objectFit: "cover" }}
            />
            <Card.Body>
              <Card.Title className="text-danger fw-bold">Nuestros Valores</Card.Title>
              <Card.Text>
                Calidad, honestidad y pasión por lo que hacemos. Cada postre cuenta una historia y lleva una sonrisa.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Cierre */}
      <div className="text-center mt-5">
        <h4 className="fw-bold text-danger">¡Gracias por ser parte de nuestra historia!</h4>
        <p className="text-muted">
          Te esperamos para seguir creando momentos inolvidables, un pastel a la vez. 🎂
        </p>
      </div>
    </Container>
  );
}

export default Nosotros;
