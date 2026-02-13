import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import styles from "../styles/RecuperarClave.module.css";

const ResetPassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();
  const query = new URLSearchParams(useLocation().search);
  const token = query.get("token");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      alert("Las contraseñas no coinciden");
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword }),
      });

      const data = await response.text();
      alert(data);

      // Redirigir al login después de cambiar la contraseña
      navigate("/login");
    } catch (error) {
      console.error("Error:", error);
      alert("Ocurrió un error al restablecer la contraseña");
    }
  };
    return (
        <div className={styles.resetContainer}>
        <div className={styles.resetBox}>
            <h2>Restablecer Contraseña</h2>

            <form onSubmit={handleSubmit}>
            <div className={styles.inputGroup}>
                <label>Nueva contraseña</label>
                <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                />
            </div>

            <div className={styles.inputGroup}>
                <label>Confirmar contraseña</label>
                <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                />
            </div>

            <button type="submit" className={styles.btnReset}>
                Cambiar contraseña
            </button>
            </form>

            <p className={styles.backLogin}>
            ¿Ya recuerdas tu contraseña? <a href="/login">Inicia sesión aquí</a>
            </p>
        </div>
        </div>
    );
};

export default ResetPassword;
