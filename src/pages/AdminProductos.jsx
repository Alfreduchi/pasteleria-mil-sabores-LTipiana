import { useState } from "react";
import { useToast } from "../context/ToastContext";
import productosBase from "../data/productos";

function AdminProductos() {
  const { mostrarToast } = useToast();
  const [productos, setProductos] = useState(productosBase);
  const [nuevo, setNuevo] = useState({
    codigo: "",
    nombre: "",
    descripcion: "",
    precio: "",
    stock: "",
    categoria: "",
  });

  const agregarProducto = (e) => {
    e.preventDefault();
    if (!nuevo.codigo || !nuevo.nombre || !nuevo.precio || !nuevo.categoria) {
      mostrarToast("Completa los campos requeridos ⚠️", "warning");
      return;
    }
    setProductos([...productos, nuevo]);
    mostrarToast("Producto agregado correctamente ✅", "success");
    setNuevo({ codigo: "", nombre: "", descripcion: "", precio: "", stock: "", categoria: "" });
  };

  const eliminarProducto = (codigo) => {
    if (window.confirm("¿Eliminar este producto?")) {
      const filtrados = productos.filter((p) => p.codigo !== codigo);
      setProductos(filtrados);
      mostrarToast("Producto eliminado 🗑️", "danger");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Gestión de Productos</h2>

      <form className="card p-3 mb-4 shadow-sm" onSubmit={agregarProducto}>
        <div className="row g-2">
          <div className="col-md-2">
            <input
              type="text"
              className="form-control"
              placeholder="Código"
              value={nuevo.codigo}
              onChange={(e) => setNuevo({ ...nuevo, codigo: e.target.value })}
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              placeholder="Nombre"
              value={nuevo.nombre}
              onChange={(e) => setNuevo({ ...nuevo, nombre: e.target.value })}
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              placeholder="Categoría"
              value={nuevo.categoria}
              onChange={(e) => setNuevo({ ...nuevo, categoria: e.target.value })}
            />
          </div>
          <div className="col-md-2">
            <input
              type="number"
              className="form-control"
              placeholder="Precio"
              value={nuevo.precio}
              onChange={(e) => setNuevo({ ...nuevo, precio: e.target.value })}
            />
          </div>
          <div className="col-md-2">
            <input
              type="number"
              className="form-control"
              placeholder="Stock"
              value={nuevo.stock}
              onChange={(e) => setNuevo({ ...nuevo, stock: e.target.value })}
            />
          </div>
        </div>
        <button className="btn btn-danger mt-3 w-100">Agregar Producto</button>
      </form>

      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead className="table-danger">
            <tr>
              <th>Código</th>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((p) => (
              <tr key={p.codigo}>
                <td>{p.codigo}</td>
                <td>{p.nombre}</td>
                <td>{p.categoria}</td>
                <td>${p.precio.toLocaleString()}</td>
                <td>{p.stock ?? "—"}</td>
                <td>
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => eliminarProducto(p.codigo)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
            {productos.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center text-muted">
                  No hay productos registrados
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminProductos;
