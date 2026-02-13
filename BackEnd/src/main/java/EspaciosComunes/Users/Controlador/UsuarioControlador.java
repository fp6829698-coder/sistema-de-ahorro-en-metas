package EspaciosComunes.Users.Controlador;

import EspaciosComunes.Users.Modelo.Usuarios;
import EspaciosComunes.Users.Servicio.IUsuarioServicio;
//import EspaciosComunes.Users.Servicio.UsuarioServicio;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("ReservasAPP") // Ruta base para todas las solicitudes en este controlador ejemplo http://localhost:8080/ReservasAPP
@CrossOrigin (value = "http://localhost:3000") // Permitir solicitudes desde el frontend en localhost:3000, si cambia el puerto, cambiar aquí también
public class UsuarioControlador {
    private static final Logger logger = LoggerFactory.getLogger(UsuarioControlador.class);

    @Autowired
    private IUsuarioServicio usuarioServicio;

    @GetMapping("/usuarios") // Mapeo para la ruta http://localhost:8080/ReservasAPP/usuarios
    public List<Usuarios> obtenerUsuarios() {
       var usuarios = usuarioServicio.listarUsuarios();
       usuarios.forEach(usuario -> logger.info(usuario.toString()));
       return usuarios;
    }

}
