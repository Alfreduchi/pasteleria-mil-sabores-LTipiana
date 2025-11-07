function Contacto() {
  return (
    <div className="container my-5 text-center">
      <h2 className="mb-4">Contáctanos 📞</h2>
      <p className="lead">
        ¿Tienes un pedido especial o una consulta? ¡Escríbenos, estaremos encantados de ayudarte!
      </p>

      <form className="mx-auto" style={{ maxWidth: "500px" }}>
        <div className="mb-3">
          <input type="text" className="form-control" placeholder="Tu nombre" required />
        </div>
        <div className="mb-3">
          <input type="email" className="form-control" placeholder="Tu correo electrónico" required />
        </div>
        <div className="mb-3">
          <textarea className="form-control" rows="4" placeholder="Tu mensaje"></textarea>
        </div>
        <button type="submit" className="btn btn-danger px-5">
          Enviar mensaje
        </button>
      </form>

      <div className="mt-4 text-muted">
        <p>📍 Av. Dulzura 1234, Santiago, Chile</p>
        <p>📧 contacto@milsabores.cl</p>
        <p>📞 +56 9 1234 5678</p>
      </div>
    </div>
  );
}

export default Contacto;
