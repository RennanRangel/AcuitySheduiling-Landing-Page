import { benefits } from "../data/content";

export default function Benefits() {
  return (
    <section className="benefits">
      <div className="split">
        <h2>Mais que uma agenda.</h2>
        <p>
          Um sistema completo e fácil de usar para apoiar você em cada etapa.
        </p>
      </div>
      <ol>
        {benefits.map(([title, text], i) => (
          <li key={title}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
