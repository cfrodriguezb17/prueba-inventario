import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Producto, MovimientoRequest, Movimiento } from '../models/producto.model';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private readonly apiUrl = 'http://localhost:5000/productos';

  constructor(private http: HttpClient) {}

  obtenerInventario() {
    return this.http.get<Producto[]>(`${this.apiUrl}/inventario`);
  }

  registrarMovimiento(movimiento: MovimientoRequest) {
    return this.http.post<{ message: string }>(`${this.apiUrl}/movimiento`, movimiento);
  }

  obtenerHistorial() {
    return this.http.get<Movimiento[]>(`${this.apiUrl}/historial`);
  }
}
