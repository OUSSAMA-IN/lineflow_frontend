import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Solicitudes } from '../services/solicitudes';
import { Solicitud, Usuario } from '../models/solicitud';
import { DatePipe } from '@angular/common';
import { Auth } from '../services/auth';
import { Usuarios } from '../services/usuarios';

@Component({
  selector: 'app-detalle-solicitud',
  imports: [DatePipe],
  templateUrl: './detalle-solicitud.html',
  styleUrl: './detalle-solicitud.scss',
})
export class DetalleSolicitud implements OnInit {

  private route = inject(ActivatedRoute);
  private solicitudesService = inject(Solicitudes);
  private authService = inject(Auth);
  private usuariosService = inject(Usuarios);

  solicitud = signal<Solicitud | null>(null);
  tecnicos = signal<Usuario[]>([]);
  eligiendoTecnico = signal(false);
  tecnicoElegido = signal('');

  transiciones: Record<string, Record<string, string[]>> = {
    Solicitada: { Administrador: ['Aprobada', 'Rechazada'] },
    Rechazada: { Administrador: ['Aprobada'] },
    Aprobada: { Tecnico: ['Activa'], Administrador: ['Cancelada'] },
    Activa: { Administrador: ['Suspendida', 'Cancelada'] },
    Suspendida: { Administrador: ['Activa', 'Cancelada'] },
  };
  etiquetas: Record<string, string> = {
    Aprobada: 'Aprobar',
    Rechazada: 'Rechazar',
    Activa: 'Activar',
    Suspendida: 'Suspender',
    Cancelada: 'Cancelar',
  };
  acciones = computed(() => {
    const s = this.solicitud();
    if (!s) return [];
    return this.transiciones[s.estado]?.[this.authService.getRole() ?? ''] ?? [];
  });

  ngOnInit() {
    this.solicitudesService.getById(this.route.snapshot.params['id']).subscribe({
      next: (data) => { this.solicitud.set(data) },
      error: (err) => { console.log('Error:', err) }
    })
  }

  cambiarEstado(estado: string, tecnico?: string) {
    const s = this.solicitud();
    if (!s) return;

    this.solicitudesService.cambiarEstado(s._id, estado, tecnico).subscribe({
      next: (data) => {
        this.solicitud.set(data);
        this.eligiendoTecnico.set(false);
        this.tecnicoElegido.set('');
      },
      error: (err) => {
        console.log('Error:', err);
      },
    });
  }
  pulsarAccion(estado: string) {
    if (estado === 'Aprobada') {
      this.abrirSelector();
    } else {
      this.cambiarEstado(estado);
    }
  }

  abrirSelector() {
    this.usuariosService.getTecnicos().subscribe({
      next: (data) => {
        this.tecnicos.set(data);
        this.eligiendoTecnico.set(true);
      },
      error: (err) => {
        console.log('Error:', err);
      },
    });
  }
  confirmarAprobacion() {
    const tecnico = this.tecnicoElegido();
    if (!tecnico) return;
    this.cambiarEstado('Aprobada', tecnico);
  }

  cancelarSelector() {
    this.eligiendoTecnico.set(false);
    this.tecnicoElegido.set('');
  }

}