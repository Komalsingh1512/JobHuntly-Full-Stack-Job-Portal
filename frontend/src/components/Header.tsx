import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="border-b-2 border-blue-200 bg-white">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-bold text-blue-600">
          JobHuntly
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-6 md:flex">
          <NavLink
            to="/find-jobs"
            className={({ isActive }) =>
              `text-sm ${isActive ? 'font-bold text-blue-600' : 'text-gray-600 hover:text-blue-600'}`
            }
          >
            Find Jobs
          </NavLink>
          <NavLink
            to="/portal"
            className={({ isActive }) =>
              `text-sm ${isActive ? 'font-bold text-blue-600' : 'text-gray-600 hover:text-blue-600'}`
            }
          >
            My Applications
          </NavLink>

        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl text-gray-600 md:hidden"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-3">
            <NavLink
              to="/find-jobs"
              onClick={() => setMenuOpen(false)}
              className="text-sm text-gray-600 hover:text-blue-600"
            >
              Find Jobs
            </NavLink>
            <NavLink
              to="/portal"
              onClick={() => setMenuOpen(false)}
              className="text-sm text-gray-600 hover:text-blue-600"
            >
              My Applications
            </NavLink>

          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
