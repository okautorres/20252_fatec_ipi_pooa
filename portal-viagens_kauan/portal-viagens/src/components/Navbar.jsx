import { NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <NavLink to="/">Portal de Viagens</NavLink>
      </div>
      <ul className="navbar-links">
        <li><NavLink to="/paris">Paris</NavLink></li>
        <li><NavLink to="/tokyo">Tóquio</NavLink></li>
        <li><NavLink to="/new-york">Nova York</NavLink></li>
        <li><NavLink to="/rio">Rio de Janeiro</NavLink></li>
        <li><NavLink to="/cairo">Cairo</NavLink></li>
        <li><NavLink to="/contato">Contato</NavLink></li>
      </ul>
    </nav>
  )
}

export default Navbar