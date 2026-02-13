package EspaciosComunes.Users.Modelo;

import java.time.LocalDateTime;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;

@Entity

public class ResetToken {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private String token;
    LocalDateTime expDateTime;

    @OneToOne(fetch = FetchType.EAGER , cascade = CascadeType.ALL)
    @JoinColumn(name = "idUsuario", referencedColumnName = "id", nullable = false)
    private Usuarios usuarios;

    public int getId(){
        return id;
    }

    public void setId(int id){
        this.id=id;
    }

    public String getToken(){
        return token;
    }

    public void setToken(String token){
        this.idUsuario=idUsuario;
    }
}
