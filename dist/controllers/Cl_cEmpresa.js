import Cl_mEmpresa from "../models/Cl_mEmpresa.js";
import Cl_vEmpresa from "../views/Cl_vEmpresa.js";
import Cl_cEmpleado from "./Cl_cEmpleado.js";
export default class Cl_cEmpresa {
    mEmpresa = new Cl_mEmpresa();
    vEmpresa = new Cl_vEmpresa();
    constructor() {
        this.vEmpresa.btNuevoEmpleado.onclick = () => this.procesar1Empleado();
    }
    procesar1Empleado() {
        new Cl_cEmpleado({
            callback: (empleado) => {
                if (empleado !== null) {
                    this.mEmpresa.procesarEmpleado(empleado);
                    this.vEmpresa.reportar({
                        hombres: this.mEmpresa.cantidadHombres(),
                        porcMujeres: this.mEmpresa.porcentajeMujeres()
                    });
                }
            },
        });
    }
}
//# sourceMappingURL=Cl_cEmpresa.js.map