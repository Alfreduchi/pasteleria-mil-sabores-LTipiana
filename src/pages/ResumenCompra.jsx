import { useLocation, useNavigate } from "react-router-dom";


function ResumenCompra() {
  const location = useLocation();
  const navigate = useNavigate();

  const { compra } = location.state || {};
  const { nombre, direccion, metodoPago, carrito } = compra || {};

  if (!compra) {
    return (
      <div className="container my-5 text-center">
        <h4>No hay datos de compra.</h4>
        <button className="btn btn-outline-danger mt-3" onClick={() => navigate("/")}>
          Volver al inicio
        </button>
      </div>
    );
  }

  const total = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );

  return (
    <div className="container my-5">
      <div className="text-center mb-4">
        <h2 className="fw-bold text-success">✅ ¡Compra Exitosa!</h2>
        <p className="text-muted">
          Gracias por confiar en <strong>Pastelería Mil Sabores</strong>.
        </p>
      </div>

      {/* 🧾 Información del comprador */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-header bg-danger text-white fw-bold">
          Datos del comprador
        </div>
        <div className="card-body">
          <p><strong>👤 Nombre:</strong> {nombre}</p>
          <p><strong>🏠 Dirección de envío:</strong> {direccion}</p>
          <p><strong>💳 Método de pago:</strong> {metodoPago}</p>
        </div>
      </div>

      {/* 🧁 Detalle del pedido */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-header bg-secondary text-white fw-bold">
          Detalle del pedido
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Cantidad</th>
                  <th>Precio</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {carrito.map((item) => (
                  <tr key={item.codigo}>
                    <td>
                      <img
                        src={`/img/${item.imagen}`}
                        alt={item.nombre}
                        width="50"
                        className="me-2 rounded"
                      />
                      {item.nombre}
                    </td>
                    <td>{item.cantidad}</td>
                    <td>${item.precio.toLocaleString()}</td>
                    <td>
                      ${(item.precio * item.cantidad).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan="3" className="text-end fw-bold">
                    Total:
                  </td>
                  <td className="fw-bold text-danger">
                    ${total.toLocaleString()}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>

      {/* 🔘 Botones de acción */}
      <div className="text-center mt-4">
        <button
          className="btn btn-outline-success me-3"
          onClick={() => navigate("/productos")}
        >
          🛍️ Seguir comprando
        </button>
        <button
          className="btn btn-outline-danger"
          onClick={() => navigate("/compra-fallida")}
        >
          ❌ Simular compra fallida
        </button>
      </div>
    </div>
  );
}

export default ResumenCompra;