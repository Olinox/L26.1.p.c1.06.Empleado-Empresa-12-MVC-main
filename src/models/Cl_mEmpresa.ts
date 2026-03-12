import Cl_mEmpleado from "./Cl_mEmpleado.js";

export default class Cl_mEmpresa {
  private contHombres: number = 0;
  private contMujeres: number = 0;
  private contTotal: number = 0;

  procesarEmpleado(e: Cl_mEmpleado) {
    this.contTotal++;
    if (e.sexo === "M") {
      this.contHombres++;
    } else if (e.sexo === "F") {
      this.contMujeres++;
    }
  }

  cantidadHombres(): number { return this.contHombres; }

  porcentajeMujeres(): number {
    if (this.contTotal === 0) return 0;
    return (this.contMujeres / this.contTotal) * 100;
  }
}
