import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Solicitudes } from '../services/solicitudes';
import { Solicitud } from '../models/solicitud';

@Component({
  selector: 'app-lista-solicitudes',
  imports: [RouterLink],
  templateUrl: './lista-solicitudes.html',
  styleUrl: './lista-solicitudes.scss',
})
export class ListaSolicitudes implements OnInit {
  private solicitudesService = inject(Solicitudes);
  private route = inject(ActivatedRoute);
  busqueda = signal('');

  solicitudes = signal<Solicitud[]>([]);
  filtroEstado = signal<string | null>(null);

  ngOnInit() {
    this.solicitudesService.getAll().subscribe({
      next: (data) => {
        this.solicitudes.set(data);
      },
      error: (err) => {
        console.log('Error:', err);
      },
    });

    this.route.queryParamMap.subscribe((params) => {
      this.filtroEstado.set(params.get('estado'));
    });
  }

visibles() {
  const filtro = this.filtroEstado();
  const texto = this.busqueda().trim().toLowerCase();

  return this.solicitudes().filter((s) => {
    const coincideEstado = !filtro || s.estado === filtro;
    const coincideTexto =
      !texto ||
      s.cliente.dni.toLowerCase().includes(texto) ||
      s.cliente.telefono.includes(texto);
    return coincideEstado && coincideTexto;
  });
}
}