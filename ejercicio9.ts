function AgregarFechaCreacion<T extends { new(...args: any[]): {} }>(constructor: T) {
  return class extends constructor {
    fechaCreacion = new Date().toISOString();
  };
}

@AgregarFechaCreacion
class Orden {
  public numero: number;
  public total: number;

  constructor(numero: number, total: number) {
    this.numero = numero;
    this.total = total;
  }
}

const orden = new Orden(1001, 550.75) as any;
console.log(`Número de orden: ${orden.numero}`);
console.log(`Total: $${orden.total}`);
console.log(`Fecha de creación: ${orden.fechaCreacion}`);
