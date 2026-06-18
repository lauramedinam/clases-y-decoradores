interface Estudiante {
  nombre: string;
  edad: number;
  programaAcademico: string;
}

class EstudianteImpl implements Estudiante {
  public nombre: string;
  public edad: number;
  public programaAcademico: string;

  constructor(nombre: string, edad: number, programaAcademico: string) {
    this.nombre = nombre;
    this.edad = edad;
    this.programaAcademico = programaAcademico;
  }

  public mostrarInformacion(): void {
    console.log("--- Información del Estudiante ---");
    console.log(`Nombre: ${this.nombre}`);
    console.log(`Edad: ${this.edad}`);
    console.log(`Programa Académico: ${this.programaAcademico}`);
    console.log("----------------------------------");
  }
}

const estudiante = new EstudianteImpl("Maria Rodriguez", 22, "Ingeniería de Sistemas");
estudiante.mostrarInformacion();
