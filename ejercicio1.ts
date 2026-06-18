class Producto {
  private nombre: string;
  private precio: number;
  private cantidadInventario: number;

  constructor(nombre: string, precio: number, cantidadInventario: number) {
    this.nombre = nombre;
    this.precio = precio;
    this.cantidadInventario = cantidadInventario;
  }

  public calcularValorTotalInventario(): number {
    return this.precio * this.cantidadInventario;
  }

  public getNombre(): string {
    return this.nombre;
  }

  public getPrecio(): number {
    return this.precio;
  }

  public getCantidadInventario(): number {
    return this.cantidadInventario;
  }
}

const producto = new Producto("Laptop", 2500, 10);
console.log(`Producto: ${producto.getNombre()}`);
console.log(`Precio: $${producto.getPrecio()}`);
console.log(`Cantidad: ${producto.getCantidadInventario()}`);
console.log(`Valor total del inventario: $${producto.calcularValorTotalInventario()}`);
