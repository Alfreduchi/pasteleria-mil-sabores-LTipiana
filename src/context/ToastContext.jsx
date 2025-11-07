import { createContext, useState, useContext } from "react";
import ToastMensaje from "../components/ToastMensaje";

const ToastContext = createContext();

export function ToastProvider({ children }) {
  const [show, setShow] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [tipo, setTipo] = useState("info");

  const mostrarToast = (msg, tipo = "info") => {
    setMensaje(msg);
    setTipo(tipo);
    setShow(true);
  };

  const cerrarToast = () => setShow(false);

  return (
    <ToastContext.Provider value={{ mostrarToast }}>
      {children}
      <ToastMensaje show={show} onClose={cerrarToast} mensaje={mensaje} tipo={tipo} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
