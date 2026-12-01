export function OrderStrip() {
  return (
    <section className="order-strip" aria-label="Cómo pedir">
      <div className="order-step">
        <span>01</span>
        <div>
          <strong>Elige tu antojo</strong>
          <small>Todo hecho al momento</small>
        </div>
      </div>
      <div className="strip-line" />
      <div className="order-step">
        <span>02</span>
        <div>
          <strong>Arma tu pedido</strong>
          <small>En mesa o domicilio</small>
        </div>
      </div>
      <div className="strip-line" />
      <div className="order-step">
        <span>03</span>
        <div>
          <strong>Disfruta el fuego</strong>
          <small>Te confirmamos por WhatsApp</small>
        </div>
      </div>
    </section>
  );
}
