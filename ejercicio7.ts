interface SistemaAutenticacion {
  iniciarSesion(credenciales: any): boolean;
  cerrarSesion(): void;
}

class AutenticacionCorreo implements SistemaAutenticacion {
  private correo: string;
  private contrasena: string;
  private sesionActiva: boolean = false;

  constructor(correo: string, contrasena: string) {
    this.correo = correo;
    this.contrasena = contrasena;
  }

  public iniciarSesion(credenciales: { correo: string; contrasena: string }): boolean {
    if (credenciales.correo === this.correo && credenciales.contrasena === this.contrasena) {
      this.sesionActiva = true;
      console.log("Inicio de sesión exitoso (correo/contraseña).");
      return true;
    }
    console.log("Correo o contraseña incorrectos.");
    return false;
  }

  public cerrarSesion(): void {
    if (this.sesionActiva) {
      this.sesionActiva = false;
      console.log("Sesión cerrada (correo/contraseña).");
    } else {
      console.log("No hay sesión activa.");
    }
  }
}

class AutenticacionRedSocial implements SistemaAutenticacion {
  private redSocial: string;
  private sesionActiva: boolean = false;

  constructor(redSocial: string) {
    this.redSocial = redSocial;
  }

  public iniciarSesion(credenciales: { token: string }): boolean {
    if (credenciales.token) {
      this.sesionActiva = true;
      console.log(`Inicio de sesión exitoso (${this.redSocial}).`);
      return true;
    }
    console.log("Token de red social inválido.");
    return false;
  }

  public cerrarSesion(): void {
    if (this.sesionActiva) {
      this.sesionActiva = false;
      console.log(`Sesión cerrada (${this.redSocial}).`);
    } else {
      console.log("No hay sesión activa.");
    }
  }
}

const authCorreo = new AutenticacionCorreo("raul@email.com", "pass123");
authCorreo.iniciarSesion({ correo: "raul@email.com", contrasena: "pass123" });
authCorreo.cerrarSesion();

const authGoogle = new AutenticacionRedSocial("Google");
authGoogle.iniciarSesion({ token: "token-abc-123" });
authGoogle.cerrarSesion();
