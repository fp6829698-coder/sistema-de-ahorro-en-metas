import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./vistas/NavBar";
import ListaLugares from "./vistas/ListaLugares";
import Login from "./vistas/Login"; // componente para la vista de inicio de sesión
import OlvideClave from "./vistas/OlvideClave"; // componente para la vista de recuperación de contraseña
import Inicio from "./vistas/Inicio"; // componente para la vista de inicio
import MapaReservas from "./vistas/MapaReservas"; // componente para la vista del mapa de reservas
import SeleccionEspacioHorario from "./vistas/SeleccionEspacioHorario";
import RecuperarClave from "./vistas/RecuperarClave";  

function App() {
  return (
    <Router>
      {/* La Navbar siempre visible */}
      <Navbar />

      {/* Rutas de la aplicación */}
    <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/reservas" element={<ListaLugares />} />
        <Route path="/login" element={<Login />} />
        <Route path="/olvidePass" element={<OlvideClave />} />
        <Route path="/home" element={<Inicio />} />
        {/* Ruta dinámica, recibe el número del bloque */}
        <Route path="/seleccion-espacio-horario/:numero" element={<SeleccionEspacioHorario />} />
         <Route path="/recuperarPass" element={<RecuperarClave />} />

      </Routes>
    </Router>
  );
}

export default App;
