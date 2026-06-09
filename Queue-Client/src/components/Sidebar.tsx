import {
  FaBaby,
  FaUserNurse,
  FaCalendarAlt,
  FaChartPie,
  FaSignOutAlt
} from "react-icons/fa";

import { NavLink } from "react-router-dom";
import { useAuth } from "../context/useAuth";

export default function Sidebar() {
  const { logout } = useAuth();

  return (
    <aside className="sidebar">

      <div className="logo">
        🏥 Tipat Halav
      </div>

      <nav>

        <NavLink
          to="/dashboard"
          className="nav-link"
        >
          <FaChartPie />
          Dashboard
        </NavLink>

        <NavLink
          to="/babies"
          className="nav-link"
        >
          <FaBaby />
          Babies
        </NavLink>

        <NavLink
          to="/nurses"
          className="nav-link"
        >
          <FaUserNurse />
          Nurses
        </NavLink>

        <NavLink
          to="/appointments"
          className="nav-link"
        >
          <FaCalendarAlt />
          Appointments
        </NavLink>

      </nav>

      <button
        className="logout-btn"
        onClick={logout}
      >
        <FaSignOutAlt />
        Logout
      </button>

    </aside>
  );
}