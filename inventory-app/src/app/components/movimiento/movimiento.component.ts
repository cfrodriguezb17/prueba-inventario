import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ProductoService } from '../../services/producto.service';
import { Producto } from '../../models/producto.model';

@Component({
  selector: 'app-movimiento',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './movimiento.component.html'
})
export class MovimientoComponent implements OnInit {
  productos = signal<Producto[]>([]);
  productoId = signal<number>(0);
  tipo = signal<string>('entrada');
  cantidad = signal<number>(1);
  mensaje = signal('');
  error = signal('');
  loading = signal(false);

  constructor(
    private productoService: ProductoService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.productoService.obtenerInventario().subscribe({
      next: (data) => {
        this.productos.set(data);
        const paramId = this.route.snapshot.queryParams['productoId'];
        if (paramId) {
          this.productoId.set(Number(paramId));
        }
      },
      error: () => this.error.set('Error al cargar productos')
    });
  }

  onSubmit(): void {
    if (!this.productoId() || this.cantidad() <= 0) {
      this.error.set('Seleccione un producto y ingrese una cantidad valida');
      return;
    }

    this.loading.set(true);
    this.error.set('');
    this.mensaje.set('');

    this.productoService.registrarMovimiento({
      productoId: this.productoId(),
      tipo: this.tipo(),
      cantidad: this.cantidad()
    }).subscribe({
      next: (response) => {
        this.mensaje.set(response.message);
        this.cantidad.set(1);
        this.loading.set(false);
        this.cargarProductos();
      },
      error: () => {
        this.error.set('Error al registrar movimiento');
        this.loading.set(false);
      }
    });
  }
}
