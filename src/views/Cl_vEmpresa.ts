export default class Cl_vEmpresa {
  lblHombres: HTMLElement;
  lblPorcentajeMujeres: HTMLElement;
  btNuevoEmpleado: HTMLButtonElement;

  constructor() {
    this.btNuevoEmpleado = document.getElementById("body_btNuevoEmpleado") as HTMLButtonElement;
    this.lblHombres = document.getElementById("body_lblHombres") as HTMLElement;
    this.lblPorcentajeMujeres = document.getElementById("body_lblPorcentajeMujeres") as HTMLElement;
  }

  reportar({ hombres, porcMujeres }: { hombres: number, porcMujeres: number }) {
    this.lblHombres.innerHTML = `${hombres}`;
    this.lblPorcentajeMujeres.innerHTML = `${porcMujeres.toFixed(0)}%`;
  }
}