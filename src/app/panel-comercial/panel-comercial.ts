import { Component } from '@angular/core';
  import { Auth } from '../services/auth';
  import { inject } from '@angular/core';
  import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-panel-comercial',
  imports: [RouterLink],
  templateUrl: './panel-comercial.html',
  styleUrl: './panel-comercial.scss',
})
export class PanelComercial {
private auth = inject(Auth);
usuario = this.auth.getUsuario();

ofertas = [
  {
    titulo: 'Fibra 600 Mb',
    precio: 19,
    etiqueta: '',
    imagen: 'img/fibra.svg',
    caracteristicas: ['Simétrica 600 Mb', 'Router wifi 6 incluido', 'Sin permanencia', 'Instalación gratuita'],
  },
  {
    titulo: 'Móvil + Fibra',
    precio: 29,
    etiqueta: 'Más vendida',
    imagen: 'img/movil-fibra.svg',
    caracteristicas: ['Fibra 600 Mb', 'Móvil 50 GB', 'Llamadas ilimitadas', '2 meses gratis'],
  },
  {
    titulo: 'Móvil 50 GB',
    precio: 10,
    etiqueta: '',
    imagen: 'img/movil-50gb.svg',
    caracteristicas: ['50 GB de datos', 'Llamadas ilimitadas', '5G incluido', 'Sin permanencia'],
  },
];

novedades = [
  { titulo: 'Nueva tarifa', detalle: 'Disponible desde noviembre', imagen: 'img/nueva-tarifa.svg' },
  { titulo: 'Aviso interno', detalle: 'Cambio en el proceso de alta', imagen: 'img/aviso-interno.svg' },
  { titulo: 'Formación', detalle: 'Curso de producto', imagen: 'img/formacion.svg' },
];
}
