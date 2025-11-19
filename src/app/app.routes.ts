import { Routes } from '@angular/router';
import { ListaClinicasComponent } from './components/lista-clinicas/lista-clinicas.component';
import { CrearClinicaComponent } from './components/crear-clinica/crear-clinica.component';

export const routes: Routes = [
  { path: '', component: ListaClinicasComponent },
  { path: 'crear', component: CrearClinicaComponent },
  { path: '**', redirectTo: '' }
];
