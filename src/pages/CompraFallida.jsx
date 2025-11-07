// src/pages/CompraFallida.jsx
import { Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function CompraFallida() {
  const navigate = useNavigate();

  return (
    <div className="container my-5">
      <Card className="text-center shadow p-5 border-danger">
        <h2 className="text-danger mb-3">❌ Compra No Exitosa</h2>
        <p>Hubo un problema al procesar tu pedido. Inténtalo nuevamente.</p>
        <Button
          className="mt-4"
          variant="secondary"
          onClick={() => navigate("/checkout")}
        >
          Reintentar Compra
        </Button>
      </Card>
    </div>
  );
}

export default CompraFallida;
