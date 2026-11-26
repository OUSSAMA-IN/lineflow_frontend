import { inject, Injectable } from '@angular/core';
import { Solicitud } from '../models/solicitud';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
export type SolicitudNueva = {
  cliente: Solicitud['cliente'];
  servicio: Solicitud['servicio'];
  pago: Solicitud['pago'];
};


@Injectable({
  providedIn: 'root',
})
export class Solicitudes {

  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/solicitudes`;
  getAll() {
    return this.http.get<Solicitud[]>(this.apiUrl);
  }
  crear(solicitud: SolicitudNueva) {
    return this.http.post<Solicitud>(this.apiUrl, solicitud);
  }
  getById(id: string){
    return this.http.get<Solicitud>(`${this.apiUrl}/${id}`);
  }
 cambiarEstado(id: string, estado: string, tecnico?: string) {
  return this.http.patch<Solicitud>(`${this.apiUrl}/${id}/estado`, { estado, tecnico });
}

}
