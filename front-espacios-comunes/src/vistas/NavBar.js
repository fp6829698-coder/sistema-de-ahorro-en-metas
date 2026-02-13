import { useState } from "react";
import StyleNav from "../styles/NavBar.module.css";
import Logo from "../assets/pascualogohorizontal.png";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuClick = () => setIsMenuOpen((prev) => !prev);

  return (
    <header>
      <section className={StyleNav.header}>
        <picture>
          <img className={StyleNav.Logo} src={Logo} alt="Logo Pascual" />
        </picture>

        <nav className={StyleNav.opciones}>
          <button className={StyleNav.Nav_Enlace} onClick={handleMenuClick}>
            Menu
          </button>
        </nav>
      </section>

      {/* */}
      <input
        type="checkbox"
        className={StyleNav.Nav_input}
        id={StyleNav.check}
        checked={isMenuOpen}
        onChange={handleMenuClick}
      />

      {/* Menú desplegable */}
      <section
        className={`${StyleNav.container} ${isMenuOpen ? StyleNav.open : ""}`}
      >
        <h1 className={StyleNav.h1nav}>Inicio</h1>
        <nav className={StyleNav.menu}>
          <a href="/home" className={StyleNav.continerA}>
            Inicio
          </a>
          <a href="#" className={StyleNav.continerA}>
            Contacto
          </a>
          <a href="#" className={StyleNav.continerA}>
            Nosotros
          </a>
          <a href="/reservas" className={StyleNav.continerA}>
            Reservas
          </a>
          <a href="/login" className={StyleNav.continerA}>
            Iniciar Sesión
          </a>
        </nav>
      </section>
    </header>
  );
};

export default Navbar;
