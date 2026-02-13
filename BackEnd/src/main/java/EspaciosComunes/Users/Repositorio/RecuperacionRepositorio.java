package EspaciosComunes.Users.Repositorio;

import EspaciosComunes.Users.Modelo.Recuperacion;
import EspaciosComunes.Users.Modelo.ResetToken;
import EspaciosComunes.Users.Modelo.Usuarios;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;


public interface RecuperacionRepositorio extends JpaRepository<ResetToken, Integer> {
    ResetToken findByToken(String token);
    
}