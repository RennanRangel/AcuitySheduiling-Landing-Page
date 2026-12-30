import bookingPreview from "../assets/asana-manana.webp.png";

export default function BookingPreview() {
  return (
    <section className="booking">
      <h2>Reservas automáticas, feitas para poupar tempo</h2>
      <p>
        Uma página com a sua marca que mostra serviços e horários em tempo real
        para o cliente agendar sozinho.
      </p>
      <div className="mock">
        <img
          className="mock__preview"
          src={bookingPreview}
          alt="Página de reservas do Estúdio Manhã"
        />
      </div>
    </section>
  );
}
