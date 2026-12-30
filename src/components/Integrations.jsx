import { integrations } from "../data/content";

export default function Integrations() {
  return (
    <section className="integrations">
      <p>Integre com aplicativos de terceiros.</p>
      <ul>
        {integrations.map((i) => (
          <li key={i.name} style={{ background: i.bg, color: i.fg }}>
            <img src={i.image} alt={i.name} />
          </li>
        ))}
      </ul>
    </section>
  );
}
