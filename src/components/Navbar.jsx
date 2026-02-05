import { useState } from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: "Home", path: "/" },
    { label: "Patient", path: "/patient-profile" },
    { label: "Planner", path: "/care-planner" },
    { label: "Forum", path: "/support-forum" },
    { label: "Safety", path: "/safety-alerts" },
    { label: "Care Guide", path: "/alzheimers-guide" },
  ];

  return (
    <nav className="w-[100vw] shadow-md bg-slate-50">
      <div className="flex items-center justify-between px-6 py-4 max-w-[1200px] mx-auto">
        {/* Logo */}
        <NavLink to="/" className="text-2xl font-bold text-blue-600">
          CareNest
        </NavLink>

        {/* Desktop Links */}
        <div className="hidden gap-6 text-sm font-medium md:flex">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                isActive
                  ? "text-blue-600 font-semibold"
                  : "text-slate-700 hover:text-blue-500"
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="bg-transparent md:hidden text-slate-700 focus:outline-none"
        >
          {menuOpen ? (
            <span className="text-2xl">&#10005;</span> // × close icon
          ) : (
            <span className="text-2xl">&#9776;</span> // ☰ hamburger
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t md:hidden bg-slate-100 border-slate-200">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)} // close on click
              className={({ isActive }) =>
                isActive
                  ? "block px-6 py-3 text-blue-600 font-semibold"
                  : "block px-6 py-3 text-slate-700 hover:text-blue-500"
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
