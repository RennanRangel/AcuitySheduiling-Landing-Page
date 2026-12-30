import Button from "./Button";

export default function Header() {
  return (
    <div className="header-wrap">
      <header className="header">
        <a href="#" className="logo">
          acuity scheduling
        </a>
        <nav className="nav">
          <a href="#">Preços</a>
          <a href="#">Ajuda</a>
          <a href="#">Entrar</a>
          <Button>Testar agora</Button>
        </nav>
      </header>
    </div>
  );
}
