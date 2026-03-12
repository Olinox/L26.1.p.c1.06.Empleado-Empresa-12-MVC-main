export default class Cl_mEmpleado {
    _nombre = "";
    _sexo = "";
    constructor({ nombre, sexo }) {
        this.nombre = nombre;
        this.sexo = sexo;
    }
    set nombre(n) { this._nombre = n; }
    get nombre() { return this._nombre; }
    set sexo(s) { this._sexo = s.toUpperCase(); }
    get sexo() { return this._sexo; }
}
//# sourceMappingURL=Cl_mEmpleado.js.map