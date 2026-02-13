import React, { useState } from "react";
import styles from "../styles/OlvideClave.module.css";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  
  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await fetch("http://localhost:8080/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await response.text();
    alert(data);
  } catch (error) {
    console.error("Error:", error);
  
  }
};

  return (
    <div className={styles.forgotContainer}>
      <div className={styles.forgotBox}>
         {AudioParam.success && (
          <div className={styles["success-container"]}>
            <div className="alert alert-info text-white">
              Correo electrónico enviado para restablecer la contraseña.  
             Por favor revise el spam si el correo no es visible.
            </div>
          </div>
        )}

        {/* <div th:if="${AudioParam.success}" className={styles.success-container} >
          <div className="alert alert-info textt-while">Correo electrónico enviado para restablecer
            la contraseña por favor revise el spam si el correono es visible
          </div>
        </div> */}

        <h2>Recuperar Contraseña</h2>
        <p className={styles.textInfo}>
          Ingresa tu correo electrónico y te enviaremos un enlace para restablecer tu contraseña.
        </p>

        <form onSubmit={handleSubmit}>
          {/* <form action="/forgotPassword" method="post"> */}
          <div className={styles.inputGroup}>
            <label htmlFor="email">Correo electrónico</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Ingresa tu correo"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className={styles.btnRecover}>
            Enviar enlace
          </button>
        </form>

        <p className={styles.backLogin}>
          ¿Recordaste tu contraseña? <a href="/login">Inicia sesión aquí</a>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
