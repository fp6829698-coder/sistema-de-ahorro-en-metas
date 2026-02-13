package EspaciosComunes.Users.Repositorio;

import EspaciosComunes.Users.Modelo.Usuarios;
import org.springframework.data.jpa.repository.JpaRepository;


public interface UsuarioRepositorio extends JpaRepository <Usuarios, Integer> {

    Usuarios findByEmail(String email);
}

