import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ClinicaService } from '../../services/clinica.service';
import { Clinica } from '../../models/clinica.model';

@Component({
  selector: 'app-lista-clinicas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-clinicas.component.html',
  styleUrl: './lista-clinicas.component.css'
})
export class ListaClinicasComponent implements OnInit {
  clinicas: Clinica[] = [];
  cargando: boolean = true;

  constructor(
    private clinicaService: ClinicaService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.cargarClinicas();
  }

  cargarClinicas(): void {
    this.cargando = true;
    this.clinicaService.obtenerClinicas().subscribe({
      next: (data) => {
        this.clinicas = data;
        this.cargando = false;
      },
      error: (error) => {
        console.error('Error al cargar clínicas:', error);
        this.cargando = false;
      }
    });
  }

  irACrear(): void {
    this.router.navigate(['/crear']);
  }
}
