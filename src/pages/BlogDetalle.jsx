// src/pages/BlogDetalle.jsx
import { useParams, useNavigate } from "react-router-dom";
import blogs from "../data/blogs";
import { Button, Container } from "react-bootstrap";

function BlogDetalle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const blog = blogs.find((b) => b.id === parseInt(id));

  if (!blog) {
    return (
      <Container className="text-center my-5">
        <h3 className="text-danger">Artículo no encontrado 😕</h3>
        <Button
          variant="outline-danger"
          className="mt-3"
          onClick={() => navigate("/blogs")}
        >
          ← Volver al blog
        </Button>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      {/* Imagen principal */}
      <div className="position-relative mb-4">
        <img
          src={`/img/${blog.imagen}`}
          alt={blog.titulo}
          className="img-fluid rounded-4 shadow-lg w-100 blog-banner"
          style={{ maxHeight: "450px", objectFit: "cover" }}
        />
        <div
          className="position-absolute bottom-0 start-0 w-100 text-white p-4"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.6) 100%)",
          }}
        >
          <h1 className="fw-bold">{blog.titulo}</h1>
          <p className="small">
            🕒 {blog.fecha} — ✍️ {blog.autor}
          </p>
        </div>
      </div>

      {/* Contenido del blog */}
      <div className="bg-light p-4 rounded-4 shadow-sm">
        <p
          className="fs-5 text-muted"
          style={{ lineHeight: "1.9", whiteSpace: "pre-line" }}
        >
          {blog.contenido}
        </p>

        <div className="text-center mt-4">
          <Button
            variant="danger"
            onClick={() => navigate("/blogs")}
            className="px-4"
          >
            ← Volver al blog
          </Button>
        </div>
      </div>

      {/* Recomendaciones */}
      <div className="mt-5 text-center">
        <h4 className="fw-bold text-danger mb-3">Te puede interesar</h4>
        <div className="d-flex flex-wrap justify-content-center gap-4">
          {blogs
            .filter((b) => b.id !== blog.id)
            .map((reco) => (
              <div
                key={reco.id}
                className="card border-0 shadow-sm"
                style={{ width: "18rem", cursor: "pointer" }}
                onClick={() => navigate(`/blog/${reco.id}`)}
              >
                <img
                  src={`/img/${reco.imagen}`}
                  className="card-img-top"
                  alt={reco.titulo}
                  style={{ height: "180px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h6 className="card-title text-danger fw-bold">
                    {reco.titulo}
                  </h6>
                  <p className="card-text small text-muted">
                    {reco.resumen.slice(0, 80)}...
                  </p>
                </div>
              </div>
            ))}
        </div>
      </div>
    </Container>
  );
}

export default BlogDetalle;
