import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ClinicaService } from '../../services/clinica.service';
import { Clinica } from '../../models/clinica.model';

@Component({
  selector: 'app-crear-clinica',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './crear-clinica.component.html',
  styleUrl: './crear-clinica.component.css'
})
export class CrearClinicaComponent {
  clinica: Clinica = {
    nombre: '',
    direccion: '',
    cantidadCamas: 0,
    telefono: '',
    ciudad: ''
  };

  enviando: boolean = false;

  constructor(
    private clinicaService: ClinicaService,
    private router: Router
  ) { }

  guardarClinica(): void {
    if (this.formularioValido()) {
      this.enviando = true;
      this.clinicaService.crearClinica(this.clinica).subscribe({
        next: (response) => {
          alert('Clínica creada exitosamente');
          this.router.navigate(['/']);
        },
        error: (error) => {
          console.error('Error al crear clínica:', error);
          alert('Error al crear la clínica');
          this.enviando = false;
        }
      });
    }
  }

  formularioValido(): boolean {
    if (!this.clinica.nombre || this.clinica.nombre.trim() === '') {
      alert('El nombre es obligatorio');
      return false;
    }
    if (!this.clinica.direccion || this.clinica.direccion.trim() === '') {
      alert('La dirección es obligatoria');
      return false;
    }
    if (!this.clinica.cantidadCamas || this.clinica.cantidadCamas <= 0) {
      alert('La cantidad de camas debe ser mayor a 0');
      return false;
    }
    return true;
  }

  cancelar(): void {
    this.router.navigate(['/']);
  }
}
