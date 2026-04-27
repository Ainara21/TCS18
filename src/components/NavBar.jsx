import { NavLink } from "react-router-dom";

function NavBar() {
  return (
    <nav className="main-nav">
      <NavLink to="/" end>
        Mercado
      </NavLink>
      <NavLink to="/favorites">Favoritas</NavLink>
    </nav>
  );
}

export default NavBar;
