import supportPhoto from "../assets/div.support__image.png";

export default function Support() {
  return (
    <section className="support">
      <div className="support__text">
        <h2>Saber seu nome é só o começo.</h2>
        <p>
          Nosso time de pessoas reais está pronto para ajudar você, uma conversa
          de cada vez.
        </p>
        {["Central de ajuda", "Falar com o suporte", "Webinars", "Blog"].map(
          (l) => (
            <a key={l} href="#">
              {l}
            </a>
          ),
        )}
      </div>
      <img
        className="support__photo"
        src={supportPhoto}
        alt="Equipe de suporte atendendo clientes"
      />
    </section>
  );
}
