import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent) },
  { path: 'movimiento', loadComponent: () => import('./components/movimiento/movimiento.component').then(m => m.MovimientoComponent), canActivate: [authGuard] },
  { path: 'inventario', loadComponent: () => import('./components/inventario/inventario.component').then(m => m.InventarioComponent), canActivate: [authGuard] },
  { path: 'historial', loadComponent: () => import('./components/historial/historial.component').then(m => m.HistorialComponent), canActivate: [authGuard] },
  { path: '**', redirectTo: 'login' }
];
