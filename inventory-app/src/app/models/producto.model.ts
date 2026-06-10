export interface Producto {
  id: number;
  nombre: string;
  cantidad: number;
}

export interface MovimientoRequest {
  productoId: number;
  tipo: string;
  cantidad: number;
}

export interface Movimiento {
  id: number;
  productoId: number;
  nombreProducto: string;
  tipo: string;
  cantidad: number;
  fecha: string;
}

export interface LoginRequest {
  usuario: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}
