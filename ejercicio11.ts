function LogMetodo(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  const metodoOriginal = descriptor.value;

  descriptor.value = function (...args: any[]) {
    console.log(`[LOG] Método ejecutado: ${propertyKey}`);
    console.log(`[LOG] Parámetros recibidos:`, args);
    const resultado = metodoOriginal.apply(this, args);
    console.log(`[LOG] Resultado: ${resultado}`);
    return resultado;
  };
}

class Compra {
  private items: { nombre: string; precio: number; cantidad: number }[] = [];

  public agregarItem(nombre: string, precio: number, cantidad: number): void {
    this.items.push({ nombre, precio, cantidad });
  }

  @LogMetodo
  public calcularTotal(): number {
    let total = 0;
    for (const item of this.items) {
      total += item.precio * item.cantidad;
    }
    return total;
  }
}

const compra = new Compra();
compra.agregarItem("Laptop", 2500, 1);
compra.agregarItem("Mouse", 50, 2);
compra.agregarItem("Teclado", 80, 1);

console.log(`\nTotal de la compra: $${compra.calcularTotal()}`);
