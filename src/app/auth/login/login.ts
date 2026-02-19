import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
 
  // declaramos las variables que se esperan recibir en la autenticacion 
  username = '';
  password = '';
  error = false;

  constructor (private authService: AuthService, private router: Router) {}

  //metodo de inicio
  login() {
    const ok = this.authService.login(this.username, this.password);

    if (ok) {
      this.router.navigate(['/dashboard']);
    } else {
      this.error = true;
    }

    console.log('bienvenido:', this.username);
  }
}
