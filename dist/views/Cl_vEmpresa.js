export default class Cl_vEmpresa {
    lblHombres;
    lblPorcentajeMujeres;
    btNuevoEmpleado;
    constructor() {
        this.btNuevoEmpleado = document.getElementById("body_btNuevoEmpleado");
        this.lblHombres = document.getElementById("body_lblHombres");
        this.lblPorcentajeMujeres = document.getElementById("body_lblPorcentajeMujeres");
    }
    reportar({ hombres, porcMujeres }) {
        this.lblHombres.innerHTML = `${hombres}`;
        this.lblPorcentajeMujeres.innerHTML = `${porcMujeres.toFixed(0)}%`;
    }
}
//# sourceMappingURL=Cl_vEmpresa.js.map