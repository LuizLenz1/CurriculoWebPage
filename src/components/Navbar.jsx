import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const [navActive, setNavActive] = useState(false);
  const location = useLocation();

  const toggleNav = () => {
    setNavActive(!navActive);
  };

  const closeMenu = () => {
    setNavActive(false);
  };

  useEffect(() => {
    closeMenu();
  }, [location]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 500) {
        closeMenu();
      }
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const isActive = (path) =>
    location.pathname === path ? "navbar--active-content" : "";

  return (
    <nav className={`navbar ${navActive ? "active" : ""}`}>
      <div className="navbar--logo--container">
        <Link to="/" onClick={closeMenu} className="navbar--brand">
          &lt;/&gt;
        </Link>
      </div>
      <a
        className={`nav__hamburger ${navActive ? "active" : ""}`}
        onClick={toggleNav}
      >
        <span className="nav__hamburger__line"></span>
        <span className="nav__hamburger__line"></span>
        <span className="nav__hamburger__line"></span>
      </a>
      <div className={`navbar--items ${navActive ? "active" : ""}`}>
        <ul>
          <li>
            <Link
              to="/"
              onClick={closeMenu}
              className={`navbar--content ${isActive("/")}`}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/portfolio"
              onClick={closeMenu}
              className={`navbar--content ${isActive("/portfolio")}`}
            >
              Portfólio
            </Link>
          </li>
          <li>
            <Link
              to="/curriculo"
              onClick={closeMenu}
              className={`navbar--content ${isActive("/curriculo")}`}
            >
              Currículo
            </Link>
          </li>
        </ul>
      </div>
      <div className="navbar--spacer"></div>
    </nav>
  );
}

export default Navbar;