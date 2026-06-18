abstract class Empleado {
  protected nombre: string;
  protected salarioBase: number;

  constructor(nombre: string, salarioBase: number) {
    this.nombre = nombre;
    this.salarioBase = salarioBase;
  }

  public abstract calcularSalarioMensual(): number;

  public getNombre(): string {
    return this.nombre;
  }
}

class EmpleadoTiempoCompleto extends Empleado {
  private bono: number;

  constructor(nombre: string, salarioBase: number, bono: number) {
    super(nombre, salarioBase);
    this.bono = bono;
  }

  public calcularSalarioMensual(): number {
    return this.salarioBase + this.bono;
  }
}

class EmpleadoPorHoras extends Empleado {
  private horasTrabajadas: number;
  private tarifaPorHora: number;

  constructor(nombre: string, tarifaPorHora: number, horasTrabajadas: number) {
    super(nombre, 0);
    this.tarifaPorHora = tarifaPorHora;
    this.horasTrabajadas = horasTrabajadas;
  }

  public calcularSalarioMensual(): number {
    return this.tarifaPorHora * this.horasTrabajadas;
  }

  public setHorasTrabajadas(horas: number): void {
    this.horasTrabajadas = horas;
  }
}

const empleadoTC = new EmpleadoTiempoCompleto("Carlos Perez", 2500, 500);
const empleadoPH = new EmpleadoPorHoras("Ana Lopez", 15, 160);

console.log(`${empleadoTC.getNombre()} - Salario mensual: $${empleadoTC.calcularSalarioMensual()}`);
console.log(`${empleadoPH.getNombre()} - Salario mensual: $${empleadoPH.calcularSalarioMensual()}`);
