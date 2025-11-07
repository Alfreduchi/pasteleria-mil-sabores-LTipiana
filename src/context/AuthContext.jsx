import { createContext, useContext, useState, useEffect } from "react";

// Crear contexto
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);

  // Cargar usuario desde localStorage al iniciar
  useEffect(() => {
    const userData = localStorage.getItem("usuario");
    if (userData) setUsuario(JSON.parse(userData));
  }, []);

  // Iniciar sesión
  const login = (correo, password) => {
    // Usuario de prueba (admin)
    if (correo === "admin@milsabores.cl" && password === "1234") {
      const adminUser = { nombre: "Administrador", rol: "admin" };
      localStorage.setItem("usuario", JSON.stringify(adminUser));
      setUsuario(adminUser);
      return true;
    }

    // Usuario normal
    if (correo === "cliente@milsabores.cl" && password === "1234") {
      const normalUser = { nombre: "Cliente", rol: "cliente" };
      localStorage.setItem("usuario", JSON.stringify(normalUser));
      setUsuario(normalUser);
      return true;
    }

    return false;
  };

  // Cerrar sesión
  const logout = () => {
    localStorage.removeItem("usuario");
    setUsuario(null);
  };

  return (
    <AuthContext.Provider value={{ usuario, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook personalizado
export function useAuth() {
  return useContext(AuthContext);
}
