package EspaciosComunes.Users.Modelo;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@ToString

public class Lugares {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Integer idLugar;
    String nombre;
    String ubicacion;
    Integer capacidad;
    String tipo; // salon, auditorio, laboratorio, etc.

}
