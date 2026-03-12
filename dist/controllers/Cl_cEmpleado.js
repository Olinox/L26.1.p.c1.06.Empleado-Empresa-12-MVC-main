import Cl_mEmpleado from "../models/Cl_mEmpleado.js";
import Cl_vEmpleado from "../views/Cl_vEmpleado.js";
export default class Cl_cEmpleado {
    vista = new Cl_vEmpleado();
    callback;
    constructor({ callback }) {
        this.callback = callback;
        this.vista.btCancelar.onclick = () => this.btCancelarOnClick();
        this.vista.btAceptar.onclick = () => this.btAceptarOnClick();
        this.vista.mostrar();
    }
    btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
    btAceptarOnClick() {
        this.callback(new Cl_mEmpleado({
            nombre: this.vista.nombre,
            sexo: this.vista.sexo
        }));
        this.vista.ocultar();
    }
}
//# sourceMappingURL=Cl_cEmpleado.js.map