import { useState } from "react";
import { useToast } from "../context/ToastContext";

function AdminUsuarios() {
  const { mostrarToast } = useToast();
  const [usuarios, setUsuarios] = useState([]);
  const [nuevoUsuario, setNuevoUsuario] = useState({
    run: "",
    nombre: "",
    apellidos: "",
    correo: "",
  });

  const agregarUsuario = (e) => {
    e.preventDefault();
    if (!nuevoUsuario.run || !nuevoUsuario.nombre || !nuevoUsuario.apellidos || !nuevoUsuario.correo) {
      mostrarToast("Por favor completa todos los campos ⚠️", "warning");
      return;
    }
    setUsuarios([...usuarios, nuevoUsuario]);
    mostrarToast("Usuario agregado correctamente ✅", "success");
    setNuevoUsuario({ run: "", nombre: "", apellidos: "", correo: "" });
  };

  const eliminarUsuario = (run) => {
    if (window.confirm("¿Eliminar este usuario?")) {
      const filtrados = usuarios.filter((u) => u.run !== run);
      setUsuarios(filtrados);
      mostrarToast("Usuario eliminado correctamente ❌", "danger");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Gestión de Usuarios</h2>

      <form className="card p-3 mb-4 shadow-sm" onSubmit={agregarUsuario}>
        <div className="row g-2">
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              placeholder="RUN (Ej: 19011022K)"
              value={nuevoUsuario.run}
              onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, run: e.target.value })}
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              placeholder="Nombre"
              value={nuevoUsuario.nombre}
              onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, nombre: e.target.value })}
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              placeholder="Apellidos"
              value={nuevoUsuario.apellidos}
              onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, apellidos: e.target.value })}
            />
          </div>
          <div className="col-md-3">
            <input
              type="email"
              className="form-control"
              placeholder="Correo"
              value={nuevoUsuario.correo}
              onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, correo: e.target.value })}
            />
          </div>
        </div>
        <button className="btn btn-danger mt-3 w-100">Agregar Usuario</button>
      </form>

      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead className="table-danger">
            <tr>
              <th>RUN</th>
              <th>Nombre</th>
              <th>Apellidos</th>
              <th>Correo</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((u) => (
              <tr key={u.run}>
                <td>{u.run}</td>
                <td>{u.nombre}</td>
                <td>{u.apellidos}</td>
                <td>{u.correo}</td>
                <td>
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => eliminarUsuario(u.run)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
            {usuarios.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center text-muted">
                  No hay usuarios registrados
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminUsuarios;
