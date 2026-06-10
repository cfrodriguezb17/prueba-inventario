import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductoService } from '../../services/producto.service';
import { Movimiento } from '../../models/producto.model';

@Component({
  selector: 'app-historial',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './historial.component.html'
})
export class HistorialComponent implements OnInit {
  movimientos = signal<Movimiento[]>([]);
  error = signal('');
  loading = signal(false);

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    this.cargarHistorial();
  }

  cargarHistorial(): void {
    this.loading.set(true);
    this.error.set('');

    this.productoService.obtenerHistorial().subscribe({
      next: (data) => {
        this.movimientos.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Error al cargar historial');
        this.loading.set(false);
      }
    });
  }

  formatearFecha(fecha: string): string {
    const f = new Date(fecha);
    return f.toLocaleString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
