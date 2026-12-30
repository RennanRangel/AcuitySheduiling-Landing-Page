import { useRef, useState } from "react";
import { segments } from "../data/content";

const pad = (n) => String(n).padStart(2, "0");

export default function Carousel() {
  const [index, setIndex] = useState(0);
  const track = useRef(null);

  function goTo(next) {
    const i = (next + segments.length) % segments.length;
    const items = track.current.children;
    track.current.scrollTo({
      left: items[i].offsetLeft - items[0].offsetLeft,
      behavior: "smooth",
    });
    setIndex(i);
  }

  return (
    <section className="carousel">
      <div className="split">
        <h2>Appointment booking software that adapts for you</h2>
        <p>
          Free up time in your day with dynamic scheduling tools tailored to
          your needs.
        </p>
      </div>
      <div className="carousel__controls">
        <span>
          {pad(index + 1)} / {pad(segments.length)}
        </span>
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          aria-label="Anterior"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => goTo(index + 1)}
          aria-label="Próximo"
        >
          →
        </button>
      </div>
      <div className="carousel__track" ref={track}>
        {segments.map((s) => (
          <figure key={s.title}>
            <div style={{ backgroundImage: `url("${s.image}")` }} />
            <figcaption>{s.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
