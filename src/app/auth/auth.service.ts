import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private router: Router) {}

  //metodo de login
  login(username: string, password: string): boolean {

    if (username === 'admin' && password === '1234') {
      localStorage.setItem('token', '123456');
      return true;
    }

    return false;
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  isLogged(): boolean {
    return !!localStorage.getItem('token');
  }

}
