import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FiSun, FiMoon, FiMenu, FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [dark, setDark] = useState(true);
  const [open, setOpen] = useState(false);

  const toggleTheme = () => {
    setDark(!dark);
    document.documentElement.setAttribute(
      "data-theme",
      dark ? "light" : "dark"
    );
  };

  const links = ["Home", "About", "Services", "Team", "Projects", "Contact"];

  return (
    <>
      <header className="navbar">
        <div className="logo">Nuvayra<span>.</span></div>

        <nav className="nav-links">
          {links.map(link => (
            <NavLink
              key={link}
              to={`/${link.toLowerCase()}`}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {link}
            </NavLink>
          ))}
        </nav>

        <div className="actions">
          <button onClick={toggleTheme} className="icon-btn theme-btn">
            {dark ? <FiSun /> : <FiMoon />}
          </button>

          <button
            className="icon-btn mobile-menu-btn"
            onClick={() => setOpen(!open)}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
          >
            {links.map(link => (
              <NavLink
                key={link}
                to={`/${link.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                {link}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

        :root {
          --blue: #651D69;
          --grey: #6B7280;
          --bg: #000;
          --text: #fff;
        }

        [data-theme="light"] {
          --bg: #fff;
          --text: #000;
        }

        body {
          background: var(--bg);
          color: var(--text);
          font-family: 'Poppins', sans-serif;
          margin: 0;
        }

        .navbar {
          position: sticky;
          top: 0;
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 40px;
          backdrop-filter: blur(14px);
          background: rgba(255,255,255,0.05);
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }

        .logo {
          font-size: 26px;
          font-weight: 700;
          letter-spacing: 1px;
        }

        .logo span {
          color: var(--blue);
        }

        .nav-links {
          display: flex;
          gap: 28px;
        }

        .nav-links a {
          text-decoration: none;
          color: var(--grey);
          position: relative;
          font-size: 15px;
          font-weight: 500;
          transition: color 0.3s;
        }

        .nav-links a::after {
          content: "";
          position: absolute;
          bottom: -6px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--blue);
          transition: width 0.3s;
        }

        .nav-links a:hover::after,
        .nav-links .active::after {
          width: 100%;
        }

        .nav-links .active {
          color: var(--blue);
        }

        .actions {
          display: flex;
          gap: 16px;
          align-items: center;
        }

        .icon-btn {
          background: none;
          border: none;
          font-size: 22px;
          color: var(--text);
          cursor: pointer;
        }

        .mobile-menu-btn {
          display: none;
        }

        .theme-btn {
          font-size: 22px;
        }

        .mobile-menu {
          position: fixed;
          top: 0;
          right: 0;
          height: 100vh;
          width: 60%;
          max-width: 300px;
          background: var(--bg);
          display: flex;
          flex-direction: column;
          gap: 30px;
          padding: 100px 20px;
          z-index: 99;
        }

        .mobile-menu a {
          color: var(--text);
          text-decoration: none;
          font-size: 20px;
          font-weight: 500;
        }

        .mobile-menu a.active {
          color: var(--blue);
        }

        @media (max-width: 900px) {
          .nav-links {
            display: none;
          }
          .mobile-menu-btn {
            display: block;
          }
        }
      `}</style>
    </>
  );
}
