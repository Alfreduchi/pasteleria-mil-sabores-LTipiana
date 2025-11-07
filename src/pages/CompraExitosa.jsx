// src/pages/CompraExitosa.jsx
import { useEffect, useState } from "react";
import { Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function CompraExitosa() {
  const navigate = useNavigate();
  const [orden, setOrden] = useState("");

  useEffect(() => {
    const numero = Math.floor(Math.random() * 1000000);
    setOrden(numero);
  }, []);

  return (
    <div className="container my-5">
      <Card className="text-center shadow p-5 border-success">
        <h2 className="text-success mb-3">🎉 ¡Compra Exitosa!</h2>
        <p>Tu pedido ha sido procesado correctamente.</p>
        <h5 className="mt-3">Número de orden: #{orden}</h5>
        <Button className="mt-4" variant="danger" onClick={() => navigate("/")}>
          Volver al Inicio
        </Button>
      </Card>
    </div>
  );
}

export default CompraExitosa;
