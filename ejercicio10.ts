function LogCreacion<T extends { new(...args: any[]): {} }>(constructor: T) {
  return class extends constructor {
    constructor(...args: any[]) {
      super(...args);
      console.log(`[LOG] Instancia creada de la clase: ${constructor.name}`);
    }
  };
}

@LogCreacion
class Servicio {
  public nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  public ejecutar(): void {
    console.log(`Ejecutando servicio: ${this.nombre}`);
  }
}

const s1 = new Servicio("Servicio de Correo");
s1.ejecutar();

const s2 = new Servicio("Servicio de Base de Datos");
s2.ejecutar();
