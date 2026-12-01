import React from "react";
import { Link, NavLink } from "react-router";
import ThemeToggle from "../shared/ThemeToggle";

const Header = () => {
  const navClass = ({ isActive }) =>
    isActive
      ? "text-red-600 dark:text-red-500 font-semibold"
      : "text-gray-700 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 transition-colors";

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-800 bg-white/90 dark:bg-gray-950/90 backdrop-blur">
      <Link to="/" className="text-xl font-bold text-red-600 dark:text-red-500">
        Movie App
      </Link>

      <nav className="flex items-center gap-6">
        <NavLink to="/" end className={navClass}>
          Home
        </NavLink>
        <NavLink to="/favorites" className={navClass}>
          Favorites
        </NavLink>
      </nav>

      <ThemeToggle />
    </header>
  );
};

export default Header;