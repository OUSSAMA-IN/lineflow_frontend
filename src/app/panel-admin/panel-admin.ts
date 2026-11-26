import { Component, OnInit, inject, signal } from '@angular/core';
import { Auth } from '../services/auth';
import { Solicitudes } from '../services/solicitudes';
import { Solicitud } from '../models/solicitud';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-panel-admin',
  imports: [RouterLink ],
  templateUrl: './panel-admin.html',
  styleUrl: './panel-admin.scss',
})
export class PanelAdmin implements OnInit {
  private auth = inject(Auth);
  private solicitudesService = inject(Solicitudes);

  role = this.auth.getRole();
  solicitudes = signal<Solicitud[]>([]);

  estados = ['Solicitada', 'Aprobada', 'Activa', 'Rechazada', 'Suspendida', 'Cancelada'];

  ngOnInit() {
    this.solicitudesService.getAll().subscribe({
      next: (data) => this.solicitudes.set(data),
    });
  }

  contar(estado: string) {
    return this.solicitudes().filter((s) => s.estado === estado).length;
  }
}