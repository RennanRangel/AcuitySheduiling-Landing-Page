import FeatureCard from "./FeatureCard";
import cardioImage from "../assets/image.png";
import chipsImage from "../assets/image (1).png";
import formImage from "../assets/image (2).png";
import paymentImage from "../assets/image (3).png";

export default function Features() {
  return (
    <section className="features">
      <FeatureCard
        wide
        title="Controle sua disponibilidade"
        text="Defina quando e como os clientes reservam, ofereça aulas virtuais e bloqueie seu tempo pessoal."
      >
        <img classsName="photo" src={cardioImage} alt="Aula de cardio" />
      </FeatureCard>

      <FeatureCard
        title="Agendamento automático"
        text="Gerencie vários locais e deixe o cliente remarcar ou cancelar sozinho, com recibos e lembretes."
      >
        <img className="chips" src={chipsImage} alt="Reserva confirmada" />
      </FeatureCard>

      <FeatureCard
        title="Fidelize seus clientes"
        text="Crie formulários de cadastro para personalizar o atendimento e fazer o cliente voltar."
      >
        <img
          className="mini-form"
          src={formImage}
          alt="Formulário de cadastro"
        />
      </FeatureCard>

      <FeatureCard
        wide
        title="Proteja seu tempo e sua renda"
        text="Evite faltas com cartão salvo e sinal. Ofereça assinaturas, pacotes e vale-presentes."
      >
        <img
          className="payments"
          src={paymentImage}
          alt="Produtos e pagamentos"
        />
      </FeatureCard>
    </section>
  );
}
