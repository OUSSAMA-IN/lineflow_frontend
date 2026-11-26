import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Usuario } from '../models/solicitud';

@Injectable({
  providedIn: 'root',
})
export class Usuarios {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/usuarios`;

  getTecnicos() {
    return this.http.get<Usuario[]>(`${this.apiUrl}/tecnicos`);
  }
}