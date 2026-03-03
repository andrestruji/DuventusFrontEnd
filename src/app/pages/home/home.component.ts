import { Component } from '@angular/core';
import { datosEmpleado } from '../../models/datosEmpleadoModel'; 
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  datos: datosEmpleado = new datosEmpleado();

  //Metodo para guardar datos del formulario
  guardarDatos(){
    console.log("Datos guardados", this.datos);
  }

  limpiarFormulario(){
    this.datos = new datosEmpleado();
    console.log("Datos Limpiados");
  }
}
