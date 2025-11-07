import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CarritoFlotante from "./components/CarritoFlotante";
import Home from "./pages/Home";
import Productos from "./pages/Productos";
import Blog from "./pages/Blogs";
import Nosotros from "./pages/Nosotros";
import Contacto from "./pages/Contacto";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import AdminProductos from "./pages/AdminProductos";
import AdminUsuarios from "./pages/AdminUsuarios";
import ProductoDetalle from "./pages/ProductoDetalle";
import Blogs from "./pages/Blogs";
import BlogDetalle from "./pages/BlogDetalle";
import Categorias from "./pages/Categorias";
import Checkout from "./pages/Checkout";
import ResumenCompra from "./pages/ResumenCompra";
import CompraExitosa from "./pages/CompraExitosa";
import CompraFallida from "./pages/CompraFallida";
import Ofertas from "./pages/Ofertas";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext"; // 👈 nuevo


function RutaPrivada({ children }) {
  const { usuario } = useAuth();
  if (!usuario || usuario.rol !== "admin") {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function App() {
  return (
    <AuthProvider>
      <ToastProvider> {/* 👈 envolvemos aquí */}
        <Navbar />
        <div className="container mt-4 mb-5">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/productos" element={<Productos />} />
            <Route path="/producto/:codigo" element={<ProductoDetalle />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Registro />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/blog/:id" element={<BlogDetalle />} />
            <Route path="/categorias" element={<Categorias />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/resumen-compra" element={<ResumenCompra />} />
            <Route path="/compra-exitosa" element={<CompraExitosa />} />
            <Route path="/compra-fallida" element={<CompraFallida />} />
            <Route path="/ofertas" element={<Ofertas />} />

            <Route
              path="/admin/productos"
              element={<RutaPrivada><AdminProductos /></RutaPrivada>}
            />
            <Route
              path="/admin/usuarios"
              element={<RutaPrivada><AdminUsuarios /></RutaPrivada>}
            />
          </Routes>
        </div>
        <CarritoFlotante />
        <Footer />
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
