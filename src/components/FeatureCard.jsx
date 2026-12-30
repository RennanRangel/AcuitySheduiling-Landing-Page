export default function FeatureCard({ title, text, wide = false, children }) {
  return (
    <article className={`feature ${wide ? "feature--wide" : ""}`}>
      <div className="feature__text">
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <div className="feature__visual">{children}</div>
    </article>
  );
}
