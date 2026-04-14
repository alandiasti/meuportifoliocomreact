import { Link } from "react-router-dom";

function Header() {
  return (
    <header>
      <div className="logo">Meu Portifólio</div>

      <nav>
        <Link to="/sobre">Sobre Mim</Link>
      </nav>
    </header>
  );
}

export default Header;