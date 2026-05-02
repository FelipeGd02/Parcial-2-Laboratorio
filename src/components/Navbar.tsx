import { NavLink } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export function Navbar() {
  const { summary } = useAppContext();

  return (
    <nav className="navbar">
      <div className="navbar__brand">
        <span className="navbar__title">WorkSpace Manager</span>
      </div>

      <div className="navbar__links">
        <NavLink
          to="/"
          className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}
          end
        >
          Espacios
        </NavLink>
        <NavLink
          to="/reservas"
          className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}
        >
          Reservas
          {summary.activeReservations > 0 && (
            <span className="nav-badge">{summary.activeReservations}</span>
          )}
        </NavLink>
      </div>
    </nav>
  );
}
