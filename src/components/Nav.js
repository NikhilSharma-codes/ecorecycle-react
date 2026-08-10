import { NavLink } from "react-router-dom";
import { navItems } from "../data/content";

export default function Nav() {
  return (
    <header className="site-header">
      <nav className="wrap">
        <div className="brand">
          <span className="node" />
          EcoRecycle
        </div>
        <div className="navlinks">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
