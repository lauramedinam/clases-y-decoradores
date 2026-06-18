class CuentaBancaria {
  private saldo: number;
  private titular: string;

  constructor(titular: string, saldoInicial: number = 0) {
    this.titular = titular;
    this.saldo = saldoInicial;
  }

  public depositar(cantidad: number): void {
    if (cantidad > 0) {
      this.saldo += cantidad;
      console.log(`Depósito exitoso. Nuevo saldo: $${this.saldo}`);
    } else {
      console.log("La cantidad a depositar debe ser positiva.");
    }
  }

  public retirar(cantidad: number): void {
    if (cantidad <= 0) {
      console.log("La cantidad a retirar debe ser positiva.");
      return;
    }
    if (cantidad > this.saldo) {
      console.log(`Fondos insuficientes. Saldo disponible: $${this.saldo}`);
    } else {
      this.saldo -= cantidad;
      console.log(`Retiro exitoso. Nuevo saldo: $${this.saldo}`);
    }
  }

  public consultarSaldo(): number {
    return this.saldo;
  }

  public getTitular(): string {
    return this.titular;
  }
}

const cuenta = new CuentaBancaria("Raul Gomez", 1000);
console.log(`Titular: ${cuenta.getTitular()}`);
console.log(`Saldo inicial: $${cuenta.consultarSaldo()}`);
cuenta.depositar(500);
cuenta.retirar(200);
cuenta.retirar(2000);
