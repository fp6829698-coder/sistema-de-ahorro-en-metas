package EspaciosComunes.Users.Modelo;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToOne;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class Usuarios {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    int idUsuario;
    String nombre;
    String email;
    String password;
    String rol; // ADMIN, estudiante, empleado, profesor
    String carrera; // Optional, puede ser null (solo si es empleado o profesor)

    @OneToOne(mappedBy = "usuarios", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    private ResetToken resetToken;

    public int getId(){
        return idUsuario;
    }

    public void setId(int idUsuario){
        this.idUsuario=idUsuario;
    }

    public String getNombre(){
        return nombre;
    }

    public void setNombre(String nombre){
        this.nombre=nombre;
    }

    public String getEmail(){
        return email;
    }

    public void setResrtToken(ResetToken resetToken) {
        this.resetToken=resetToken;
    }
}
