import Button from "./Button";
import heroStack from "../assets/hero.png";
import heroCarousel from "../assets/div.hero-block-carousel-wrapper.png";

export default function Hero() {
  return (
    <section className="hero">
      <h1>Flexible scheduling software to help you succeed</h1>
      <p>
        With seamless client scheduling, secure payments, and workflow
        automation, all you have to do is show up on time.
      </p>
      <Button variant="light">Try scheduling</Button>
      <small>No credit card needed</small>
      <div className="hero__slides">
        <img className="hero__stack" src={heroStack} alt="" />
        <img
          className="hero__carousel"
          src={heroCarousel}
          alt="Exemplos de horários disponíveis"
        />
      </div>
      <a href="#" className="hero__video">
        Watch the film
      </a>
    </section>
  );
}
