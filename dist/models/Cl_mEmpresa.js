export default class Cl_mEmpresa {
    contHombres = 0;
    contMujeres = 0;
    contTotal = 0;
    procesarEmpleado(e) {
        this.contTotal++;
        if (e.sexo === "M") {
            this.contHombres++;
        }
        else if (e.sexo === "F") {
            this.contMujeres++;
        }
    }
    cantidadHombres() { return this.contHombres; }
    porcentajeMujeres() {
        if (this.contTotal === 0)
            return 0;
        return (this.contMujeres / this.contTotal) * 100;
    }
}
//# sourceMappingURL=Cl_mEmpresa.js.map