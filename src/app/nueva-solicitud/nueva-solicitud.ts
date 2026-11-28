import { Component, signal, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Solicitudes } from '../services/solicitudes';

@Component({
  selector: 'app-nueva-solicitud',
  imports: [ReactiveFormsModule],
  templateUrl: './nueva-solicitud.html',
  styleUrl: './nueva-solicitud.scss',
})
export class NuevaSolicitud {
  paso = signal(1);
  router = inject(Router);
  errorMsg = signal('');
  enviando = signal(false);
  private solicitudesService = inject(Solicitudes);
  private fb = inject(FormBuilder);
  fibras = [
    { valor: '100Mb', etiqueta: '100 Mb' },
    { valor: '300Mb', etiqueta: '300 Mb' },
    { valor: '600Mb', etiqueta: '600 Mb' },
    { valor: '1Gb', etiqueta: '1 Gb' },
    { valor: '2Gb', etiqueta: '2 Gb' },
    { valor: '5Gb', etiqueta: '5 Gb' },
  ];

  extrasLista = [
    { valor: 'WiFi', etiqueta: 'WiFi' },
    { valor: 'TV', etiqueta: 'TV' },
    { valor: 'Linea movil', etiqueta: 'Línea móvil' },
  ];

  limpiarIban() {
    const control = this.pago.iban;
    control.setValue(control.value.replace(/\s/g, '').toUpperCase());
  }
  siguiente() {
    let grupo;

    if (this.paso() === 1) {
      grupo = this.form.controls.cliente;
    } else if (this.paso() === 2) {
      grupo = this.form.controls.servicio;
    } else {
      grupo = this.form.controls.pago;
    }

    if (grupo.invalid) {
      grupo.markAllAsTouched();
      return;
    }

    if (this.paso() < 3) {
      this.paso.set(this.paso() + 1);
    }
  }

  atras() {
    if (this.paso() > 1) {
      this.paso.set(this.paso() - 1);
    }
  }
  form = this.fb.nonNullable.group({
    cliente: this.fb.nonNullable.group({
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      dni: ['', [Validators.required, Validators.pattern(/^[A-Za-z]{0,2}\d{7,8}[A-Za-z]{0,2}$/)]],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', [Validators.required, Validators.pattern(/^[6-9][0-9]{8}$/)]],
      direccion: ['', Validators.required],
    }),
    servicio: this.fb.nonNullable.group({
      fibra: ['', Validators.required],
      extras: [[] as string[]],
    }),
    pago: this.fb.nonNullable.group({
      titular: ['', Validators.required],
      iban: ['', [Validators.required, Validators.pattern(/^ES\d{22}$/)]],
    }),
  });
  cliente = this.form.controls.cliente.controls;
  servicio = this.form.controls.servicio.controls;
  pago = this.form.controls.pago.controls;
  alternarExtra(extra: string) {
    const actuales = this.servicio.extras.value;
    if (actuales.includes(extra)) {
      this.servicio.extras.setValue(actuales.filter(e => e !== extra));
    } else {
      this.servicio.extras.setValue([...actuales, extra]);
    }
  }
  enviar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.errorMsg.set('');
    this.enviando.set(true);

    this.solicitudesService.crear(this.form.getRawValue()).subscribe({
      next: () => {
        this.router.navigate(['/solicitudes']);
      },
      error: (err) => {
        this.enviando.set(false);
        if (err.status === 409) {
          this.errorMsg.set('Ya existe una solicitud en curso para este DNI.');
        } else {
          this.errorMsg.set(err.error?.message ?? 'No se pudo crear la solicitud. Inténtalo de nuevo.');
        }
      },
    });
  }
}