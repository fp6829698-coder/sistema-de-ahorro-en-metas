package EspaciosComunes.Users.Servicio;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import EspaciosComunes.Users.Modelo.Recuperacion;
import EspaciosComunes.Users.Modelo.ResetToken;
import EspaciosComunes.Users.Modelo.Usuarios;
import EspaciosComunes.Users.Repositorio.RecuperacionRepositorio;
import EspaciosComunes.Users.Repositorio.UsuarioRepositorio;

@Service
public class AutentiServicio  {

    @Autowired
    private UsuarioRepositorio usuarioRepositorio;
    private BCryptPasswordEncoder passwordEncoder= new BCryptPasswordEncoder();
    
    @Autowired
    JavaMailSender javaMailSender;
    RecuperacionRepositorio recuperacionRepositorio;

    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        Usuarios usuarios = usuarioRepositorio.findByEmail(email);
        if (usuarios == null) {
            throw new UsernameNotFoundException("Invalid username or password.");
        }
        return new org.springframework.security.core.userdetails.User(usuarios.getEmail(), usuarios.getPassword(),
                new HashSet<GrantedAuthority>());
    }

    public Usuarios save(Recuperacion recuperacion) {
        Usuarios usuarios = new Usuarios();
        usuarios.setEmail(recuperacion.getEmail());
        usuarios.setNombre(recuperacion.getNombre());
        usuarios.setPassword(passwordEncoder.encode(recuperacion.getPassword()));
        return usuarioRepositorio.save(usuarios);
    }

    public String sendEmail(Usuarios usuarios) {
    try {
        String resetLink = generateResetToken(usuarios);

        SimpleMailMessage msg = new SimpleMailMessage();
        msg.setFrom("wendyulianamayardila@gmail.com"); // input the sender's email ID
        msg.setTo(usuarios.getEmail());

        msg.setSubject("Welcome To My Channel");
        msg.setText("Hello \n\n" + 
                    "Please click on this link to Reset your Password : " + resetLink + ". \n\n" + 
                    "Regards \n" + 
                    "ABC");

        javaMailSender.send(msg);

        return "success";
    } catch (Exception e) {
        e.printStackTrace();
        return "error";}
    }

    public String generateResetToken(Usuarios usuarios) {
    UUID uuid = UUID.randomUUID();
    LocalDateTime currentDateTime = LocalDateTime.now();
    LocalDateTime expiryDateTime = currentDateTime.plusMinutes(30);

    ResetToken resetToken = new ResetToken();
    resetToken.setUsuarios(usuarios);
    resetToken.setToken(uuid.toString());
    resetToken.setExpiryDateTime(expiryDateTime);
    resetToken.setUsuarios(usuarios);

    ResetToken token = recuperacionRepositorio.save(resetToken);
    if (token != null) {
        String endpointUrl = "http://localhost:8080/resetPassword";
        return endpointUrl + "/" + resetToken.getToken();}

     return "";
    }

    public boolean hasExpired(LocalDateTime expiryDateTime){
        LocalDateTime currentDateTime= LocalDateTime.now();
        return expiryDateTime.isAfter(currentDateTime);
    }


}





