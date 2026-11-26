import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/auth`;

  login(email: string, password: string) {
    return this.http.post<any>(`${this.apiUrl}/login`, { email, password });
  }

  saveSession(res: any) {
    localStorage.setItem('token', res.token);
    localStorage.setItem('role', res.usuario.role);
    localStorage.setItem('usuario', JSON.stringify(res.usuario));
  }

  getUsuario() {
    const texto = localStorage.getItem('usuario');
    return texto ? JSON.parse(texto) : null;
  }
  isLoggedIn() {
  return !!localStorage.getItem('token');
}
  getRole(){
   return localStorage.getItem('role');
  }
  logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
  localStorage.removeItem('usuario');
}
}