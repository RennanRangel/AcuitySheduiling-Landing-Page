export default function Button({ children, variant = "dark" }) {
  return (
    <button type="button" className={`btn btn--${variant}`}>
      {children}
    </button>
  );
}
