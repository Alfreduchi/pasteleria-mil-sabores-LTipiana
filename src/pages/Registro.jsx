function Registro() {
  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h2 className="text-center mb-4">Crear Cuenta</h2>
      <form>
        <input type="text" className="form-control mb-3" placeholder="Nombre completo" />
        <input type="email" className="form-control mb-3" placeholder="Correo electrónico" />
        <input type="password" className="form-control mb-3" placeholder="Contraseña" />
        <button className="btn btn-danger w-100">Registrarse</button>
      </form>
    </div>
  );
}

export default Registro;
