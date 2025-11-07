// src/pages/Blogs.jsx
import blogs from "../data/blogs";
import { Card, Button, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function Blogs() {
  const navigate = useNavigate();

  return (
    <div className="container my-5">
      {/* Encabezado */}
      <div className="text-center mb-5">
        <h1 className="fw-bold text-danger display-5">Nuestro Blog</h1>
        <p className="text-muted fs-5">
          Inspiraciones dulces, secretos de pastelería y tendencias del sabor 🍓
        </p>
        <hr className="w-25 mx-auto border-danger border-2" />
      </div>

      {/* Listado de artículos */}
      <Row className="g-4 justify-content-center">
        {blogs.map((blog) => (
          <Col key={blog.id} md={6} lg={5}>
            <Card
              className="border-0 shadow-sm h-100 blog-card overflow-hidden"
              style={{ cursor: "pointer" }}
              onClick={() => navigate(`/blog/${blog.id}`)}
            >
              <div className="blog-img-container">
                <Card.Img
                  variant="top"
                  src={`/img/${blog.imagen}`}
                  className="blog-img"
                  alt={blog.titulo}
                />
                <div className="blog-overlay">
                  <span className="badge bg-danger text-white p-2">Nuevo</span>
                </div>
              </div>
              <Card.Body>
                <Card.Title className="fw-bold text-danger mb-2">
                  {blog.titulo}
                </Card.Title>
                <Card.Text className="text-muted">{blog.resumen}</Card.Text>
                <Button
                  variant="outline-danger"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/blog/${blog.id}`);
                  }}
                >
                  Leer más →
                </Button>
              </Card.Body>
              <Card.Footer className="bg-light text-muted small">
                🕒 {blog.fecha} — ✍️ {blog.autor}
              </Card.Footer>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default Blogs;

