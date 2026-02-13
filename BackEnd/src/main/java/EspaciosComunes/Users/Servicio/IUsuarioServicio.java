package EspaciosComunes.Users.Servicio;

import EspaciosComunes.Users.Modelo.Usuarios;

import java.util.List;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;

public interface IUsuarioServicio {

    public List<Usuarios> listarUsuarios();

    public Usuarios buscarUsuarioPorId (Integer idUsuario);

    public Usuarios guardarUsuario  (Usuarios usuario);

    public void eliminarUsuario (Usuarios usuario);

    UserDetails loadUserByUsername(String email) throws UsernameNotFoundException;

}
