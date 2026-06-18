interface DispositivoElectronico {
  encender(): void;
  apagar(): void;
  reiniciar(): void;
}

class Computador implements DispositivoElectronico {
  private marca: string;

  constructor(marca: string) {
    this.marca = marca;
  }

  public encender(): void {
    console.log(`${this.marca} computador encendido.`);
  }

  public apagar(): void {
    console.log(`${this.marca} computador apagado.`);
  }

  public reiniciar(): void {
    console.log(`${this.marca} computador reiniciando...`);
    this.apagar();
    this.encender();
  }
}

class TelefonoMovil implements DispositivoElectronico {
  private marca: string;

  constructor(marca: string) {
    this.marca = marca;
  }

  public encender(): void {
    console.log(`${this.marca} teléfono móvil encendido.`);
  }

  public apagar(): void {
    console.log(`${this.marca} teléfono móvil apagado.`);
  }

  public reiniciar(): void {
    console.log(`${this.marca} teléfono móvil reiniciando...`);
    this.apagar();
    this.encender();
  }
}

const pc = new Computador("Dell");
const telefono = new TelefonoMovil("Samsung");

pc.encender();
pc.reiniciar();
pc.apagar();

telefono.encender();
telefono.reiniciar();
telefono.apagar();
