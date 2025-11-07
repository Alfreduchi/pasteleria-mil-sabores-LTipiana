import React from "react";
import { Carousel, Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom"; // ✅ Importamos useNavigate

function Home() {
  const navigate = useNavigate(); // ✅ Inicializamos navigate

  return (
    <div className="home">
      {/* Hero con carrusel */}
      <Carousel fade>
        <Carousel.Item>
          <img
            className="d-block w-100 rounded"
            src="/img/banner_tortas.jpg"
            alt="Promoción de Tortas"
          />
          <Carousel.Caption className="bg-dark bg-opacity-50 rounded p-2">
            <h3>Endulza tu día con nuestras tortas</h3>
            <p>Promociones especiales todo el mes 🍰</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100 rounded"
            src="/img/banner_postres.jpg"
            alt="Postres especiales"
          />
          <Carousel.Caption className="bg-dark bg-opacity-50 rounded p-2">
            <h3>Postres artesanales</h3>
            <p>Hechos con amor y los mejores ingredientes ❤️</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100 rounded"
            src="/img/banner_ofertas.jpg"
            alt="Ofertas especiales"
          />
          <Carousel.Caption className="bg-dark bg-opacity-50 rounded p-2">
            <h3>Ofertas de temporada</h3>
            <p>Hasta un 25% de descuento en productos seleccionados 🎉</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>

      {/* Sección de promociones */}
      <section className="container my-5">
        <h2 className="text-center mb-4">🎂 Promociones de la Semana 🎂</h2>
        <div className="row justify-content-center">
          <div className="col-md-4 mb-4">
            <Card className="shadow-lg border-0">
              <Card.Img variant="top" src="/img/tc_chocolate.jpg" />
              <Card.Body className="text-center">
                <Card.Title>Torta de Chocolate</Card.Title>
                <Card.Text>
                  Antes: <del>$45.000</del> <br /> Ahora: <strong>$39.000</strong>
                </Card.Text>
                <Button variant="danger" onClick={() => navigate("/productos")}>
                  Dirigirse a productos
                </Button>
              </Card.Body>
            </Card>
          </div>

          <div className="col-md-4 mb-4">
            <Card className="shadow-lg border-0">
              <Card.Img variant="top" src="/img/pi_tiramisu.jpg" />
              <Card.Body className="text-center">
                <Card.Title>Tiramisú Clásico</Card.Title>
                <Card.Text>
                  Antes: <del>$5.500</del> <br /> Ahora: <strong>$4.500</strong>
                </Card.Text>
                <Button variant="danger" onClick={() => navigate("/productos")}>
                  Dirigirse a productos
                </Button>
              </Card.Body>
            </Card>
          </div>

          <div className="col-md-4 mb-4">
            <Card className="shadow-lg border-0">
              <Card.Img variant="top" src="/img/pv_galletas.jpg" />
              <Card.Body className="text-center">
                <Card.Title>Galletas Veganas</Card.Title>
                <Card.Text>
                  Antes: <del>$4.500</del> <br /> Ahora: <strong>$3.500</strong>
                </Card.Text>
                <Button variant="danger" onClick={() => navigate("/productos")}>
                  Dirigirse a productos
                </Button>
              </Card.Body>
            </Card>
          </div>
        </div>
      </section>

      {/* Frase final */}
      <section className="text-center bg-light py-5 mt-5">
        <h3 className="fw-bold text-danger mb-3">
          “Mil Sabores para cada momento especial”
        </h3>
        <p className="text-muted mb-0">
          Descubre nuestras creaciones y haz de tu celebración algo inolvidable 💖
        </p>
      </section>

      {/* 📍 Ubicación */}
      <section className="mt-5 text-center">
        <h2 className="fw-bold mb-3">Encuéntranos</h2>
        <p className="text-muted">
          📍 <strong>Pastelería Mil Sabores</strong> <br />
          Av. Alonso de Ovalle 1586, Santiago Centro, Chile
        </p>

        <div className="ratio ratio-16x9 mt-3 shadow rounded-3 overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3329.089036516703!2d-70.66055162430922!3d-33.44698677339089!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9662c507f91be917%3A0xcfac72a68dd4b986!2sDuoc%20UC%20-%20Sede%20Padre%20Alonso%20de%20Ovalle!5e0!3m2!1ses!2scl!4v1762408234934!5m2!1ses!2scl"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Ubicación Pastelería Mil Sabores"
          ></iframe>
        </div>
      </section>
    </div>
  );
}

export default Home;

