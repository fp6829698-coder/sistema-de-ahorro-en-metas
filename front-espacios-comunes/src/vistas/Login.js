import React, { useState } from "react";// Import correcto para CSS Modules
import stylesLogin from "../styles/Login.module.css";


const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Datos enviados:", formData);
    // Aquí iría tu lógica de autenticación
  };

  return (
    <div className={stylesLogin.loginContainer}>
      <div className={stylesLogin.loginBox}>
        <h2>Iniciar Sesión</h2>
        <form onSubmit={handleSubmit}>
          <div className={stylesLogin.inputGroup}>
            <label htmlFor="email">Correo electrónico</label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Ingresa tu correo"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className={stylesLogin.inputGroup}>
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="Ingresa tu contraseña"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className={stylesLogin.btnLogin}>
            Ingresar
          </button>
        </form>

        <p className={stylesLogin.registerText}>
          ¿Olvidates tu clave? <a href="/olvidePass">Recuerdala aquí</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
