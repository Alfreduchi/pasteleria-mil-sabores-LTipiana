import { Link } from "react-router-dom";
import logo from "../assets/logo.jpg";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const [expanded, setExpanded] = useState(false);
  const { usuario, logout } = useAuth();

  const cerrarSesion = () => {
    logout();
    setExpanded(false);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold text-brown d-flex align-items-center" to="/">
          <img src={logo} alt="Logo Mil Sabores" width="55" height="55" className="me-2 rounded-circle border border-danger" />
          Mil Sabores
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setExpanded(!expanded)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${expanded ? "show" : ""}`}>
          <ul className="navbar-nav mx-auto text-center">
            <li className="nav-item"><Link to="/" className="nav-link" onClick={() => setExpanded(false)}>Inicio</Link></li>
            <li className="nav-item"><Link to="/productos" className="nav-link" onClick={() => setExpanded(false)}>Productos</Link></li>
            <li className="nav-item"><Link to="/blogs" className="nav-link" onClick={() => setExpanded(false)}>Blogs</Link></li>
            <li className="nav-item"><Link to="/nosotros" className="nav-link" onClick={() => setExpanded(false)}>Nosotros</Link></li>
            <li className="nav-item"><Link to="/contacto" className="nav-link" onClick={() => setExpanded(false)}>Contacto</Link></li>
            <li className="nav-item"><Link to="/categorias" className="nav-link" onClick={() => setExpanded(false)}>Categorias</Link></li>
            <li className="nav-item"><Link to="/ofertas" className="nav-link" onClick={() => setExpanded(false)}>Ofertas</Link></li>

            {/* 🔐 Mostrar menú Admin solo si es admin */}
            {usuario?.rol === "admin" && (
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" id="adminMenu" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Admin
                </a>
                <ul className="dropdown-menu text-center" aria-labelledby="adminMenu">
                  <li><Link className="dropdown-item" to="/admin/productos" onClick={() => setExpanded(false)}>Productos</Link></li>
                  <li><Link className="dropdown-item" to="/admin/usuarios" onClick={() => setExpanded(false)}>Usuarios</Link></li>
                </ul>
              </li>
            )}
          </ul>

          {/* 🔑 Login / Logout dinámico */}
          <div className="d-flex justify-content-center mt-3 mt-lg-0">
            {usuario ? (
              <>
                <span className="me-3 fw-semibold text-brown">Hola, {usuario.nombre}</span>
                <button className="btn btn-outline-danger" onClick={cerrarSesion}>
                  Cerrar sesión
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline-danger me-2" onClick={() => setExpanded(false)}>Login</Link>
                <Link to="/registro" className="btn btn-danger" onClick={() => setExpanded(false)}>Registrarse</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

