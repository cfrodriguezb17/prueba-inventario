import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ProductoService } from '../../services/producto.service';
import { Producto } from '../../models/producto.model';

@Component({
  selector: 'app-inventario',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inventario.component.html'
})
export class InventarioComponent implements OnInit {
  productos = signal<Producto[]>([]);
  error = signal('');
  loading = signal(false);

  constructor(private productoService: ProductoService, private router: Router) {}

  ngOnInit(): void {
    this.cargarInventario();
  }

  cargarInventario(): void {
    this.loading.set(true);
    this.error.set('');

    this.productoService.obtenerInventario().subscribe({
      next: (data) => {
        this.productos.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Error al cargar inventario');
        this.loading.set(false);
      }
    });
  }

  getStockClass(cantidad: number): string {
    if (cantidad < 50) return 'text-red-600 font-bold';
    if (cantidad < 100) return 'text-yellow-600 font-semibold';
    return 'text-green-600';
  }

  registrarMovimiento(productoId: number): void {
    this.router.navigate(['/movimiento'], { queryParams: { productoId } });
  }
}
