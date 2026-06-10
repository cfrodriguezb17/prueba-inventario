import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  usuario = signal('');
  password = signal('');
  error = signal('');
  loading = signal(false);

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit(): void {
    if (!this.usuario() || !this.password()) {
      this.error.set('Todos los campos son obligatorios');
      return;
    }

    this.loading.set(true);
    this.error.set('');

    this.authService.login(this.usuario(), this.password()).subscribe({
      next: () => {
        this.router.navigate(['/inventario']);
      },
      error: () => {
        this.error.set('Credenciales invalidas');
        this.loading.set(false);
      }
    });
  }
}
