// Navbar.jsx
import { Link } from 'react-router-dom';
import "./Navbar.css"; 

function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">Meu Site</h1>
      <ul className="nav-links">
        <li>
          <Link to="/">Início</Link>
        </li>
        <li>
          <Link to="/about">Sobre</Link>
        </li>
        <li>
          <Link to="/contact">Contato</Link>
        </li>
      </ul>
    </nav>
  );
}
export default Navbar;