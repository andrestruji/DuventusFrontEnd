export class datosEmpleado {
    nombre: string;
    apellidoPaterno: string;
    apellidoMaterno: string;
    rfc: string;
    fechaNacimiento: string;
    tipoEmpleado: string;
    salarioHora: number;
    horasTrabajadas: number;

    constructor(){
        this.nombre = "";
        this.apellidoPaterno = "";
        this.apellidoMaterno = "";
        this.rfc = "";
        this.fechaNacimiento = "";
        this.tipoEmpleado = "";
        this.salarioHora = 0;
        this.horasTrabajadas = 0;
    }
};