class Usuario {
  private id: number;
  public readonly nombre: string;
  private contrasena: string;

  constructor(id: number, nombre: string, contrasena: string) {
    this.id = id;
    this.nombre = nombre;
    this.contrasena = contrasena;
  }

  public cambiarContrasena(nuevaContrasena: string): void {
    if (nuevaContrasena.length >= 6) {
      this.contrasena = nuevaContrasena;
      console.log("Contraseña actualizada exitosamente.");
    } else {
      console.log("La contraseña debe tener al menos 6 caracteres.");
    }
  }

  private verificarContrasena(contrasena: string): boolean {
    return this.contrasena === contrasena;
  }

  public iniciarSesion(contrasena: string): boolean {
    if (this.verificarContrasena(contrasena)) {
      console.log(`Bienvenido ${this.nombre}`);
      return true;
    }
    console.log("Contraseña incorrecta.");
    return false;
  }
}

const usuario = new Usuario(1, "Raul Gomez", "123456");
console.log(`Nombre: ${usuario.nombre}`);
usuario.iniciarSesion("123456");
usuario.cambiarContrasena("nuevaPass123");
usuario.iniciarSesion("nuevaPass123");
