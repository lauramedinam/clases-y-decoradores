class Vehiculo {
  protected marca: string;
  protected modelo: string;
  protected velocidadMaxima: number;

  constructor(marca: string, modelo: string, velocidadMaxima: number) {
    this.marca = marca;
    this.modelo = modelo;
    this.velocidadMaxima = velocidadMaxima;
  }

  public mostrarInformacion(): void {
    console.log(`Marca: ${this.marca}`);
    console.log(`Modelo: ${this.modelo}`);
    console.log(`Velocidad máxima: ${this.velocidadMaxima} km/h`);
  }
}

class Automovil extends Vehiculo {
  private numeroPuertas: number;

  constructor(marca: string, modelo: string, velocidadMaxima: number, numeroPuertas: number) {
    super(marca, modelo, velocidadMaxima);
    this.numeroPuertas = numeroPuertas;
  }

  public mostrarInformacion(): void {
    super.mostrarInformacion();
    console.log(`Número de puertas: ${this.numeroPuertas}`);
    console.log("Tipo: Automóvil");
    console.log("---");
  }
}

class Motocicleta extends Vehiculo {
  private cilindrada: number;

  constructor(marca: string, modelo: string, velocidadMaxima: number, cilindrada: number) {
    super(marca, modelo, velocidadMaxima);
    this.cilindrada = cilindrada;
  }

  public mostrarInformacion(): void {
    super.mostrarInformacion();
    console.log(`Cilindrada: ${this.cilindrada} cc`);
    console.log("Tipo: Motocicleta");
    console.log("---");
  }
}

const auto = new Automovil("Toyota", "Corolla", 180, 4);
const moto = new Motocicleta("Yamaha", "MT-07", 200, 689);

auto.mostrarInformacion();
moto.mostrarInformacion();
