export default class Cl_mEmpleado {
  private _nombre: string = "";
  private _sexo: string = "";

  constructor({ nombre, sexo }: { nombre: string, sexo: string }) {
    this.nombre = nombre;
    this.sexo = sexo;
  }

  set nombre(n: string) { this._nombre = n; }
  get nombre(): string { return this._nombre; }

  set sexo(s: string) { this._sexo = s.toUpperCase(); }
  get sexo(): string { return this._sexo; }
}
