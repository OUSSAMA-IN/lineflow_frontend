import { Component, inject, signal } from '@angular/core';
import { Solicitudes } from '../services/solicitudes';
import { Solicitud } from '../models/solicitud';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-panel-tecnico',
  imports: [RouterLink],
  templateUrl: './panel-tecnico.html',
  styleUrl: './panel-tecnico.scss',
})
export class PanelTecnico {

  private solicitudesService = inject(Solicitudes);
  solicitudes = signal<Solicitud[]>([]);
  ngOnInit() {
    this.solicitudesService.getAll().subscribe({
      next: (data) => this.solicitudes.set(data)
    })
  };
  contar(estado: string) {
    return this.solicitudes().filter((e) => e.estado === estado).length;
  }
  pendientes() {
    return this.solicitudes().filter((s) => s.estado === 'Aprobada');
  }
  activadas() {
    return this.solicitudes().filter((s) => s.estado === 'Activa');
  }

}
