package EspaciosComunes.Users.Controlador;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import EspaciosComunes.Users.Modelo.Recuperacion;
import EspaciosComunes.Users.Modelo.ResetToken;
import EspaciosComunes.Users.Modelo.Usuarios;
import EspaciosComunes.Users.Repositorio.RecuperacionRepositorio;
import EspaciosComunes.Users.Repositorio.UsuarioRepositorio;
import EspaciosComunes.Users.Servicio.AutentiServicio;


@RestController
@RequestMapping("/auth")
@CrossOrigin (value = "http://localhost:3000") // Permitir solicitudes desde el frontend en localhost:3000, si cambia el puerto, cambiar aquí también
public class AutentiControlador {

    @Autowired
    private UsuarioRepositorio usuarioRepositorio;
    private AutentiServicio autentiServicio;
    private RecuperacionRepositorio recuperacionRepositorio;
    //private final AutentiServicio autentiServicio;

    // public AutentiControlador(AutentiServicio autentiServicio, Servicio.UsuarioServicio usuarioServicio) {
    //     this.autentiServicio = autentiServicio;
    //     //this.usuarioServicio = usuarioServicio;
    // }

    // @PostMapping("/forgot-password")
    // public ResponseEntity<String> forgotPassword(@RequestBody Map<String, String> request) {
    //     String email = request.get("email");
    //     autentiServicio.generateResetToken(email);
    //     return ResponseEntity.ok("Se envió un enlace de recuperación al correo.");
    // }


    @PostMapping("/forgot-password")
    //@PostMapping("/olvidePass")
    public String forgotPassword(@ModelAttribute Recuperacion recuperacion) {
        String output="";
        Usuarios usuarios= usuarioRepositorio.findByEmail(recuperacion.getEmail());
        if (usuarios !=null){
            output=autentiServicio.sendEmail(usuarios);
        }
        if (output.equals("success")){
            return "redirect:/login?success";
        }
        return output;
    }
    
    @GetMapping("/resetPassword/{token}")
    //@GetMapping("/recuperarPass/{token}")
    public String resetPasswordForm(@PathVariable String token, Model model) {
    ResetToken reset = recuperacionRepositorio.findByToken(token);
    if (reset != null && autentiServicio.hasExpired(reset.getExpiryDateTime())) {
        model.addAttribute("email", reset.getUsuarios().getEmail());
        return "resetPassword";
    }
    return "redirect:/olvidePass?error";}

    //@PostMapping("/recuperarPass/{token}")
    @PostMapping("/resetPassword/{token}")
    public String passwordResetProcess(@ModelAttribute Recuperacion recuperacion) {
        Usuarios usuarios= usuarioRepositorio.findByEmail(recuperacion.getEmail());
        if (usuarios !=null){
            usuarios.setPassword(recuperacion.getPassword());
            usuarioRepositorio.save(usuarios);
        }
        return "redirect:/login";
        
    }
}

    

    // @PostMapping("/reset-password")
    // public ResponseEntity<String> resetPassword(@RequestBody Map<String, String> request) {
    // String token = request.get("token");
    // String newPassword = request.get("newPassword");

    // autentiServicio.resetPassword(token, newPassword);
    // return ResponseEntity.ok("Contraseña restablecida con éxito.");



