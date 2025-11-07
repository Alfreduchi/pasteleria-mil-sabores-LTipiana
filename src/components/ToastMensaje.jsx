import { useEffect } from "react";
import { Toast, ToastContainer } from "react-bootstrap";

function ToastMensaje({ show, onClose, mensaje, tipo }) {
  // tipo puede ser: "success", "danger", "info", "warning"

  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000); // Se cierra en 3 segundos
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  const bgColor = {
    success: "bg-success text-white",
    danger: "bg-danger text-white",
    info: "bg-info text-white",
    warning: "bg-warning text-dark",
  }[tipo] || "bg-secondary text-white";

  return (
    <ToastContainer position="top-end" className="p-3" style={{ zIndex: 1055 }}>
      <Toast show={show} onClose={onClose} className={bgColor}>
        <Toast.Header closeButton={false}>
          <strong className="me-auto">Notificación</strong>
        </Toast.Header>
        <Toast.Body>{mensaje}</Toast.Body>
      </Toast>
    </ToastContainer>
  );
}

export default ToastMensaje;
